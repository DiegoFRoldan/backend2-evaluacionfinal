const express = require('express');
const router = express.Router();
const passport = require('passport');

const authController = require('../controllers/authController');

// ==========================================
// RUTAS DE AUTENTICACIÓN
// ==========================================

// Registro
router.post('/register', authController.register);

// Login Local
router.post('/login', authController.login);

// Logout
router.post('/logout', authController.logout);

// GitHub OAuth
router.get('/github', passport.authenticate('github', { scope: ['user:email'] }));

router.get('/github/callback', 
  passport.authenticate('github', { failureRedirect: '/login' }), 
  authController.githubLogin
);

// ==========================================
// EXPORT
// ==========================================
module.exports = router;