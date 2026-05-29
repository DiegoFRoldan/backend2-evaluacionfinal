const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  username: { type: String, required: true },
  email: { type: String, unique: true, required: true },
  password: { type: String, required: false }, // Puede ser nulo si es OAuth
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  provider: { type: String, default: 'local' }, // 'local' o 'github'
  picture: { type: String } // Para OAuth
});

// Método para hash de contraseña (usado en Registro)
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', userSchema);