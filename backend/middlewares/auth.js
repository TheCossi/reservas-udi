// middlewares/auth.js
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
  let token;

  // 1. Validar el header Authorization
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer ')
  ) {
    token = req.headers.authorization.split(' ')[1];
  }

  // 2. Si no hay token → error inmediato
  if (!token) {
    return res.status(401).json({ message: 'No autorizado, no hay token' });
  }

  try {
    // 3. Verificar token
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');

    // 4. Busca usuario y adjunta a req.user
    req.user = await User.findById(decoded.id).select('-password');

    if (!req.user) {
      return res.status(401).json({ message: 'Usuario no encontrado' });
    }

    // 5. Continua
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Token inválido' });
  }
};

module.exports = { protect };
