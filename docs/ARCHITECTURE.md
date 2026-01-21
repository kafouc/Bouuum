# 🏗️ Architecture Technique Bouuum

## Vue d'Ensemble

```
┌─────────────────────────────────────────────────────────────────┐
│                         Cloudflare Pages                         │
│                    (Frontend React + Vite)                       │
│                         CDN Global                               │
└──────────────────────────┬──────────────────────────────────────┘
                           │
                           │ WebSocket (WSS) + HTTPS
                           │
┌──────────────────────────▼──────────────────────────────────────┐
│                    Oracle Cloud VPS (ARM)                        │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                 Nginx (Reverse Proxy)                     │  │
│  │          SSL/TLS (Let's Encrypt Certbot)                 │  │
│  └────────────────────┬─────────────────────────────────────┘  │
│                       │                                          │
│  ┌────────────────────▼─────────────────────────────────────┐  │
│  │            Node.js Server (Express + Socket.IO)          │  │
│  │                    PM2 (Clustering)                       │  │
│  │  ┌────────────────────────────────────────────────────┐  │  │
│  │  │  /routes     - REST API Endpoints                  │  │  │
│  │  │  /sockets    - WebSocket Event Handlers            │  │  │
│  │  │  /services   - Business Logic (iTunes, Deezer, NTP)│  │  │
│  │  │  /middleware - Auth, CORS, Rate Limiting           │  │  │
│  │  └────────────────────────────────────────────────────┘  │  │
│  └──────────────────────┬───────────────────────────────────┘  │
│                         │                                        │
│  ┌──────────────────────▼───────────────────────────────────┐  │
│  │                   Redis 7 (Cache)                         │  │
│  │  - Sessions Socket.IO                                     │  │
│  │  - Cache iTunes API (TTL 24h)                            │  │
│  │  - Rooms temporaires                                      │  │
│  └───────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                           │
                           │ HTTPS
                           │
┌──────────────────────────▼──────────────────────────────────────┐
│                      Supabase (PostgreSQL)                       │
│  - Profils joueurs (Guest + Authenticated)                      │
│  - Historique parties                                            │
│  - Statistiques                                                  │
│  - Authentication (OAuth: Google, Apple, GitHub)                │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                    APIs Externes (Lecture Audio)                 │
│  ┌──────────────────────┐  ┌─────────────────────────────────┐ │
│  │  iTunes Search API   │  │       Deezer API (Fallback)     │ │
│  │  (Primaire - Gratuit)│  │      (Via Proxy Backend)        │ │
│  └──────────────────────┘  └─────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
```

## Stack Technologique

### Frontend
- **Framework** : React 18 + TypeScript
- **Build Tool** : Vite (HMR ultra-rapide)
- **Styling** : TailwindCSS
- **State** : Zustand (léger, < 1kb)
- **Routing** : React Router v6
- **Animations** : Framer Motion
- **Audio** : Web Audio API (AudioContext)
- **WebSocket** : Socket.IO Client

### Backend
- **Runtime** : Node.js 20 LTS
- **Framework** : Express.js
- **WebSocket** : Socket.IO 4.x
- **Cache** : Redis 7
- **Database** : Supabase (PostgreSQL)
- **Process Manager** : PM2 (clustering)

### Infrastructure
- **Frontend Hosting** : Cloudflare Pages (CDN global)
- **Backend Hosting** : Oracle Cloud (ARM A1.Flex - Always Free)
- **SSL/TLS** : Let's Encrypt (auto-renewal)
- **Reverse Proxy** : Nginx
- **Monitoring** : UptimeRobot + PM2 Plus

## Flux de Données

### 1. Création de Partie

```
┌────────┐         ┌────────┐         ┌────────┐         ┌────────┐
│ Client │         │  WS    │         │ Redis  │         │Supabase│
└───┬────┘         └───┬────┘         └───┬────┘         └───┬────┘
    │                  │                  │                  │
    │ create_room      │                  │                  │
    ├─────────────────>│                  │                  │
    │                  │ Generate code    │                  │
    │                  │ (nanoid 6 char)  │                  │
    │                  │                  │                  │
    │                  │ Store room       │                  │
    │                  ├─────────────────>│                  │
    │                  │                  │                  │
    │                  │ Create DB entry  │                  │
    │                  ├─────────────────────────────────────>│
    │                  │                  │                  │
    │  room_created    │                  │                  │
    │<─────────────────┤                  │                  │
```

### 2. Synchronisation Audio (NTP)

