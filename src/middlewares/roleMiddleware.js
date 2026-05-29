module.exports = {
  verifyAdmin: (req, res, next) => {
    if (req.user && req.user.role === 'admin') {
      next();
    } else {
      return res.status(403).json({ msg: 'Acceso denegado. Solo para administradores.' });
    }
  }
};