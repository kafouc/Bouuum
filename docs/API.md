# 📡 Documentation API Bouuum

## Socket.IO Events

### Client → Server

#### `create_room`
Crée une nouvelle salle de jeu.

**Paramètres :**
```typescript
{
  settings: {
    genre: string[];      // Ex: ['pop', 'rock', '80s']
    rounds: number;       // 5, 10, 15 ou 20
    difficulty: 'easy' | 'normal' | 'hard';
  }
}
```

**Réponse :**
```typescript
{
  room: Room
}
```

---

#### `join_room`
Rejoint une salle existante avec un code.

**Paramètres :**
```typescript
{
  code: string;         // Code à 6 caractères (ex: "XJ4K9P")
  player: Player;
}
```

**Réponse :**
```typescript
{
  room: Room | null     // null si code invalide
}
```

---

#### `start_game`
Démarre la partie (hôte uniquement).

**Paramètres :**
```typescript
{
  room_id: string;
}
```

---

#### `submit_answer`
Soumet une réponse pour le morceau en cours.

**Paramètres :**
```typescript
{
  room_id: string;
  player_id: string;
  answer: string;       // Nom de l'artiste ou du titre
}
```

---

### Server → Client

#### `room_created`
Émis quand une salle est créée.

**Données :**
```typescript
{
  room: Room
}
```

---

#### `play_track`
Commande de lecture synchronisée d'un morceau.

**Données :**
```typescript
{
  track: Track;
  start_time: number;   // Timestamp Unix (ms) pour démarrage
  duration: 30000;      // 30 secondes
  round: number;
}
```

---

#### `answer_result`
Résultat d'une réponse soumise.

**Données :**
```typescript
{
  player_id: string;
  answer: string;
  is_correct: boolean;
  response_time: number;  // en ms
  score_earned: number;
}
```

---

## REST API

### iTunes Search Proxy

#### `GET /api/itunes/search`

**Query Parameters :**
- `term` (string, requis) : Terme de recherche
- `entity` (string) : Type d'entité ('song', 'album', 'artist')
- `limit` (number) : Nombre de résultats (défaut: 50)

**Réponse :**
```json
{
  "results": [
    {
      "trackId": "123456",
      "trackName": "Bohemian Rhapsody",
      "artistName": "Queen",
      "previewUrl": "https://...",
      "artworkUrl100": "https://...",
      "primaryGenreName": "Rock"
    }
  ]
}
```

---

### Deezer Search Proxy

#### `GET /api/deezer/search`

**Query Parameters :**
- `q` (string, requis) : Requête de recherche

**Réponse :**
```json
{
  "data": [
    {
      "id": "3135556",
      "title": "Harder, Better, Faster, Stronger",
      "artist": {
        "name": "Daft Punk"
      },
      "preview": "https://...",
      "album": {
        "cover_medium": "https://..."
      }
    }
  ]
}
```

---

## Time Synchronization (NTP)

### `time_sync_request` / `time_sync_response`

**Client → Server :**
```typescript
{
  t0: Date.now()  // Timestamp client avant envoi
}
```

**Server → Client :**
```typescript
{
  t0: number,     // Timestamp original du client
  t1: number,     // Timestamp réception serveur
  t2: number      // Timestamp émission serveur
}
```

**Calcul Offset (Client) :**
```javascript
const t3 = Date.now(); // Réception client
const roundTripTime = t3 - t0;
const offset = ((t1 - t0) + (t2 - t3)) / 2;
```

---

## Codes d'Erreur

| Code | Message | Description |
|------|---------|-------------|
| `ROOM_NOT_FOUND` | Room not found | Code de salle invalide |
| `ROOM_FULL` | Room is full | Salle pleine (max 10 joueurs) |
| `NOT_HOST` | Only host can start game | Seul l'hôte peut démarrer |
| `GAME_IN_PROGRESS` | Game already in progress | Partie déjà commencée |
| `INVALID_ANSWER` | Invalid answer format | Format de réponse invalide |

---

## Limites de Taux (Rate Limiting)

- **API REST** : 100 requêtes / minute / IP
- **Socket Events** : 50 événements / seconde / socket
- **Chat** : 10 messages / minute / joueur