```
Client                                     Server
  │                                          │
  │  time_sync_request {t0}                 │
  ├─────────────────────────────────────────>│
  │                                          │ t1 = Date.now()
  │                                          │ t2 = Date.now()
  │                  time_sync_response {t0, t1, t2}
  │<─────────────────────────────────────────┤
  │                                          │
  │ t3 = Date.now()                          │
  │ offset = ((t1-t0) + (t2-t3)) / 2         │
  │ clockOffset = median(10 offsets)         │
```

### 3. Lecture Synchronisée

```
Server                                   All Clients
  │                                          │
  │ Calculate startTime = now + 3000ms      │
  │                                          │
  │  play_track {track, startTime, duration}│
  ├─────────────────────────────────────────>│
  │                                          │
  │                                          │ Load audio buffer
  │                                          │ Calculate delay
  │                                          │ Wait until startTime
  │                                          │ Play at exact moment
  │                                          │
  │  All clients hear audio simultaneously  │
  │  (± 100ms tolerance)                    │
```

## Patterns de Conception

### 1. Room Manager (Singleton)
Gère l'état de toutes les salles en mémoire (Redis).

```typescript
class RoomManager {
  private redis: Redis;
  
  async createRoom(settings: RoomSettings): Promise<Room>
  async getRoom(code: string): Promise<Room | null>
  async addPlayer(code: string, player: Player): Promise<void>
  async removePlayer(code: string, playerId: string): Promise<void>
  async startGame(code: string): Promise<void>
}
```

### 2. Track Service (Strategy Pattern)
Abstraction pour basculer entre iTunes et Deezer.

```typescript
interface TrackProvider {
  search(query: string): Promise<Track[]>;
}

class ITunesProvider implements TrackProvider { }
class DeezerProvider implements TrackProvider { }

class TrackService {
  private primary: TrackProvider = new ITunesProvider();
  private fallback: TrackProvider = new DeezerProvider();
  
  async searchTracks(query: string): Promise<Track[]> {
    try {
      return await this.primary.search(query);
    } catch {
      return await this.fallback.search(query);
    }
  }
}
```

### 3. Event Emitter (Observer Pattern)
Socket.IO utilise nativement ce pattern.

```typescript
io.on('connection', (socket) => {
  socket.on('create_room', handleCreateRoom);
  socket.on('join_room', handleJoinRoom);
  socket.on('submit_answer', handleSubmitAnswer);
});
```

## Sécurité

### 1. Rate Limiting
- **express-rate-limit** sur API REST
- Custom limiter sur événements Socket.IO

### 2. CORS
- Whitelist : `bouuum.app`, `localhost:3000`
- Credentials: true (cookies)

### 3. Input Validation
- Sanitization de tous les inputs (pseudonymes, chat)
- Validation TypeScript stricte

### 4. SSL/TLS
- Let's Encrypt (renouvellement auto)
- Redirect HTTP → HTTPS

## Performance

### 1. Caching Strategy
- **iTunes API** : Cache Redis 24h
- **Static Assets** : CDN Cloudflare (Edge caching)
- **Room State** : Redis (in-memory, < 10ms latency)

### 2. WebSocket Optimizations
- Compression activée (`perMessageDeflate`)
- Binary data pour audio buffers
- Heartbeat toutes les 25s (keep-alive)

### 3. Database Optimizations
- Index sur `rooms.code`, `players.auth_user_id`
- Pagination des résultats (leaderboards)
- Row Level Security (RLS) Supabase

## Scalabilité

### Horizontal Scaling (Futur)
```
Load Balancer (Nginx)
  │
  ├─> Node.js Instance 1 ──┐
  ├─> Node.js Instance 2 ──┤─> Redis (Shared State)
  └─> Node.js Instance 3 ──┘
```

**Adaptation nécessaire** :
- Redis Adapter pour Socket.IO (`socket.io-redis`)
- Sticky sessions (même instance = même socket)
- Shared cache distribué

## Monitoring

### Métriques Clés
- Uptime (UptimeRobot)
- Latence WebSocket (moyenne, p95, p99)
- CPU/RAM Usage (PM2 Monit)
- Redis memory usage
- Taux d'erreur API iTunes

### Logs
- Winston (structured logging)
- Rotation quotidienne
- Niveaux : error, warn, info, debug

### Alertes
- Discord webhook si :
  - CPU > 80% pendant 5 min
  - Error rate > 5%
  - Uptime < 99%
