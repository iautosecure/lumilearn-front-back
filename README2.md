# 🌟 LumiLearn — Backend Node.js + MongoDB

## Structure du projet

```
lumilearn/
│
├── backend/                        ← Serveur Node.js + Express
│   ├── .env                        ← Variables d'environnement
│   ├── package.json
│   └── src/
│       ├── server.js               ← Point d'entrée principal
│       ├── config/
│       │   ├── database.js         ← Connexion MongoDB
│       │   └── seed.js             ← Données de simulation
│       ├── models/
│       │   ├── User.js             ← Collection users
│       │   ├── Audio.js            ← Collection audios
│       │   ├── QuizResult.js       ← Collection quiz_results
│       │   └── Contact.js          ← Collection contacts
│       ├── middleware/
│       │   └── session.js          ← Vérification de session
│       ├── routes/
│       │   ├── auth.js             ← /api/auth/*
│       │   ├── audio.js            ← /api/audio/*
│       │   ├── quiz.js             ← /api/quiz/*
│       │   └── contact.js          ← /api/contact/*
│       └── public/
│           ├── Audio/              ← ⬅ Copier tes MP3 ici
│           └── Images/             ← ⬅ Copier tes images ici
│
├── frontend/                       ← Tes pages HTML (à modifier)
│   ├── api.js                      ← NEW — fonctions fetch() centralisées
│   ├── auth.js                     ← REMPLACÉ — connecté au backend
│   ├── contact.js                  ← REMPLACÉ — connecté au backend
│   ├── audio.html                  ← REMPLACÉ — charge depuis MongoDB
│   └── login.html                  ← REMPLACÉ — avec sélecteur de classe
│
├── POSTMAN_GUIDE.md                ← Guide de test des APIs
└── README.md                       ← Ce fichier
```

---

## 🚀 Démarrage rapide

### Prérequis
- Node.js installé (`node --version`)
- MongoDB installé et lancé (`mongod`)

### 1. Installer les dépendances
```bash
cd backend
npm install
```

### 2. Copier les fichiers audio
```bash
# Copier tes MP3 depuis ton projet frontend
cp chemin/vers/Audio/*.mp3 backend/src/public/Audio/
cp chemin/vers/Images/* backend/src/public/Images/
```

### 3. Créer la base de données
```bash
npm run seed
```

### 4. Démarrer le serveur
```bash
npm run dev
```

Le serveur tourne sur `http://localhost:5000`

### 5. Lancer le frontend
- Ouvrir le dossier `frontend/` avec **Live Server** (VS Code)
- URL : `http://127.0.0.1:5500`

---

## 📋 Modifier les pages HTML existantes

Pour connecter une page HTML au backend, ajouter ces 2 lignes **avant** tout autre `<script>` :

```html
<script src="api.js"></script>
<script src="auth.js"></script>
```

Et pour le formulaire contact, ajouter aussi :
```html
<script src="contact.js"></script>
```

---

## 🗄️ Collections MongoDB

| Collection     | Utilisation |
|----------------|-------------|
| `users`        | Comptes étudiants et admins |
| `audios`       | Livres audio (titre, fichier, niveau) |
| `quiz_results` | Résultats de quiz par étudiant |
| `contacts`     | Messages du formulaire contact |

---

## 🔑 Comptes de test

| Rôle    | Email                    | Mot de passe |
|---------|--------------------------|--------------|
| Classe 1 | yasmine@lumilearn.com   | 123456 |
| Classe 2 | lina@lumilearn.com      | 123456 |
| Classe 3 | nour@lumilearn.com      | 123456 |
| Classe 4 | sana@lumilearn.com      | 123456 |
| Classe 5 | ines@lumilearn.com      | 123456 |
| Classe 6 | ahmed@lumilearn.com     | 123456 |
| Admin    | admin@lumilearn.com     | admin123 |
"# lumilearn-front-back" 
"# lumilearn-front-back" 
