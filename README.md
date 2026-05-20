# Todo App

Application de gestion de tâches avec **React**, **Context API** et **Tailwind CSS**.

## Fonctionnalités

| Fonctionnalité | Description |
|----------------|-------------|
| CRUD | Ajouter, modifier, supprimer des tâches |
| Terminée | Cocher / décocher une tâche |
| Filtres | Toutes · En cours · Terminées |
| localStorage | Persistance automatique |
| Drag & drop | Réordonner par glisser-déposer (HTML5) |
| Animations | Transitions CSS |
| Firebase | Sync Firestore optionnelle |

## Démarrage rapide

```bash
cd /home/bazagod/todo-app
npm install
npm run dev
```

Packages bonus (recommandés pour Firebase et build Tailwind intégré) :

```bash
npm install firebase framer-motion @dnd-kit/core @dnd-kit/sortable @dnd-kit/utilities tailwindcss @tailwindcss/vite
```

## Structure

```
src/
├── context/TodoContext.jsx   # État global (Context API)
├── components/               # UI
├── firebase/config.js        # Firebase (import dynamique)
└── utils/storage.js          # localStorage
```

## Firebase

1. Projet sur [Firebase Console](https://console.firebase.google.com/)
2. Activer **Cloud Firestore**
3. `cp .env.example .env` et remplir les clés
4. `npm install firebase`

Sans `.env`, l'app utilise uniquement **localStorage**.

## Stack

- React 19 + Vite 8
- Context API
- Tailwind CSS (CDN en dev ; plugin Vite en option)
- Firebase Firestore (bonus)
- Animations CSS + HTML5 Drag & Drop
