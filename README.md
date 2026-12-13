# Application d'apprentissage des Kanas (Hiragana & Katakana)

Application web interactive développée en Vue.js 3 et TypeScript permettant d'apprendre et de réviser les syllabaires japonais (Hiragana et Katakana) à travers des cartes mémoire (flashcards) et des questionnaires à choix multiples (QCM).

## Fonctionnalités
* **Accueil et sélection du mode :** Choix du syllabaire et du mode d'entraînement depuis une interface claire (`HomeView.vue`).
* **Mode Cartes Mémoire (Flashcards) :** Révision interactive des caractères japonais et de leur lecture en rōmaji (`AfficherCarteView.vue`).
* **Mode Quiz (QCM) :** Entraînement dynamique avec génération de questions et suivi des réponses via un store dédié (`AfficherQCMView.vue`, `quizzKana.ts`).
* **Typographie japonaise soignée :** Intégration locale de la police *Noto Sans JP* pour un affichage lisible et fidèle des caractères.

## Stack Technique
* **Framework Front-end :** Vue.js 3 (Composition API)
* **Langage :** TypeScript (typage strict des structures de données de kanas)
* **Gestion d'état :** Pinia (`stores/getKana.ts`, `stores/quizzKana.ts`)
* **Routage :** Vue Router (`router/index.ts`)
* **Outil de build :** Vite

## Architecture du projet
* `src/views/` : Pages principales de l'application (`HomeView`, `AfficherCarteView`, `AfficherQCMView`).
* `src/stores/` : Gestion centralisée de l'état avec Pinia (récupération des kanas et logique du quiz).
* `src/services/` : Couche d'accès aux données (`getKana.service.ts`, `localsource.service.ts`).
* `src/datasource/` : Jeu de données complet des Hiragana et Katakana (`data.ts`).
* `src/types/` : Interfaces et définitions TypeScript (`kana.ts`).

## Installation et lancement en local
1. Cloner le dépôt : `git clone https://github.com/Esteban-Dubois/apprentissage-kana.git`
2. Installer les dépendances : `npm install`
3. Lancer le serveur de développement : `npm run dev`
