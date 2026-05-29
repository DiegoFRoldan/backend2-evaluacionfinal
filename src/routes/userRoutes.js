const express = require('express');
const router = express.Router();

const userController = require('../controllers/userController');
const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');

// ==========================================
// RUTAS DE USUARIO
// ==========================================

// Ruta protegida (require JWT)
router.get('/profile', authMiddleware, userController.getProfile);

// Ruta protegida con ROL ADMIN
router.get('/admin', authMiddleware, roleMiddleware.verifyAdmin, userController.getAdmin);

// Fin
module.exports = router;