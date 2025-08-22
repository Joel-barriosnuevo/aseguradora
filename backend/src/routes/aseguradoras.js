const express = require('express');
const { body } = require('express-validator');
const { auth, adminAuth, agentAuth } = require('../middleware/auth');
const {
  getAllAseguradoras,
  getAseguradoraById,
  createAseguradora,
  updateAseguradora,
  deleteAseguradora,
  getAseguradorasStats
} = require('../controllers/aseguradorasController');

const router = express.Router();

// Validaciones
const aseguradoraValidation = [
  body('nombre')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('El nombre debe tener entre 2 y 100 caracteres'),
  body('logo')
    .isURL()
    .withMessage('El logo debe ser una URL válida'),
  body('telefono')
    .trim()
    .isLength({ min: 10 })
    .withMessage('El teléfono debe tener al menos 10 dígitos'),
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Email inválido'),
  body('direccion')
    .trim()
    .isLength({ min: 5, max: 200 })
    .withMessage('La dirección debe tener entre 5 y 200 caracteres'),
  body('especialidad')
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('La especialidad debe tener entre 2 y 50 caracteres'),
  body('descripcion')
    .trim()
    .isLength({ min: 10, max: 500 })
    .withMessage('La descripción debe tener entre 10 y 500 caracteres'),
  body('rating')
    .optional()
    .isFloat({ min: 0, max: 5 })
    .withMessage('El rating debe estar entre 0 y 5'),
  body('clientes')
    .optional()
    .isInt({ min: 0 })
    .withMessage('El número de clientes debe ser un número entero positivo'),
  body('planes')
    .optional()
    .isInt({ min: 0 })
    .withMessage('El número de planes debe ser un número entero positivo'),
  body('estado')
    .optional()
    .isIn(['activa', 'inactiva', 'pendiente'])
    .withMessage('El estado debe ser activa, inactiva o pendiente')
];

// Rutas públicas
router.get('/', getAllAseguradoras);
router.get('/stats/overview', auth, getAseguradorasStats);
router.get('/:id', getAseguradoraById);

// Rutas protegidas
router.post('/', auth, agentAuth, aseguradoraValidation, createAseguradora);
router.put('/:id', auth, agentAuth, aseguradoraValidation, updateAseguradora);
router.delete('/:id', auth, adminAuth, deleteAseguradora);

module.exports = router;
