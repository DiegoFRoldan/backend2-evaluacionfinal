// Middleware de autenticación
const authMiddleware = require('../middlewares/authMiddleware');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// ==========================================
// PROFILE (Ruta Protegida)
// ==========================================
exports.getProfile = async (req, res) => {
  try {
    // Busca el usuario por el ID que viene en req.user ( seteado por el middleware)
    const user = await User.findById(req.user.id).select('-password');
    
    if (!user) return res.status(404).json({ msg: 'Usuario no encontrado' });

    res.json({ user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ==========================================
// ADMIN (Ruta Protegida por Rol)
// ==========================================
exports.getAdmin = async (req, res) => {
  try {
    res.json({ msg: 'Bienvenido al panel de ADMINISTRADOR' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};