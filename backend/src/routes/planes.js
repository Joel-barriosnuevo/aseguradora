const express = require('express');
const { body } = require('express-validator');
const { auth, adminAuth, agentAuth } = require('../middleware/auth');
const {
  getAllPlanes,
  getPlanById,
  createPlan,
  updatePlan,
  deletePlan,
  getPlanesByCategoria,
  getPlanesByAseguradora,
  getPlanesStats
} = require('../controllers/planesController');

const router = express.Router();

// Validación para crear/actualizar planes
const planValidation = [
  body('nombre').trim().isLength({ min: 3, max: 100 }).withMessage('El nombre debe tener entre 3 y 100 caracteres'),
  body('descripcion').trim().isLength({ min: 10, max: 500 }).withMessage('La descripción debe tener entre 10 y 500 caracteres'),
  body('categoria').isIn(['auto', 'hogar', 'vida', 'salud', 'viaje', 'empresarial']).withMessage('Categoría inválida'),
  body('precio').isFloat({ min: 0 }).withMessage('El precio debe ser un número positivo'),
  body('aseguradora').isMongoId().withMessage('ID de aseguradora inválido'),
  body('cobertura.tipo').isIn(['Básica', 'Estándar', 'Completa', 'Premium']).withMessage('Tipo de cobertura inválido'),
  body('estado').optional().isIn(['activo', 'inactivo']).withMessage('Estado inválido')
];

// Rutas públicas
router.get('/', getAllPlanes);
router.get('/categoria/:categoria', getPlanesByCategoria);
router.get('/aseguradora/:aseguradoraId', getPlanesByAseguradora);
router.get('/stats/overview', auth, getPlanesStats);
router.get('/:id', getPlanById);

// Rutas protegidas
router.post('/', auth, agentAuth, planValidation, createPlan);
router.put('/:id', auth, agentAuth, planValidation, updatePlan);
router.delete('/:id', auth, adminAuth, deletePlan);

module.exports = router;
