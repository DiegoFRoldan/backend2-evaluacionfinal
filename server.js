const express = require('express');
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const passport = require('passport');
require('dotenv').config();

// Inicialización
const app = express();

// Conexión a BD
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB Conectado'))
  .catch(err => console.log(err));

// Middlewares globales
app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));

// Configuración de Sesiones
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({
    mongoUrl: process.env.MONGO_URI,
    ttl: 60 * 60 * 24 // 1 día
  }),
  cookie: {
    maxAge: 1000 * 60 * 60 * 24,
    httpOnly: true,
    sameSite: 'lax'
  }
}));

// Passport Config
require('./src/config/passport');
app.use(passport.initialize());
app.use(passport.session());

// Rutas
app.use('/api/v1/auth', require('./src/routes/authRoutes'));
app.use('/api/v1', require('./src/routes/userRoutes'));

// Ruta raíz
app.get('/', (req, res) => res.send('API Autenticación Híbrida corriendo...'));

// Servidor
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Servidor en puerto ${PORT}`));