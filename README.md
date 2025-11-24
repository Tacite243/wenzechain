# WenzeChain Monorepo

> **WenzeChain** est une marketplace décentralisée basée sur la blockchain **Cardano**. Elle connecte les vendeurs indépendants avec les jeunes acheteurs, fonctionnant comme un "Bon Coin" sécurisé par la blockchain.

![CI Status](https://github.com/votre-org/wenzechain/actions/workflows/ci.yml/badge.svg)

## 🏗 Architecture Technique

Ce projet utilise une architecture **Monorepo** gérée par [Turborepo](https://turbo.build/) et [pnpm](https://pnpm.io/).
La particularité de ce monorepo est l'**isolation stricte** : il n'y a pas de dépendances partagées (pas de dossier `packages/`). Chaque application est autonome pour garantir la stabilité.

### Les Applications

| Dossier | Type | Stack Technique | Description |
| :--- | :--- | :--- | :--- |
| `apps/web` | Frontend | **React + JavaScript** (Vite) | Le portail web pour les acheteurs et vendeurs. |
| `apps/mobile` | Mobile | **React Native + TypeScript** | Application mobile (iOS/Android) avec NativeWind. |
| `apps/backend` | API | **Node.js + TypeScript** | API Backend connectée à Supabase et Cardano. |

## 🚀 Installation et Démarrage

### Prérequis
- **Node.js** >= 18
- **pnpm** >= 9 (requis pour la gestion des workspaces)

### 1. Installation des dépendances
À la racine du projet :
```bash
pnpm install