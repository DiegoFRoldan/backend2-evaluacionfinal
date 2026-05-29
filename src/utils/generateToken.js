const passport = require('passport');
const generateToken = require('../utils/generateToken');

exports.login = (req, res, next) => {
  passport.authenticate('local', { session: true }, (err, user, info) => {
    if (err) return res.status(500).json({ msg: err.message });
    if (!user) return res.status(401).json({ msg: info.msg });

    // 1. Iniciar sesión (necesario si usamos sesiones, aunque usemos cookie también)
    req.logIn(user, async (err) => {
      if (err) return res.status(500).json({ msg: err.message });

      // 2. Generar JWT
      const token = generateToken(user._id, user.role);

      // 3. Enviar cookie httpOnly (Segura)
      // secure: true solo funciona en HTTPS (production)
      res.cookie('authToken', token, {
        httpOnly: true,
        sameSite: 'Lax', // Protege contra CSRF
        secure: process.env.NODE_ENV === 'production', 
        maxAge: 3600000 // 1 hora
      });

      res.json({ msg: 'Login exitoso', user: { id: user._id, email: user.email, role: user.role } });
    });
  })(req, res, next);
};