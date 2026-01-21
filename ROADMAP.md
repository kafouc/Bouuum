# 🎵 Roadmap BlindTest Pro - Architecture Gratuite 2026

## 📋 Vue d'ensemble du projet

**Application de blind test musical nouvelle génération** avec synchronisation temps réel "Zero Latency", utilisant une architecture 100% gratuite et monétisée par affiliation Apple Music/Deezer.

### 🎯 Les 3 Piliers de Différenciation

1. **Accessibilité Immédiate** : 100% Guest Mode par défaut (jouer en < 5 secondes, inscription optionnelle APRÈS)
2. **Intégrité Technique** : Synchronisation NTP à la milliseconde (vs bugs SongPop Party)
3. **Modèle Économique Invisible** : Affiliation native au lieu de publicité intrusive

### 🔑 Philosophie d'Inscription : "Play First, Sign Later"

**Contrairement aux concurrents** :
- ❌ SongPop : Inscription obligatoire dès l'ouverture
- ❌ Blindtest.gg : Spotify Premium + OAuth requis
- ✅ **Bouuum** : Pseudonyme temporaire → Joue immédiatement → Inscription proposée si tu veux conserver ton score

### 🚫 Ce que nous ne sommes PAS

| Concurrent | Problème Majeur | Notre Approche |
|------------|----------------|----------------|
| **SongPop Classic** | Publicités intrusives + Pay-to-Win | Affiliation transparente + Skill-based |
| **Blindtest.gg** | Spotify Premium obligatoire | API iTunes publique (aucun compte requis) |
| **Blinest** | Désynchronisation audio + UI datée | NTP + Web Audio API + React moderne |

---

## 🗓️ Planning de Développement (8 semaines)

### **Phase 1 : MVP Fondation & Recherche Stratégique** (Semaines 1-2)
**Durée : 2 semaines**

#### Objectifs
- Éviter les pièges de l'API Spotify (restrictions 2025)
- Établir une architecture résiliente basée sur iTunes Search API
- Créer un prototype fonctionnel avec lecture audio

#### Tâches détaillées

##### 1.1 Architecture & Infrastructure de Développement
- [ ] Initialiser repository Git avec structure monorepo
  ```
  /bouuum
    /frontend (React + Vite)
    /backend (Node.js + Express + Socket.IO)
    /shared (Types TypeScript communs)
    /docs (Documentation API)
  ```
- [ ] Configuration ESLint + Prettier + Husky (pre-commit hooks)
- [ ] Environnement Docker local pour développement

