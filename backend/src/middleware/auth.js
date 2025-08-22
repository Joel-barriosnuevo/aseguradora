require('dotenv').config();
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const auth = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ 
        message: 'Acceso denegado. Token no proporcionado.' 
      });
    }

    const JWT_SECRET = process.env.JWT_SECRET || 'segurosim_jwt_secret_key_2024_super_segura';
    const decoded = jwt.verify(token, JWT_SECRET);
    const user = await User.findById(decoded.userId).select('-password');
    
    if (!user) {
      return res.status(401).json({ 
        message: 'Token inválido. Usuario no encontrado.' 
      });
    }

    if (!user.activo) {
      return res.status(401).json({ 
        message: 'Usuario inactivo. Contacte al administrador.' 
      });
    }

    req.user = user;
    next();
  } catch (error) {
    console.error('Error en autenticación:', error);
    res.status(401).json({ 
      message: 'Token inválido o expirado.' 
    });
  }
};

const adminAuth = async (req, res, next) => {
  try {
    await auth(req, res, () => {
      if (req.user.rol !== 'administrador') {
        return res.status(403).json({ 
          message: 'Acceso denegado. Se requieren permisos de administrador.' 
        });
      }
      next();
    });
  } catch (error) {
    res.status(500).json({ 
      message: 'Error en verificación de permisos.' 
    });
  }
};

const agentAuth = async (req, res, next) => {
  try {
    await auth(req, res, () => {
      if (!['administrador', 'agente'].includes(req.user.rol)) {
        return res.status(403).json({ 
          message: 'Acceso denegado. Se requieren permisos de agente o administrador.' 
        });
      }
      next();
    });
  } catch (error) {
    res.status(500).json({ 
      message: 'Error en verificación de permisos.' 
    });
  }
};

module.exports = { auth, adminAuth, agentAuth };
