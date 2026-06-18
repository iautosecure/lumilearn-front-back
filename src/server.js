// ═════════════════════════════════════════════════════════════
// SERVEUR PRINCIPAL — LumiLearn Backend
//
// Démarrage :
//   npm run dev    → développement (rechargement automatique)
//   npm start      → production
//
// Init base de données :
//   npm run seed
// ═════════════════════════════════════════════════════════════
require('dotenv').config();

const express    = require('express');
const cors       = require('cors');
const session    = require('express-session');
const path       = require('path');
const connectDB  = require('./config/database');

// Importer toutes les routes
const authRoutes    = require('./routes/auth');
const audioRoutes   = require('./routes/audio');
const quizRoutes    = require('./routes/quiz');
const contactRoutes = require('./routes/contact');

const app  = express();
const PORT = process.env.PORT || 5000;

// ── ÉTAPE 1 : Connexion MongoDB ──────────────────────────────
connectDB();

// ── ÉTAPE 2 : Middlewares globaux ────────────────────────────

// CORS — autorise le frontend (Live Server port 5500) à appeler le backend
app.use(cors({
  origin: [
    'http://127.0.0.1:5500',
    'http://localhost:5500',
    'http://127.0.0.1:3000',
    'http://localhost:3000'
  ],
  credentials: true  // OBLIGATOIRE pour que les sessions (cookies) fonctionnent
}));

// Lire le JSON dans les requêtes entrantes
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir les fichiers statiques (MP3, images…) depuis public/
// Accès : http://localhost:5000/Audio/Earth.mp3
app.use(express.static(path.join(__dirname, '../public')));

// ── ÉTAPE 3 : Configuration des sessions ─────────────────────
// Les sessions remplacent JWT — le serveur mémorise qui est connecté
app.use(session({
  secret:            process.env.SESSION_SECRET || 'lumilearn_secret',
  resave:            false,
  saveUninitialized: false,
  cookie: {
    maxAge:   1000 * 60 * 60 * 24,  // 1 jour en millisecondes
    httpOnly: true,                  // inaccessible depuis JavaScript côté client (sécurité)
    secure:   false                  // true uniquement en production avec HTTPS
  }
}));

// ── ÉTAPE 4 : Déclaration des routes ─────────────────────────
app.use('/api/auth',    authRoutes);    // inscription, connexion…
app.use('/api/audio',   audioRoutes);   // livres audio
app.use('/api/quiz',    quizRoutes);    // résultats quiz
app.use('/api/contact', contactRoutes); // formulaire contact

// Route de test rapide — vérifier que le serveur tourne
app.get('/api/ping', (req, res) => {
  res.json({
    success: true,
    message: '🌟 LumiLearn API opérationnelle !',
    heure:   new Date().toLocaleTimeString('fr-FR')
  });
});

// ── ÉTAPE 5 : Gestion des routes inexistantes ────────────────
app.use((req, res) => {
  res.status(404).json({ success:false, message:`Route "${req.url}" introuvable.` });
});

// ── ÉTAPE 6 : Démarrage ──────────────────────────────────────
app.listen(PORT, () => {
  console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log(`  🌟  LumiLearn Backend démarré`);
  console.log(`  📡  URL     : http://localhost:${PORT}`);
  console.log(`  🏥  Ping   : http://localhost:${PORT}/api/ping`);
  console.log(`  🔐  Auth   : http://localhost:${PORT}/api/auth`);
  console.log(`  🎧  Audio  : http://localhost:${PORT}/api/audio`);
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
});