##### 1.2 Service API iTunes Search (Primaire)
- [ ] **Wrapper API iTunes** avec gestion intelligente
  - Rate limiting : ~20 requêtes/minute (respecter quotas Apple)
  - Cache Redis local (TTL: 24hDéploiement Oracle Cloud** (Semaines 3-4)
**Durée : 2 semaines** ⚙️

#### Objectifs
- Déployer sur infrastructure Oracle Cloud ARM (Always Free)
- Créer le serveur WebSocket haute performance
- Mettre en place la persistance des données

#### Tâches détaillées

##### 2.1 Provisionnement Oracle Cloud Infrastructure (OCI)
- [ ] **Création compte OCI** et vérification Always Free Tier
- [ ] **Provisionnement VM Ampere (ARM)**
  - Shape : `VM.Standard.A1.Flex`
  - Configuration : 4 OCPUs + 24 Go RAM (gratuit à vie)
  - OS : Ubuntu 22.04 LTS ARM64
  - Storage : 200 Go Boot Volume
- [ ] **Configuration réseau**
  - Virtual Cloud Network (VCN) avec subnet publique
  - Security List : Ouvrir ports 22 (SSH), 80 (HTTP), 443 (HTTPS), 3000 (WebSocket)
  - Génération clés SSH et connexion sécurisée
- [ ] **Hardening de sécurité**
  - Désactiver authentification root
  - Configuration `fail2ban` (protection brute-force)
  - `ufw` firewall (deny all, allow 22/80/443/3000)
  - Mise à jour automatique de sécurité

##### 2.2 Installation Stack Serveur
- [ ] **Node.js 20 LTS** (via nvm pour facilité de mise à jour)
- [ ] **PM2** pour process management (auto-restart, clustering)
- [ ] **Nginx** comme reverse proxy
  - Configuration WebSocket passthrough
  - Gzip compression pour assets statiques
  - Rate limiting (protection DDoS)
- [ ] **Certbot** (Let's Encrypt) pour SSL automatique
- [ ] **Redis 7** pour cache et sessions
- [ ] **Monitoring** : Node Exporter + Prometheus (optionnel)

##### 2.3 Développement Backend Node.js
- [ ] **Architecture Express.js**
  ```javascript
  /src
    /routes (API REST endpoints)
    /sockets (Logique Socket.IO)
    /services (Logique métier)
    /middleware (Auth, CORS, Rate limiting)
    /models (Schémas de données)
  ```
- [ ] **Intégration Socket.IO 4.x**
  - Configuration CORS pour Cloudflare Pages
  - Fallback HTTP Long Polling (compatibilité pare-feu stricts)
  - Sticky sessions avec Redis Adapter (multi-serveur futur)
  
- [ ] **Système de Rooms Multijoueur**
  - Création : Génération code unique 6 caractères (ex: `XJ4K9P`)
  - Jointure : Validation code + capacité maximale (10 joueurs/room)
  - État de la room : `WAITING`, `PLAYING`, `FINISHED`
  - Gestion hôte : Seul l'hôte peut lancer la partie
  
- [ ] **Événements Socket.IO**
  ```javascript
  // Client → Serveur
  - 'create_room' → Crée une nouvelle partie
  - 'join_room' → Rejoint avec code
  - 'start_game' → Hôte lance la partie
  - 'submit_answer' → Joueur répond
  - 'player_ready' → Joueur prêt pour next round
  
  // Serveur → Client
  - 'room_created' → Confirmation + code
  - 'player_joined' → Nouveau joueur dans lobby
  - 'game_started' → Début de la synchronisation
  - 'play_track' → Commande lecture avec timestamp
  - 'answer_result' → F"Zero Latency" - Synchronisation NTP** (Semaine 5)
**Durée : 1 semaine** ⚠️ **PHASE CRITIQUE - DIFFÉRENCIATEUR CLÉ**

#### Objectifs
- Résoudre le problème #1 de SongPop Party (désynchronisation audio)
- Implémenter NTP au niveau applicatif (précision < 100ms)
- Migrer vers Web Audio API (précision hardware)

#### Contexte Technique

**Pourquoi la synchronisation est difficile ?**
- Latence réseau variable : Joueur A = 50ms, Joueur B = 400ms
- Impossible d'envoyer "Play NOW" et espérer une exécution simultanée
- Solution : Dissocier l'ordre (message) de l'exécution (timestamp futur)

#### Tâches détaillées

##### 3.1 Implémentation Protocole NTP (Network Time Protocol)

**Principe** : Synchroniser l'horloge locale du client avec l'horloge du serveur

- [ ] **Phase 1 : Handshake Temporel**
  ```javascript
  // Client envoie ping
  const t0 = Date.now(); // Horloge client avant envoi
  socket.emit('time_sync_request', { t0 });
  
  // Serveur répond immédiatement
  socket.on('time_sync_request', (data) => {
    const t1 = Date.now(); // Réception serveur
    const t2 = Date.now(); // Émission serveur (instantané)
    socket.emit('time_sync_response', { t0: data.t0, t1, t2 });
  });, UI/UX & Gamification Avancée** (Semaines 6-7)
**Durée : 2 semaines** 🎨

#### Objectifs
- Interface React moderne (vs UI datée de Blinest)
- Implémenter les mécaniques de rétention (Streak, Comeback)
- Accessibilité WCAG 3.0 (daltonisme, navigation clavier)

#### Tâches détaillées

##### 4.1 Architecture Frontend React + Vite

- [ ] **Structure du projet**
  ```
  /frontend
    /src
      /components
        /ui (Boutons, Inputs, Cards réutilisables)
        /game (Player, QCM, Timer, Leaderboard)
        /lobby (RoomCreation, PlayerList, Chat)
      /pages (Home, Lobby, Game, Results)
      /hooks (useWebSocket, useAudio, useNTP)
      /store (Zustand state global)
      /utils (formatters, validators)
      /assets (sons, images, icônes)
  ```

- [ ] **Routing avec React Router v6**
  - `/` : Landing page + création/jointure room
  - `/lobby/:code` : Salle d'attente multijoueur
  - `/game/:code` : Partie en cours
  - `/results/:code` : Résultats + leaderboard final

- [ ] **State Management avec Zustand**
  ```javascript
  // Store principal
  const useGameStore = create((set) => ({
    room: null,
    players: [],
    currentTrack: null,
    score: 0,
    streak: 0,
    clockOffset: 0,
    // Actions
    setRoom: (room) => set({ room }),
    addPlayer: (player) => set((state) => ({ 
      players: [...state.players, player] 
    })),
    incrementStreak: () => set((state) => ({ 
      streak: state.streak + 1 
    })),
    resetStreak: () => set({ streak: 0 })
  }));
  ```

- [ ] **TailwindCSS + Design System**
  - Palette de couleurs : Dégradés modernes (Glass morphism)
  - Animations : `motion` de Framer Motion
  - Composants : Shadcn/ui ou custom

##### 4.2 Écrans Principaux

###### **4.2.1 Landing Page (Home)**
- [ ] Hero section avec animation vinyl record
- [ ] **Boutons CTA (Aucune mention "inscription")**
  - "🎵 Créer une Partie" (grande, primaire)
  - "🔗 Rejoindre avec Code" (secondaire)
  - Sous-titre : "Aucune inscription requise · Joue en 5 secondes"
- [ ] Section Features :
  - "⚡ Synchronisation Parfaite"
  - "🆓 100% Gratuit, Sans Pub, Sans Inscription"
  - "🌍 Jouez du Monde Entier"
- [ ] Footer : Lien affiliation Apple Music

- [ ] **Flow Guest Mode (Invisible)**
  ```javascript
  // Au clic sur "Créer une Partie"
  function handleCreateRoom() {
    // 1. Vérifier si joueur existe en localStorage
    let player = localStorage.getItem('bouuum_player');
    
    if (!player) {
      // 2. Créer identité Guest automatiquement (silencieux)
      player = createGuestPlayer();
      // Pas de popup, pas de formulaire, instantané
    }
    
    // 3. Modal légère pour personnalisation (optionnelle)
    showQuickSetupModal(player); // "Choisis ton pseudo (optionnel)"
  }
  ```
  
- [ ] **Modal Setup Rapide (< 5s)**
  - Input : Pseudonyme (pré-rempli avec "Panda426")
  - Sélecteur : Avatar (20 icônes animales)
  - Bouton : "C'est parti !" (validation immédiate)
  - Lien discret : "Déjà un compte ? Connecte-toi"

###### **4.2.2 Lobby (Salle d'Attente)**
- [ ] **Header**
  - Code de la room (grand, copiable)
  - QR Code dynamique (`qrcode.react`) pour partage mobile
  - Timer d'inactivité (room expire après 10 min sans joueur)
  
- [ ] **Liste des Joueurs**
  - Avatar + Pseudo + Badge de statut (Ready/Not Ready)
  - Indicateur de latence (🟢 < 100ms, 🟡 < 200ms, 🔴 > 200ms)
  - Animation d'entrée (slide-in) quand nouveau joueur rejoint
  
- [ ] **Paramètres de Partie** (Hôte uniquement)
  - Sélection Genre : Dropdown multi-select (Pop, Rock, Rap, 80s, 90s)
  - Nombre de Rounds : Slider (5, 10, 15, 20)
  - Difficulté : Easy (artiste uniquement), Normal (artiste + titre), Hard (titre uniquement)
  
- [ ] **Chat Temps Réel**
  - Liste des messages avec scroll auto
  - Input avec emojis picker
  - Notification sonore discrète sur nouveau message
  
- [ ] **Bouton "Démarrer"**
  - Visible uniquement pour l'hôte
  - Disabled si < 2 joueurs ou si un joueur Not Ready
  - Animation pulsante pour attirer l'œil

###### **4.2.3 Game (Partie en Cours)**
- [ ] **Header Compact**
  - Round actuel : "Manche 3/10"
  - Timer circulaire (30s) avec animation
  - Bouton "Quitter" (confirmation modal)
  
- [ ] **Zone Audio**
  - Visualiseur de fréquences (Web Audio API `AnalyserNode`)
  - Affichage waveform animée (comme SoundCloud)
  - Pochette album floue pendant lecture (révélée à la fin)
  
- [ ] **Zone de Réponse**
  - **Mode QCM** : 4 boutons larges, colorés
    - Flou pendant 3 premières secondes (force écoute)
    - Raccourcis clavier : 1, 2, 3, 4
  - **Mode Texte** : Input avec autocomplétion
    - Suggestions basées sur cache local (artistes déjà vus)
    - Validation floue : "Michael Jakson" → accepté pour "Michael Jackson"
  
- [ ] **Feedback Immédiat**
  - Réponse correcte : 
    - Bouton devient vert avec ✓
    - Confettis (`canvas-confetti`)
    - Son "ding" satisfaisant
    - Animation "+150 pts" qui monte
  - Réponse incorrecte :
    - Bouton devient rouge avec ✗
    - Vibration mobile (`navigator.vibrate`)
    - Son "buzz" discret
    - Affichage bonne réponse surlignée en vert
  
- [ ] **Leaderboard Latéral (Live)**
  - Liste ordonnée des joueurs avec scores
  - Highlight du joueur local (bordure dorée)
  - Animation de changement de position (smooth transition)
  - Indicateur de streak : 🔥 x3

- [ ] **Révélation de la Réponse**
  - Pochette album en haute résolution (600x600)
  - Artiste + Titre en grand
  - Bouton "🎵 Écouter sur Apple Music" (affiliation)
  - Anecdote musicale (optionnel, via API tierce ou base manuelle)

###### **4.2.4 Results (Podium Final)**
- [ ] **Podium 3D animé** (Top 3)
  - 1er : Or avec couronne 👑
  - 2e : Argent
  - 3e : Bronze
  - Animation confettis pour le gagnant
  
- [ ] **Statistiques Détaillées**
  - Accuracy : "8/10 bonnes réponses (80%)"
  - Temps moyen de réponse : "3.2 secondes"
  - Meilleure série : "5 réponses d'affilée 🔥"
  - MVP du round : "Rock Années 80 (5/5)"
  
- [ ] **Badges Débloqués**
  - "⚡ Flash" : Réponse en < 1s
  - "📚 Encyclopédie" : 100% de réussite
  - "🎯 Sniper" : 3 réponses < 2s
  - Animation de déblocage (modal + son)

- [ ] **🔑 MODAL "CONSERVER SCORE" (Si Guest)**
  
  **Trigger** : Affichage automatique si `player.is_guest === true` à la première partie
  
  **Design** (Card centrale, semi-transparente)**
  ```
  ┌─────────────────────────────────────────┐
  │  🎉 Excellent score : 850 points !      │
  │                                         │
  │  💾 Inscris-toi pour :                  │
  │   ✓ Conserver ton score                 │
  │   ✓ Figurer au classement mondial       │
  │   ✓ Débloquer des badges exclusifs      │
  │   ✓ Suivre ta progression               │
  │                                         │
  │  [📧 Email]  [🔗 Google]  [🍎 Apple]   │
  │                                         │
  │  Pas maintenant (rester en Guest)       │
  └─────────────────────────────────────────┘
  ```
  
  **Comportement** :
  - Apparition : Fondu progressif après 2s (laisser temps de voir le podium)
  - Fermeture : Clic en dehors ou bouton "Pas maintenant"
  - Fréquence : Tous les 3 parties si toujours Guest (pas spam)
  - Cookie : `signup_prompt_count` (limite à 3 affichages max)
  
  **Code Exemple**
  ```javascript
  function showSignupPromptIfNeeded(player, score) {
    if (!player.is_guest) return; // Déjà inscrit
    
    const promptCount = parseInt(localStorage.getItem('signup_prompt_count') || '0');
    if (promptCount >= 3) return; // Max 3 fois
    
    // Afficher seulement si score > 500 (joueur engagé)
    if (score > 500) {
      setTimeout(() => {
        showModal('signup-prompt', {
          score: score,
          onSignup: (provider) => handleSignup(provider, player.id),
          onDismiss: () => {
            localStorage.setItem('signup_prompt_count', promptCount + 1);
          }
        });
      }, 2000);
    }
  }
  ```
  
- [ ] **Actions Finales**
  - Bouton "Rejouer" (retour au lobby, même joueurs)
  - Bouton "Nouvelle Partie"
  - Bouton "Partager Score" (Twitter, Facebook)
  - Badge discret : "Mode Guest" (icône 👤) si non inscrit

##### 4.3 Gamification Avancée (Rétention Psychologique)

###### **4.3.1 Système de Streak (Séries de Victoires)**
- [ ] **Multiplicateur Visuel**
  ```javascript
  // Calcul du score
  const baseScore = 100;
  const multiplier = Math.min(streak, 5); // Max x5
  const timeBonus = Math.floor((30 - responseTime) * 2);
  const finalScore = (baseScore + timeBonus) * multiplier;
  ```
  - Affichage en temps réel : "x2 🔥" à côté du score
  - Notification vocale : "Double Combo!" (voix synthétisée)
  
- [ ] **Perte de Streak**
  - Animation dramatique : Flamme qui s'éteint
  - Message : "Série brisée.."Invisible" & Lancement Public** (Semaine 8)
**Durée : 1 semaine** 💰

#### Objectifs
- Monétisation respectueuse (vs publicité intrusive de SongPop)
- Intégration native de l'affiliation musicale
- SEO et marketing pour acquisition

#### Tâches détaillées

##### 5.1 Affiliation Apple Music (Cœur de la Monétisation)

- [ ] **Inscription Programme Performance Partners**
  - Créer compte sur [performance-partners.apple.com](https://performance-partners.apple.com/)
  - Obtenir token d'affiliation `at` (ex: `at=1000l3Qj`)
  - Documenter fenêtre d'attribution : 30 jours (cookie)

- [ ] **Smart Links avec Tracking**
  ```javascript
  // Générateur de lien affilié
  function generateAffiliateLink(track) {
    const baseUrl = `https://music.apple.com/${track.country}/album/${track.collectionId}?i=${track.trackId}`;
    const affiliateToken = 'at=1000l3Qj'; // Votre token
    const campaignToken = `ct=Bouuum_${track.primaryGenreName}_${getCurrentMonth()}`;
    return `${baseUrl}&${affiliateToken}&${campaignToken}`;
  }
  
  // Exemple :
  // https://music.apple.com/us/album/123?i=456&at=1000l3Qj&ct=Bouuum_Rock_Jan2026
  ```

- [ ] **Implémentation Contextuelle**
  - **Pendant le jeu** : Bouton discret "Ajouter à ma bibliothèque" (pas intrusif)
  - **Écran de révélation** : Bouton principal "🎵 Écouter en entier sur Apple Music"
  - **Écran Results** : Liste des titres joués avec liens directs
  - Design : Bouton Apple Music avec logo officiel (respecter Brand Guidelines)

- [ ] **Tracking des Conversions**
  - Événement analytics : `affiliate_click` avec métadonnées
    ```javascript
    trackEvent('affiliate_click', {
      genre: track.primaryGenreName,
      campaign: campaignToken,
      position: 'results_screen'
    });
    ```
  - Dashboard interne : Compteur de clics par genre/campagne
  - Analyse mensuelle : Quels genres convertissent le mieux ?

- [ ] **Optimisation par Test A/B**
  - Variante A : Bouton "Écouter sur Apple Music"
  - Variante B : Bouton "J'adore ce titre! 💕 Sauvegarder"
  - Mesurer CTR (Click-Through Rate)
  - Garder la variante la plus performante

##### 5.2 Affiliation Deezer (Marché Européen)

- [ ] **Inscription Awin**
  - Créer compte publisher sur [Awin](https://www.awin.com/)
  - Rejoindre programme Deezer (validation manuelle, 2-5 jours)
  - Obtenir affiliate ID

- [ ] **Géolocalisation Intelligente**
  ```javascript
  // Détection pays via Cloudflare headers
  const country = request.headers.get('CF-IPCountry');
  
  const deezerPriorityCountries = ['FR', 'BE', 'BR', 'DE'];
  const showDeezerLink = deezerPriorityCountries.includes(country);
  
  // Affichage conditionnel
  {showDeezerLink && <DeezerButton track={track} />}
  {!showDeezerLink && <AppleMusicButton track={track} />}
  ```

- [ ] **Deep Linking Deezer**
  - URL format : `https://www.deezer.com/track/[TRACK_ID]?aff=[AFFILIATE_ID]`
  - Recherche ID Deezer via API : `/search?q=artist:"${artist}" track:"${title}"`
  - Fallback si non trouvé : Lien vers album ou artiste

- [ ] **Dual Affiliation (A/B Test Géographique)**
  - Afficher les 2 boutons (Apple + Deezer) sur Results
  - Tracker quel service génère le plus de conversions par pays
  - Data-driven decision pour optimiser placement

##### 5.3 Publicité Native (Optionnelle, Phase 2)

**Principe** : Monétisation sans dégradation de l'UX

- [ ] **Playlists Sponsorisées** (Futur partenariat)
  - Exemple : "Playlist Stranger Things par Netflix"
  - Le contenu publicitaire = le jeu lui-même
  - Intégration naturelle dans la liste de genres

- [ ] **Vidéo Rewarded (Opt-in)**
  - Proposer : "Regarde une pub de 30s = Double tes points ce round"
  - Intégration Google AdMob (pour app mobile future)
  - Respecter choix utilisateur (skip = pas de pénalité)

##### 5.4 Analytics et Business Intelligence

- [ ] **Choix de la Plateforme**
  - **Option A** : Plausible Analytics (privacy-friendly, $9/mois mais peut self-host gratuit)
  - **Option B** : Google Analytics 4 (gratuit, plus complet)
  - **Recommandation** : Plausible pour image éthique + conformité RGPD facile

- [ ] **Événements Trackés**
  ```javascript
  // Core Funnel
  - 'landing_page_view'
  - 'create_room_click'
  - 'join_room_click'
  - 'room_created'
  - 'game_started'
  - 'game_completed'
  - 'game_abandoned' (quit avant fin)
  
  // Monétisation
  - 'affiliate_click_apple'
  - 'affiliate_click_deezer'
  - 'share_button_click'
  
  // Engagement
  - 'streak_achieved' (properties: {count: 5})
  - 'badge_unlocked' (properties: {badge: 'Flash'})
  - 'comeback_triggered'
  
  // Conversion Guest → Account
  - 'signup_prompt_shown' (properties: {games_played: 1, score: 850})
  - 'signup_prompt_dismissed' (properties: {reason: 'not_now'})
  - 'signup_started' (properties: {provider: 'google'})
  - 'signup_completed' (properties: {provider: 'google', time_as_guest: 3600})
  - 'guest_retention' (properties: {days_active: 7, still_guest: true})
  ```

- [ ] **Dashboard Business**
  - KPIs principaux :
    - DAU (Daily Active Users)
    - MAU (Monthly Active Users)
    - Avg games per user
    - Completion rate (% parties finies)
    - Affiliate CTR (Click-Through Rate)
    - Estimated revenue (clics × 7% × $10 panier moyen)
  - Outil : Metabase (open source, self-hosted sur Oracle Cloud)

##### 5.5 SEO et Acquisition Organique

- [ ] **Meta Tags Open Graph**
  ```html
  <meta property="og:title" content="Bouuum - Le Meilleur Blind Test Musical Gratuit" />
  <meta property="og:description" content="Joue gratuitement au blind test musical avec tes amis ! Synchronisation parfaite, aucune pub. 🎵" />
  <meta property="og:image" content="https://bouuum.app/og-image.png" />
  <meta property="og:type" content="website" />
  <meta name="twitter:card" content="summary_large_image" />
  ```

- [ ] **Schema.org Structured Data**
  ```json
  {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": "Bouuum",
    "applicationCategory": "Game",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.8",
      "ratingCount": "1200"
    }
  }
  ```

- [ ] **Sitemap XML**
  - Générer avec Vite plugin (`vite-plugin-sitemap`)
  - Submit à Google Search Console
  - Pages principales : Home, About, FAQ, Privacy Policy

- [ ] **Content Marketing**
  - Blog : "10 Anecdotes sur les Hits des Années 80"
  - Vidéo YouTube : "On a créé le blind test le plus rapide du monde"
  - Partenariats : Streamers Twitch (jeux musicaux)

##### 5.6 Tests de Charge et Performance

- [ ] **Load Testing avec Artillery**
  ```yaml
  # artillery.yml
  config:
    target: 'wss://api.bouuum.app'
    phases: (Détaillée)

| Composant | Technologie | Hébergement | Quota Gratuit | Coût |
|-----------|-------------|-------------|---------------|------|
| **Frontend Framework** | React 18 + Vite + TailwindCSS | Cloudflare Pages | Illimité | $0 |
| **UI Components** | Shadcn/ui + Framer Motion | N/A | N/A | $0 |
| **Backend Runtime** | Node.js 20 LTS | Oracle Cloud (ARM A1.Flex) | 4 OCPUs + 24 Go RAM | $0 |
| **Backend Framework** | Express.js 4.x | - | - | $0 |
| **WebSocket** | Socket.IO 4.x | - | - | $0 |
| **Base de Données** | PostgreSQL 15 | Supabase | 500 Mo + 2 Go transfert | $0 |
| **Authentication** | OAuth 2.0 + JWT | Supabase Auth | Illimité | $0 |
| **Cache/Sessions** | Redis 7 | Self-hosted (Oracle Cloud) | N/A | $0 |
| **Audio Source (Primaire)** | iTunes Search API | Apple CDN | ~20 req/min | $0 |
| **Audio Source (Fallback)** | Deezer API | Deezer CDN | Souple | $0 |
| **CDN/DNS** | Cloudflare | Cloudflare Free | Bande passante illimitée | $0 |
| **SSL/TLS** | Let's Encrypt | Auto (Certbot) | Illimité | $0 |
| **Process Management** | PM2 | Self-hosted | N/A | $0 |
| **Monitoring Uptime** | UptimeRobot | Cloud | 50 monitors | $0 |
| **� Plan d'Action Immédiat (Cette Semaine)

### Jour 1 : Initialisation du Projet
- [ ] Créer repository GitHub `Bouuum` (public ou privé)
- [ ] Initialiser structure monorepo
  ```bash
  mkdir bouuum && cd bouuum
  npm create vite@latest frontend -- --template react-ts
  mkdir backend && cd backend && npm init -y
  ```
- [ ] Configurer ESLint + Prettier + Husky
- [ ] Premier commit : "🎉 Initial commit - Bouuum Blind Test"

### Jour 2 : Test API iTunes
- [ ] Créer script de test API iTunes
  ```javascript
  // test-itunes.js
  const axios = require('axios');
  
  async function testItunesAPI() {
    const response = await axios.get('https://itunes.apple.com/search', {
      params: {
        term: 'Beatles',
        entity: 'song',
        limit: 10
      }
    });
    
    console.log('Tracks trouvés:', response.data.results.length);
    console.log('Premier extrait:', response.data.results[0]?.previewUrl);
  }
  
  testItunesAPI();
  ```
- [ ] Valider que 100% des résultats ont `previewUrl`
- [ ] Documenter rate limits observés

### Jour 3 : Inscription Services Cloud
- [ ] Créer compte Oracle Cloud (carte bancaire requise, jamais débitée)
- [ ] Créer compte Supabase (email + GitHub OAuth)
- [ ] Créer compte Cloudflare (pour DNS futur)
- [ ] Créer compte Apple Performance Partners (affiliation)

### Jour 4 : Prototype Socket.IO Local
- [ ] Backend minimal avec Socket.IO
- [ ] Frontend avec `socket.io-client`
- [ ] Test : 2 onglets navigateur communiquent en temps réel
- [ ] Événement test : `chat_message`

### Jour 5 : Design et Planning
- [ ] Créer wireframes Figma (gratuit)
  - Landing page
  - Lobby
  - Game screen
- [ ] Définir palette de couleurs (coolors.co)
- [ ] Revoir cette roadmap et ajuster priorités

---

## 📊 Métriques de Succès par Phase

| Phase | Métrique Clé | Objectif |
|-------|--------------|----------|
| **Phase 1** | API Success Rate | > 99% |
| **Phase 2** | Uptime | > 99.5% sur 48h |
| **Phase 3** | Sync Precision | < 100ms écart-type |
| **Phase 4** | UX Score (SUS) | > 70/100 |
| **Phase 5** | Affiliate CTR | > 3% |
| **Phase 5** | Guest → Account | > 10% après 3 parties |

---

## ⚠️ Risques et Mitigation

| Risque | Probabilité | Impact | Mitigation |
|--------|-------------|--------|------------|
| **Apple change API iTunes** | Faible | Critique | Fallback Deezer implémenté dès Phase 1 |
| **Quota Oracle Cloud dépassé** | Moyen | Élevé | Monitoring + alertes, plan de scale horizontal |
| **Latence réseau insourmontable** | Faible | Élevé | Algorithme NTP avec burst de 10 pings, fallback mode async |
| **Pas de traction utilisateur** | Moyen | Élevé | Marketing pré-lancement (landing page + newsletter) |
| **Taux conversion Guest trop faible** | Moyen | Moyen | Optimiser timing modal, A/B test messages, incentives (badges exclusifs) |
| **Violation RGPD** | Faible | Critique | Cookie banner + Privacy Policy dès J1, audit Supabase |

---

## 🎓 Compétences Développées (CV)

À la fin de ce projet, vous maîtriserez :
- ✅ Architecture temps réel (WebSocket, NTP)
- ✅ Synchronisation audio précise (Web Audio API)
- ✅ Infrastructure cloud ARM (Oracle Cloud)
- ✅ Monétisation d'affiliation
- ✅ Growth UX (Guest Mode, conversion funnel)
- ✅ Scalabilité horizontale (Load balancing)
- ✅ Tests de charge (Artillery)
- ✅ Accessibilité (WCAG 3.0)
- ✅ CI/CD (GitHub Actions)

**Projet Portfolio Exceptionnel** pour entretiens tech (FAANG, startups

| Technologie | Alternative Considérée | Pourquoi Rejetée |
|-------------|------------------------|------------------|
| **Oracle Cloud** | Render, Railway, Fly.io | Mise en veille après 15 min (Render), quotas limités |
| **iTunes API** | Spotify Web API | Spotify Premium obligatoire, quotas 25 utilisateurs en dev |
| **Socket.IO** | WebSockets natifs | Pas de fallback HTTP Long Polling, complexité reconnexion |
| **Web Audio API** | `<audio>` HTML5 | Précision temporelle insuffisante (thread principal bloquant) |
| **Supabase** | Firebase | Supabase = Open Source, meilleure stack (PostgreSQL) |
| **Cloudflare Pages** | Vercel, Netlify | Bande passante illimitée (Vercel limite à 100 Go) |
| **Plausible** | Google Analytics | Privacy-friendly, pas de cookie consent RGPD nécessaire |
  ```
  - Objectif : 500 connexions simultanées sans crash
  - Metrics : Latence p95 < 200ms, CPU < 70%

- [ ] **Monitoring Production**
  - **Uptime** : UptimeRobot (gratuit, 50 monitors)
  - **Performance** : New Relic (gratuit, 100 Go/mois)
  - **Logs** : Loki + Grafana (self-hosted Oracle Cloud)
  - Alertes : Discord webhook si CPU > 80% ou erreur rate > 5%

##### 5.7 Déploiement Final et Go-Live

- [ ] **Déploiement Frontend (Cloudflare Pages)**
  - Repository GitHub connecté
  - Build command : `npm run build`
  - Publish directory : `dist`
  - Auto-deploy sur push `main`
  - Custom domain : `bouuum.app` (Cloudflare DNS)

- [ ] **Déploiement Backend (Oracle Cloud)**
  - PM2 ecosystem file :
    ```javascript
    module.exports = {
      apps: [{
        name: 'bouuum-api',
        script: 'dist/server.js',
        instances: 2, // Clustering
        exec_mode: 'cluster',
        env: {
          NODE_ENV: 'production',
          PORT: 3000
        }
      }]
    };
    ```
  - Nginx reverse proxy avec SSL (Let's Encrypt)
  - Monitoring : PM2 Plus (gratuit, 4 serveurs)

- [ ] **Variables d'Environnement**
  - Secrets dans `.env.production` (gitignored)
  - Variables : `SUPABASE_URL`, `SUPABASE_KEY`, `APPLE_AFFILIATE_TOKEN`, `REDIS_URL`

- [ ] **Health Checks**
  - Endpoint : `GET /health`
    ```json
    {
      "status": "ok",
      "uptime": 86400,
      "database": "connected",
      "redis": "connected",
      "memory": {"used": "2.1 GB", "total": "24 GB"}
    }
    ```
  - Vérifié toutes les 5 minutes par UptimeRobot

##### 5.8 Documentation et Support

- [ ] **Documentation Utilisateur**
  - `/help` : Comment jouer, Règles, FAQ
  - Vidéo tutoriel (< 2 min) : Créer et rejoindre une partie
  - Section "Problèmes courants" : Audio bloqué, Connexion échoue

- [ ] **Legal**
  - Privacy Policy (RGPD compliant)
  - Terms of Service
  - Cookie Consent Banner (respecter ePrivacy)

- [ ] **Support**
  - Email : support@bouuum.app (alias vers Gmail gratuit)
  - Discord Server : Communauté de joueurs
  - Formulaire de contact (Typeform gratuit)

#### Livrables
- ✅ Affiliation Apple Music intégrée (7% commission)
- ✅ Affiliation Deezer opérationnelle (marchés EU)
- ✅ Analytics Plausible configuré (tracking conversions)
- ✅ SEO optimisé (Open Graph, Schema.org, Sitemap)
- ✅ Tests de charge : 500 connexions simultanées OK
- ✅ Production déployée : Frontend (Cloudflare) + Backend (Oracle Cloud)
- ✅ Monitoring actif (Uptime, Performance, Logs)
- ✅ Documentation complète (User + Developer)

#### 🔍 Validation de Phase (Go / No-Go)
- [ ] **Checklist Pré-Lancement**
  - ✅ SSL configuré (HTTPS + WSS)
  - ✅ Aucun lien mort (404)
  - ✅ Formulaires fonctionnent (création/jointure room)
  - ✅ Audio joue sur mobile (iOS Safari débloqué)
  - ✅ Affiliation trackée (test avec lien affilié réel)
  - ✅ Analytics opérationnel (événements reçus)
  - ✅ Tests cross-browser (Chrome, Firefox, Safari)
  - ✅ RGPD compliant (Cookie banner, Privacy Policy)
  - ✅ Load test passé (500 connexions)

- [ ] **Soft Launch (Beta Privée)**
  - Inviter 50 beta testeurs (famille, amis, Discord)
  - Observer métriques pendant 72h
  - Corriger bugs critiques identifiés

- [ ] **Public Launch**
  - Post sur Reddit : r/webdev, r/music, r/internetisbeautiful
  - Tweet avec démo vidéo
  - Product Hunt launch (préparer pitch + visuals)
  - Press release : Envoyer à TechCrunch, The Verge (angle : "gratuit, sans pub")

#### 📈 Objectifs Post-Lancement (30 jours)
- 🎯 **Trafic** : 5000 visiteurs uniques
- 🎯 **Engagement** : 1000 parties jouées (80% Guest, 20% Accounts)
- 🎯 **Conversion Guest → Account** : 10% après 1ère partie, 25% après 3 parties
- 🎯 **Conversion Affiliation** : 50 clics affiliation (CTR ~5%)
- 🎯 **Revenu estimé** : $50-100 (50 clics × 5% conversion × $10 panier × 7%)
- 🎯 **Rétention** : 20% des joueurs reviennent dans les 7 jours

#### 📊 Funnel de Conversion Guest → Account (Cible 3 Mois)

```
100 Visiteurs Landing Page
  └→ 80 Créent partie (80% - pas d'inscription requise)
      └→ 65 Finissent partie (81% complétion)
          └→ 20 Voient modal inscription (31% après score > 500)
              └→ 8 S'inscrivent (40% conversion modal)
                  
= 8% conversion totale Visiteur → Account
  (vs 2-3% moyenne industrie avec inscription obligatoire)
```

**Facteurs de succès identifiés** :
- 🎯 Aucune friction à l'entrée (Guest Mode transparent)
- 🎯 Preuve de valeur avant demande (joue d'abord, inscris-toi après)
- 🎯 Incentive clair (conserver score, classement mondial)
- 🎯 Timing optimal (modal après succès, score > 500)
- 🎯 Fréquence modérée (max 3 affichages, tous les 3 parties)

---

## 🎉 Félicitations, votre application est lancée !
- [ ] **Breakpoints TailwindCSS**
  - Mobile : < 640px (design principal)
  - Tablet : 640-1024px
  - Desktop : > 1024px
  
- [ ] **Adaptations Mobile**
  - Boutons plus larges (min 48x48px pour toucher)
  - Clavier virtuel : `input.focus()` déclenche scroll automatique
  - Orientation : Lock en portrait sur mobile (CSS)
  - Fullscreen API : Proposer mode plein écran pour immersion

- [ ] **PWA (Progressive Web App)**
  - Manifest.json : Icône, nom, couleurs
  - Service Worker : Cache assets pour offline
  - Installation : "Ajouter à l'écran d'accueil"

##### 4.5 Accessibilité WCAG 3.0

- [ ] **Daltonisme (8% population masculine)**
  - Ne jamais utiliser vert/rouge seuls
  - Ajouter icônes : ✓ (correct), ✗ (incorrect)
  - Mode haut contraste : Toggle dans settings
  - Test avec simulateur : Chromatic (Chrome extension)

- [ ] **Navigation Clavier**
  - `Tab` : Navigation entre boutons
  - `Enter` / `Space` : Sélection
  - `Escape` : Fermer modals
  - Visible focus indicators (outline bleu)

- [ ] **Screen Readers**
  - ARIA labels sur boutons : `aria-label="Créer une partie"`
  - ARIA live regions : Annonce des nouveaux joueurs
  - Alt text sur images

- [ ] **Réduire animations** (Motion sickness)
  - Respecter `prefers-reduced-motion` CSS
  - Toggle "Mode Animations" dans settings

#### Livrables
- ✅ Frontend React complet (5 pages fonctionnelles)
- ✅ Design system cohérent (TailwindCSS custom theme)
- ✅ Gamification implémentée (Streak, Comeback, Badges)
- ✅ Tests accessibilité : WAVE, Lighthouse (score > 90)
- ✅ Tests cross-browser (Chrome, Firefox, Safari)
- ✅ Tests mobile (iOS Safari, Chrome Android)

#### 🔍 Validation de Phase
- **Test UX** : 10 utilisateurs beta jouent 3 parties
  - Mesurer taux de complétion (objectif > 90%)
  - Collecter feedback (SUS Score)
  - Itérer sur frictions identifiées
  
- **Comparaison Concurrentielle**
  - Notre UI vs Blinest vs SongPop
  - Critères : Modernité, Fluidité, Clarté
  - Objectif : "Meilleure UI du marché"ponse.arrayBuffer();
    const audioBuffer = await audioContext.decodeAudioData(arrayBuffer);
    return audioBuffer;
  }
  
  // Fonction de lecture planifiée
  function playAtTime(audioBuffer, startTime) {
    const source = audioContext.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(audioContext.destination);
    
    // Conversion timestamp Unix → AudioContext time
    const now = audioContext.currentTime;
    const delay = (startTime - (Date.now() + clockOffset)) / 1000;
    
    if (delay > 0) {
      source.start(now + delay); // Planification future
    } else {
      // Retard : jouer immédiatement avec seek
      const seekTime = Math.abs(delay);
      source.start(0, seekTime); // Commence à seekTime secondes
    }
  }
  ```

- [ ] **Pré-chargement Buffer**
  - Télécharger le fichier audio 5 secondes avant `startTime`
  - Afficher loader : "Chargement du morceau..."
  - Validation : Buffer complet avant d'envoyer `player_ready`

- [ ] **Gestion des Erreurs**
  - Si chargement échoue (connexion lente) : Skip vers next track
  - Si AudioContext bloqué (policy navigateur) : Afficher bouton "Démarrer l'audio"

##### 3.3 Système de Planification Future (Scheduling)

- [ ] **Logique Serveur**
  ```javascript
  // Tous les joueurs ont envoyé 'player_ready'
  function startRound(roomId) {
    const room = rooms.get(roomId);
    const track = room.playlist[room.currentRound];
    
    // Timestamp futur : NOW + 3 secondes (buffer)
    const startTime = Date.now() + 3000;
    
    // Broadcast à tous les joueurs de la room
    io.to(roomId).emit('play_track', {
      trackUrl: track.previewUrl,
      startTime: startTime,
      trackId: track.id, // Pour submit_answer
      duration: 30000 // 30 secondes
    });
    
    // Serveur lance timer pour round_end
    setTimeout(() => {
      endRound(roomId);
    }, 33000); // 30s de musique + 3s de buffer
  }
  ```

- [ ] **Logique Client**
  ```javascript
  socket.on('play_track', async (data) => {
    // 1. Charger le buffer audio
    const audioBuffer = await loadTrack(data.trackUrl);
    
    // 2. Calculer délai avec offset
    const correctedDelay = data.startTime - (Date.now() + clockOffset);
    
    // 3. Afficher compte à rebours visuel (3... 2... 1...)
    showCountdown(correctedDelay);
    
    // 4. Planifier lecture précise
    playAtTime(audioBuffer, data.startTime);
    
    // 5. Démarrer timer UI (30s)
    startAnswerTimer(30000);
  });
  ```

##### 3.4 Tests et Validation

- [ ] **Test Multi-Navigateurs**
  - Chrome, Firefox, Safari (comportements AudioContext différents)
  - Mobile : iOS Safari (nécessite interaction utilisateur pour unlock audio)

- [ ] **Simulation Latence**
  - Chrome DevTools : Network throttling (Fast 3G, Slow 3G)
  - Tester avec 2 machines sur continents différents (VPN)
  - Validation : Différence < 100ms entre les 2 machines

- [ ] **Dashboard Monitoring Temps Réel**
  - Afficher offset de chaque joueur dans l'admin panel
  - Graphique de latence en temps réel
  - Alert si offset > 200ms (joueur en difficulté)

- [ ] **Tests Automatisés**
  - Puppeteer : Lancer 5 instances navigateur simultanées
  - Vérifier que `audioContext.currentTime` est identique (±0.1s)
  - Script de régression pour détecter dégradation

#### Livrables
- ✅ Librairie NTP custom (`@bouuum/ntp-sync`) publiée sur npm (optionnel)
- ✅ Synchronisation audio validée < 100ms sur 95% des connexions
- ✅ Web Audio API remplace totalement `<audio>` HTML5
- ✅ Dashboard admin avec métriques de latence
- ✅ Documentation technique complète de l'algorithme

#### 🔍 Validation de Phase (Make or Break)
- **Test Ultime** : 10 joueurs sur 5 pays différents
  - Lancer la même musique
  - Mesurer précision via analyse des logs
  - **Objectif** : Écart-type < 80ms
  
- **Comparaison Concurrentielle**
  - Jouer à SongPop Party et mesurer leur latence (estimation : 300-500ms)
  - Notre avantage compétitif doit être mesurable et démontrable

#### 📚 Ressources Techniques
- [Web Audio API MDN](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API)
- [Librairie timesync.js](https://github.com/enmasseio/timesync) (inspiration)
- [Network Time Protocol RFC](https://www.rfc-editor.org/rfc/rfc5905)
    total_score BIGINT DEFAULT 0,
    games_played INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT NOW()
  );
  
  -- Table game_sessions (analytics)
  CREATE TABLE game_sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    room_id UUID REFERENCES rooms(id),
    player_id UUID REFERENCES players(id),
    score INT NOT NULL,
    accuracy FLOAT, -- % bonnes réponses
    avg_response_time FLOAT, -- en secondes
    completed_at TIMESTAMP DEFAULT NOW()
  );
  
  -- Index pour performances
  CREATE INDEX idx_rooms_code ON rooms(code);
  CREATE INDEX idx_players_email ON players(email);
  ```

- [ ] **Système d'Authentification Progressive (Guest-First)**
  
  **Philosophie** : Aucune friction à l'entrée, inscription optionnelle post-partie
  
  - [ ] **Mode Guest (Par Défaut - 100% des nouveaux joueurs)**
    ```javascript
    // Génération identité temporaire à la première visite
    function createGuestPlayer() {
      const guestId = crypto.randomUUID();
      const randomNickname = generateAnimalNickname(); // ex: "Panda426"
      const randomAvatar = Math.floor(Math.random() * 20) + 1;
      
      const guestProfile = {
        id: guestId,
        nickname: randomNickname,
        avatar_id: randomAvatar,
        is_guest: true,
        created_at: Date.now()
      };
      
      // Stockage local (pas de serveur)
      localStorage.setItem('bouuum_player', JSON.stringify(guestProfile));
      return guestProfile;
    }
    ```
    - Stockage : `localStorage` navigateur (0 appel serveur)
    - Durée : Permanent jusqu'à clear cache
    - Limite : Scores non synchronisés entre appareils
  
  - [ ] **Modal "Conserver Score" (Après Première Partie)**
    - Trigger : Affichage automatique sur écran Results si `is_guest === true`
    - Message :
      ```
      🎉 Bravo ! Tu as marqué 850 points !
      
      💾 Inscris-toi pour conserver ton score et figurer au classement mondial.
      
      [📧 S'inscrire avec Email]  [🔗 Google]  [🍎 Apple]
      
      [Pas maintenant, rester en Guest]
      ```
    - Design : Non-intrusif, facilement fermable (pas de dark pattern)
  
  - [ ] **Conversion Guest → Compte Permanent**
    ```javascript
    async function upgradeGuestToAccount(guestId, authProvider, email) {
      // 1. Créer compte Supabase
      const { user } = await supabase.auth.signUp({ email, provider: authProvider });
      
      // 2. Migrer données Guest vers compte permanent
      await supabase.from('players').update({
        auth_user_id: user.id,
        email: email,
        is_guest: false,
        upgraded_at: new Date()
      }).eq('id', guestId);
      
      // 3. Transférer historique de parties
      await supabase.from('game_sessions').update({
        player_id: user.id
      }).eq('player_id', guestId);
      
      // 4. Supprimer localStorage, passer en mode authentifié
      localStorage.removeItem('bouuum_player');
      return user;
    }
    ```
  
  - [ ] **Supabase Auth Configuration**
    - OAuth Providers : Google, GitHub, Apple (redirections fluides)
    - Magic Link Email : Connexion sans mot de passe (plus simple)
    - Row Level Security (RLS) :
      ```sql
      -- Les guests voient seulement leurs propres données
      CREATE POLICY "Guests see own data" ON players
      FOR SELECT USING (
        auth.uid() = auth_user_id OR is_guest = true
      );
      ```

##### 2.5 Dockerisation & CI/CD
- [ ] **Dockerfile multi-stage**
  ```dockerfile
  FROM node:20-alpine AS builder
  WORKDIR /app
  COPY package*.json ./
  RUN npm ci --only=production
  COPY . .
  RUN npm run build
  
  FROM node:20-alpine
  WORKDIR /app
  COPY --from=builder /app/dist ./dist
  COPY --from=builder /app/node_modules ./node_modules
  EXPOSE 3000
  CMD ["node", "dist/server.js"]
  ```

- [ ] **GitHub Actions CI/CD**
  - Trigger : Push sur `main` branch
  - Tests : `npm run test` (Jest)
  - Build : `npm run build`
  - Deploy : SSH vers Oracle Cloud + `pm2 reload`

- [ ] **Monitoring et Logs**
  - Winston pour logging structuré (JSON)
  - Rotation des logs (`winston-daily-rotate-file`)
  - Healthcheck endpoint : `GET /health` (vérifie DB, Redis)

#### Livrables
- ✅ VPS Oracle Cloud ARM opérationnel et sécurisé
- ✅ Serveur WebSocket avec 1000 connexions de test réussies
- ✅ Dockerfile + docker-compose pour dev local
- ✅ Base Supabase avec schéma complet
- ✅ SSL configuré (HTTPS + WSS)
- ✅ CI/CD déployant automatiquement sur `main`

#### 🔍 Validation de Phase
- **Test de charge** : `artillery` pour simuler 500 connexions WebSocket simultanées
- **Latence** : Ping WebSocket < 50ms depuis Europe
- **Uptime** : Serveur stable 48h sans redémarrage
- ✅ Repository Git structuré avec CI/CD de base
- ✅ Service API iTunes + Deezer fallback opérationnels
- ✅ Cache Redis fonctionnel (économise quotas)
- ✅ Lecteur audio prototype jouant extraits iTunes
- ✅ Tests unitaires (Jest) : 80%+ de couverture

#### 🔍 Validation de Phase
- **Critère de succès** : Récupérer et jouer 10 extraits différents sans erreur
- **Test de charge** : 100 requêtes API iTunes en 5 minutes sans blocage

---

### **Phase 2 : Backend Core & Infrastructure** (Semaines 3-4)
**Durée : 2 semaines**

#### Objectifs
- Créer le serveur Node.js avec Socket.IO
- Déployer sur Oracle Cloud Infrastructure
- Mettre en place la base de données

#### Tâches détaillées
- [ ] Configuration du VPS Oracle Cloud (OCI)
  - Provisionnement VM ARM (4 OCPUs, 24 Go RAM)
  - Installation Node.js, Nginx, Certbot
  - Configuration firewall (ports 80, 443, 3000)
- [ ] Développement du serveur backend
  - Express.js + Socket.IO
  - Système de Rooms (création, jointure, codes uniques)
  - Gestion des événements (connect, disconnect, reconnect)
- [ ] Configuration Supabase
  - Schéma PostgreSQL (rooms, players, game_sessions)
  - Authentication (Email, Google, Guest mode)
- [ ] Dockerisation de l'application
- [ ] CI/CD avec GitHub Actions

#### Livrables
- ✅ VPS Oracle Cloud configuré et sécurisé
- ✅ Serveur WebSocket fonctionnel
- ✅ Dockerfile et docker-compose.yml
- ✅ Base de données Supabase opérationnelle
- ✅ SSL configuré (Let's Encrypt)

---

### **Phase 3 : Moteur de Synchronisation Temps Réel** (Semaine 5)
**Durée : 1 semaine** ⚠️ **Phase Critique**

#### Objectifs
- Implémenter l'algorithme NTP (Network Time Protocol)
- Intégrer Web Audio API pour précision temporelle
- Synchroniser la lecture audio entre tous les clients

#### Tâches détaillées
- [ ] Implémentation NTP via Socket.IO
  - Calcul de l'offset : $Offset = \frac{(t_1 - t_0) + (t_2 - t_3)}{2}$
  - Burst de 10 pings pour lisser le jitter
  - Compensation automatique de latence
- [ ] Migration vers Web Audio API
  - AudioContext pour horloge matérielle précise
  - AudioBufferSourceNode pour pré-chargement
  - Gestion du seek en cas de retard réseau
- [ ] Système de planification future (Scheduling)
  - Serveur : calcul de `startTime` futur (+3s buffer)
  - Client : `setTimeout` précis avec correction offset
- [ ] Tests de synchronisation multi-clients
  - Simulation de latences variées (50ms-500ms)
  - Validation de la tolérance < 100ms

#### Livrables
- ✅ Algorithme NTP fonctionnel et testé
- ✅ Synchronisation audio ± 100ms garantie
- ✅ Dashboard de monitoring de latence
- ✅ Tests automatisés de synchronisation

---

### **Phase 4 : Gameplay & Interface Utilisateur** (Semaines 6-7)
**Durée : 2 semaines**

#### Objectifs
- Créer l'interface React complète
- Implémenter la gamification
- Développer le système de scoring

#### Tâches détaillées
- [ ] Architecture frontend React + Vite
  - Routing (Lobby, Game, Results)
  - State management (Zustand ou Context API)
  - TailwindCSS pour styling
- [ ] Écrans principaux
  - **Lobby** : Création/Jointure de room, QR Code, Chat
  - **Game** : Player audio, QCM, Timer, Leaderboard live
  - **Results** : Podium, statistiques, replay
- [ ] Gamification
  - Système de streaks (multiplicateur x2, x3)
  - Badges et titres ("Flash", "Encyclopédie Vivante")
  - Particules et animations (Framer Motion)
  - Feedback auditif (sons de succès/échec)
- [ ] Système de scoring dynamique
  - $Score = Base + (TempsRestant \times Multiplicateur)$
  - Mécanique de comeback (dernier round x2)
- [ ] Responsive design (Mobile First)
  - Adaptations tactiles
  - Gestion du clavier virtuel
- [ ] Accessibilité WCAG
  - Contrastes daltonisme
  - Navigation au clavier
  - ARIA labels

#### Livrables
- ✅ Interface React complète et responsive
- ✅ Lobby fonctionnel avec chat temps réel
- ✅ Mécaniques de gamification implémentées
- ✅ Leaderboard en temps réel
- ✅ Tests d'accessibilité validés

---

### **Phase 5 : Monétisation & Lancement** (Semaine 8)
**Durée : 1 semaine**

#### Objectifs
- Intégrer l'affiliation Apple Music et Deezer
- Mettre en place l'analytics
- Préparer le lancement public

#### Tâches détaillées
- [ ] Affiliation Apple Music
  - Smart Links avec tokens `at` et `ct`
  - Tracking par campagne (genre, décennie)
  - Tests de conversion
- [ ] Affiliation Deezer (via Awin)
  - Géolocalisation (France, Brésil → Deezer)
  - Deep linking vers titres
- [ ] Analytics
  - Google Analytics 4 ou Plausible
  - Tracking événements (plays, conversions, shares)
  - Dashboard business metrics
- [ ] SEO & Marketing
  - Meta tags Open Graph
  - Sitemap XML
  - Schema.org markup (MusicPlaylist)
- [ ] Tests de charge
  - Simulation 500 connexions simultanées
  - Monitoring CPU/RAM Oracle Cloud
- [ ] Déploiement final
  - Cloudflare Pages (frontend)
  - Oracle Cloud (backend)
  - Configuration DNS et CDN

#### Livrables
- ✅ Affiliation Apple/Deezer opérationnelle
- ✅ Tracking analytics complet
- ✅ SEO optimisé
- ✅ Application déployée en production
- ✅ Documentation utilisateur et API

---

## 📊 Capacités Techniques & Scalabilité

### **Infrastructure Gratuite (Oracle Cloud + Cloudflare)**

#### Ressources Serveur (Oracle Cloud Always Free)
- **CPU** : 4 OCPUs Ampere (ARM)
- **RAM** : 24 Go
- **Stockage** : 200 Go Boot Volume
- **Réseau** : 10 To/mois de transfert sortant

#### Calculs de Capacité

##### 1. **Connexions WebSocket Simultanées**

**Formule** :
```
Connexions_Max = (RAM_Disponible / RAM_par_Connexion) × Facteur_Efficacité
```

**Calcul détaillé** :
- RAM disponible après OS/Services : ~20 Go
- RAM par connexion Socket.IO : ~10-15 Mo (inclut buffer Node.js)
- Facteur d'efficacité : 0.7 (marge de sécurité)

```
Connexions_Max = (20000 Mo / 12.5 Mo) × 0.7
                ≈ 1600 × 0.7
                ≈ 1120 connexions simultanées
```

**🎯 Capacité Réaliste : 800-1000 connexions WebSocket simultanées**

##### 2. **Parties Multijoueur Concurrentes**

Si chaque partie contient en moyenne 6 joueurs :
```
Parties_Simultanées = 1000 / 6 ≈ 166 parties
```

**🎯 Capacité : ~150-170 parties simultanées**

##### 3. **Utilisateurs Mensuels Totaux**

Limité par la bande passante (10 To/mois) :

**Hypothèses** :
- 1 partie = 10 rounds × 500 Ko par extrait = 5 Mo
- 1 utilisateur moyen = 3 parties/mois = 15 Mo
- Overhead frontend/API : ×1.5 = 22.5 Mo/utilisateur/mois

```
Utilisateurs_Max_Mensuel = 10 000 000 Mo / 22.5 Mo
                          ≈ 444 000 utilisateurs/mois
```

**🎯 Capacité : ~400 000 utilisateurs actifs mensuels (MAU)**

##### 4. **Joueurs Simultanés dans le Monde**

En considérant une distribution géographique et des pics de trafic :

**Distribution type** (basée sur analytics de jeux similaires) :
- 🌍 **Europe** : 40% → 400 connexions
- 🌎 **Amérique du Nord** : 30% → 300 connexions
- 🌏 **Asie/Pacifique** : 20% → 200 connexions
- 🌍 **Reste du monde** : 10% → 100 connexions

**🎯 Capacité Répartie : 1000 joueurs simultanés répartis mondialement**

---

### **Tableau Récapitulatif des Capacités**

| Métrique | Capacité (Infrastructure Gratuite) | Avec Scalabilité (Payant) |
|----------|-----------------------------------|---------------------------|
| **Connexions WebSocket Simultanées** | 800-1000 | 10 000+ (load balancing) |
| **Parties Concurrentes** | 150-170 | 1500+ |
| **Utilisateurs Mensuels Actifs (MAU)** | 400 000 | Illimité (CDN) |
| **Pics de Trafic (Joueurs/Minute)** | 1000 | 10 000+ |
| **Latence Moyenne (Synchronisation)** | < 100ms | < 50ms (multi-région) |
| **Uptime Garanti** | 99.5% | 99.95% (HA) |

---

## 🚀 Stratégie de Mise à l'Échelle

### **Phase Gratuite (0-50k MAU)**
- Infrastructure actuelle suffisante
- Monitoring et optimisation continue

### **Phase Transition (50k-200k MAU)**
- Ajout d'un second VPS Oracle Cloud (toujours gratuit)
- Load balancing avec Nginx
- Redis pour sessions partagées

### **Phase Payante (200k+ MAU)**
- Migration vers Oracle Cloud Paid Tier
- Multi-région (US, EU, APAC)
- Kubernetes pour orchestration
- CDN amélioré (Cloudflare Pro)

**Coût estimé Phase Payante** : ~$200-500/mois pour 1M MAU

---

## ⚠️ Risques et Limitations

### **Limitations Techniques**
1. **Latence Réseau** : Joueurs avec connexion < 2 Mbps auront des désynchronisations
2. **Navigateurs** : Web Audio API non supportée sur navigateurs très anciens (< 2020)
3. **Mobile Data** : 5 Mo/partie peut être coûteux pour utilisateurs avec data limitée

### **Risques Légaux**
1. **RGPD** : Nécessite consentement cookies et politique de confidentialité (Supabase facilite)
2. **Droit d'auteur** : Les extraits de 30s sont légaux (fair use promotionnel), mais documenter l'usage

### **Limitations API**
- **iTunes Search** : ~20 requêtes/minute (nécessite cache Redis)
- **Supabase Free** : 500 Mo DB (suffisant pour 100k+ utilisateurs)

---

## 📈 KPIs de Succès

### **Semaine 4** (Post-MVP)
- ✅ 10 parties de test réussies sans crash
- ✅ Synchronisation < 150ms sur 95% des connexions

### **Semaine 8** (Lancement)
- 🎯 100 utilisateurs beta testeurs
- 🎯 Taux de complétion partie > 80%
- 🎯 Au moins 1 conversion affiliation Apple Music

### **3 Mois Post-Lancement**
- 🎯 5000 MAU (dont 80% Guest, 20% Accounts)
- 🎯 50 parties simultanées en pic
- 🎯 Taux de conversion Guest → Account : 15% après 3 parties
- 🎯 Revenu affiliation : $200-500/mois

### **1 An**
- 🎯 50 000 MAU (dont 60% Guest, 40% Accounts)
- 🎯 500 connexions simultanées régulières
- 🎯 Taux de conversion Guest → Account : 25% après 5 parties
- 🎯 Revenu affiliation : $2000-5000/mois

### 📊 Funnel de Conversion Guest → Account (Cible)

```
100 Visiteurs Landing Page
  └─→ 80 Créent partie (80% conversion - pas d'inscription)
      └─→ 65 Finissent partie (81% complétion)
          └─→ 20 Voient modal inscription (31% après 1ère partie)
              └─→ 8 S'inscrivent (40% conversion modal)
                  
= 8% de conversion totale Visiteur → Account (vs 2-3% industrie)
```

---

## 🛠️ Stack Technologique Finale

| Composant | Technologie | Hébergement | Coût |
|-----------|-------------|-------------|------|
| **Frontend** | React 18 + Vite + TailwindCSS | Cloudflare Pages | $0 |
| **Backend** | Node.js 20 + Express + Socket.IO | Oracle Cloud (OCI) | $0 |
| **Base de Données** | PostgreSQL 15 | Supabase | $0 |
| **Authentication** | OAuth 2.0 | Supabase Auth | $0 |
| **Audio Source** | iTunes Search API | Apple CDN | $0 |
| **CDN/DNS** | Cloudflare | Cloudflare Free | $0 |
| **SSL** | Let's Encrypt | Auto (Certbot) | $0 |
| **Monitoring** | Grafana Cloud Free Tier | Grafana Cloud | $0 |
| **Analytics** | Plausible (self-hosted) | Oracle Cloud | $0 |

**💰 Coût Total Infrastructure : 0€/mois**

---

## 📞 Prochaines Étapes Immédiates

1. **Créer le repository Git** avec structure monorepo
2. **Configurer le compte Oracle Cloud** et provisionner le VPS
3. **Tester l'API iTunes Search** et analyser les quotas réels
4. **Créer un prototype Socket.IO** local avec 2 clients
5. **Designer les wireframes** de l'interface (Figma)

---

## 🎓 Ressources & Documentation

- [Documentation Socket.IO](https://socket.io/docs/v4/)
- [iTunes Search API](https://developer.apple.com/library/archive/documentation/AudioVideo/Conceptual/iTuneSearchAPI/)
- [Web Audio API MDN](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API)
- [Oracle Cloud Always Free](https://www.oracle.com/cloud/free/)
- [Apple Music Affiliate Program](https://performance-partners.apple.com/)

---

**🎵 BlindTest Pro - "La musique unit, le code crée, l'affiliation finance."**

*Dernière mise à jour : 21 janvier 2026*
