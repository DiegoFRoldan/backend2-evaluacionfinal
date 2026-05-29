const User = require('../models/User');
const bcrypt = require('bcryptjs');
const passport = require('passport');
const generateToken = require('../utils/generateToken');

// ==========================================
// REGISTRO
// ==========================================
exports.register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // 1. Validar duplicados
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ msg: 'El usuario ya existe' });

    // 2. Hash con bcrypt
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 3. Guardar
    const newUser = new User({ username, email, password: hashedPassword, provider: 'local' });
    await newUser.save();

    res.status(201).json({ msg: 'Usuario registrado exitosamente' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ==========================================
// LOGIN
// ==========================================
exports.login = (req, res, next) => {
  passport.authenticate('local', { session: true }, (err, user, info) => {
    if (err) return res.status(500).json({ msg: err.message });
    if (!user) return res.status(401).json({ msg: info ? info.msg : 'Credenciales incorrectas' });

    // Iniciar sesión
    req.logIn(user, async (err) => {
      if (err) return res.status(500).json({ msg: err.message });

      // Generar JWT
      const token = generateToken(user._id, user.role);

      // Enviar cookie segura
      res.cookie('authToken', token, {
        httpOnly: true,
        sameSite: 'Lax',
        secure: process.env.NODE_ENV === 'production',
        maxAge: 3600000 // 1 hora
      });

      res.json({ 
        msg: 'Login exitoso', 
        user: { id: user._id, email: user.email, role: user.role } 
      });
    });
  })(req, res, next);
};

// ==========================================
// LOGOUT
// ==========================================
exports.logout = (req, res) => {
  if (req.session) {
    req.session.destroy((err) => {
      if (err) return res.status(500).json({ msg: 'Error al destruir sesión' });
    });
  }
  res.clearCookie('authToken');
  res.json({ msg: 'Logout exitoso' });
};

// ==========================================
// GITHUB LOGIN (Callback)
// ==========================================
exports.githubLogin = (req, res) => {
  // Generar JWT para usuario de GitHub
  const token = generateToken(req.user._id, req.user.role);

  res.cookie('authToken', token, {
    httpOnly: true,
    sameSite: 'Lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge: 3600000
  });

  // Redirigir al frontend (cambia la URL si tu frontend está en otro puerto)
  res.redirect('http://localhost:3000/profile');
};