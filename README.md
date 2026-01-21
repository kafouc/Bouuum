# 🎵 Bouuum - Blind Test Musical Nouvelle Génération

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D20.0.0-brightgreen)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue)](https://www.typescriptlang.org/)

Application de blind test musical multijoueur avec synchronisation audio en temps réel "Zero Latency". 100% gratuite, sans publicité intrusive, avec inscription optionnelle après avoir joué.

## ✨ Fonctionnalités

- 🎮 **Mode Guest** : Joue immédiatement sans compte (< 5 secondes)
- ⚡ **Synchronisation NTP** : Lecture audio simultanée sur tous les appareils (± 100ms)
- 🌍 **Multijoueur Global** : Jusqu'à 10 joueurs par partie
- 🎵 **Catalogue iTunes** : Millions de titres disponibles
- 🏆 **Gamification** : Streaks, badges, leaderboards
- 📱 **PWA** : Installable sur mobile et desktop
- ♿ **Accessibilité** : WCAG 3.0 compliant (daltonisme, navigation clavier)

## 🏗️ Architecture

```
/bouuum
  ├── /frontend      # React + Vite + TailwindCSS
  ├── /backend       # Node.js + Express + Socket.IO
  ├── /shared        # Types TypeScript partagés
  └── /docs          # Documentation API et architecture
```

## 🚀 Quick Start

### Prérequis

- Node.js >= 20.0.0
- npm >= 10.0.0
- Docker & Docker Compose (optionnel)

### Installation

```bash
# Cloner le repository
git clone https://github.com/kafouc/Bouuum.git
cd Bouuum

# Installer les dépendances (monorepo)
npm install

# Configurer les variables d'environnement
cp backend/.env.example backend/.env
# Éditer backend/.env avec vos clés

# Initialiser Husky (pre-commit hooks)
npm run prepare
```

### Développement Local

#### Option 1 : Sans Docker

```bash
# Terminal 1 : Démarrer Redis (si installé localement)
redis-server

# Terminal 2 : Démarrer le backend
npm run dev:backend

# Terminal 3 : Démarrer le frontend
npm run dev:frontend
```

#### Option 2 : Avec Docker

```bash
# Démarrer tous les services
docker-compose up

# Frontend : http://localhost:3000
# Backend API : http://localhost:5000
# Redis : localhost:6379
```

### Scripts Disponibles

```bash
npm run dev            # Démarre backend + frontend en parallèle
npm run build          # Build production
npm run lint           # Linter ESLint
npm run format         # Formater avec Prettier
npm run format:check   # Vérifier formatage
```

## 📚 Documentation

- [Architecture Technique](./docs/ARCHITECTURE.md)
- [API Reference](./docs/API.md)
- [Roadmap Complète](./ROADMAP.md)
- [Guest Mode Strategy](./GUEST_MODE.md)

## 🛠️ Stack Technologique

| Composant | Technologie | Hébergement |
|-----------|-------------|-------------|
| Frontend | React 18 + Vite | Cloudflare Pages |
| Backend | Node.js 20 + Express | Oracle Cloud (ARM) |
| WebSocket | Socket.IO 4.x | - |
| Database | PostgreSQL 15 | Supabase |
| Cache | Redis 7 | Self-hosted |
| Audio API | iTunes Search | Apple CDN |

**Coût Total : 0€/mois** 🎉

## 🎯 Différenciation vs Concurrents

| Fonctionnalité | SongPop | Blindtest.gg | **Bouuum** |
|----------------|---------|--------------|------------|
| Inscription requise | ✅ Oui | ✅ Oui (+ Spotify Premium) | ❌ Non (Guest Mode) |
| Synchronisation | ⚠️ Bugs fréquents | ⚠️ Variable | ✅ < 100ms garanti |
| Publicité | 🔴 Intrusive | ⚠️ Modérée | 🟢 Affiliation native |
| Coût pour jouer | $4.99/mois VIP | Gratuit | 🟢 100% Gratuit |

## 🤝 Contribution

Les contributions sont les bienvenues ! Merci de lire [CONTRIBUTING.md](./CONTRIBUTING.md) avant de soumettre une PR.

### Guidelines

1. Fork le projet
2. Créer une branche feature (`git checkout -b feature/AmazingFeature`)
3. Commit les changements (`git commit -m 'Add AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📊 Roadmap

- [x] Phase 1 : MVP Fondation (Semaines 1-2)
- [ ] Phase 2 : Backend & Oracle Cloud (Semaines 3-4)
- [ ] Phase 3 : Synchronisation NTP (Semaine 5)
- [ ] Phase 4 : UI/UX & Gamification (Semaines 6-7)
- [ ] Phase 5 : Monétisation & Lancement (Semaine 8)

Voir [ROADMAP.md](./ROADMAP.md) pour les détails complets.

## 📄 License

Ce projet est sous licence MIT. Voir [LICENSE](./LICENSE) pour plus d'informations.

## 🙏 Remerciements

- [iTunes Search API](https://performance-partners.apple.com/search-api) pour le catalogue musical
- [Oracle Cloud](https://www.oracle.com/cloud/free/) pour l'infrastructure gratuite
- [Supabase](https://supabase.com/) pour la base de données et l'auth
- La communauté open source

---

**🎵 Fait avec ❤️ par l'équipe Bouuum**

*"La musique unit, le code crée, l'affiliation finance."*