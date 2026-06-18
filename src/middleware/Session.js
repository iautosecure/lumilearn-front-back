// ─────────────────────────────────────────────────────────────
// MIDDLEWARE : vérification de session
// Utilisé pour protéger les routes qui nécessitent d'être connecté
// ─────────────────────────────────────────────────────────────

// Vérifie que l'utilisateur est connecté (session active)
function estConnecte(req, res, next) {
  if (req.session && req.session.user) {
    return next(); // session valide → continuer
  }
  return res.status(401).json({
    success: false,
    message: 'Tu dois être connecté pour accéder à cette ressource.'
  });
}

// Vérifie que l'utilisateur est admin
function estAdmin(req, res, next) {
  if (req.session && req.session.user && req.session.user.role === 'admin') {
    return next();
  }
  return res.status(403).json({
    success: false,
    message: 'Accès réservé aux administrateurs.'
  });
}

module.exports = { estConnecte, estAdmin };