const express = require('express');
const { body } = require('express-validator');
const {
  calcularPrima,
  getTiposVehiculo,
  getMarcas
} = require('../controllers/calculadoraController');

const router = express.Router();

// Validación para el cálculo de prima
const calculoValidation = [
  body('tipoVehiculo')
    .isIn(['Sedán', 'SUV', 'Pickup', 'Deportivo', 'Lujo', 'Comercial'])
    .withMessage('Tipo de vehículo inválido'),
  body('marca')
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('La marca debe tener entre 2 y 50 caracteres'),
  body('modelo')
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('El modelo debe tener entre 2 y 50 caracteres'),
  body('año')
    .isInt({ min: 1990, max: new Date().getFullYear() + 1 })
    .withMessage('El año debe estar entre 1990 y el año actual'),
  body('valorAsegurado')
    .isFloat({ min: 100000, max: 100000000 })
    .withMessage('El valor asegurado debe estar entre RD$ 100,000 y RD$ 100,000,000'),
  body('tipoCobertura')
    .isIn(['Básica', 'Estándar', 'Completa', 'Premium'])
    .withMessage('Tipo de cobertura inválido'),
  body('edadConductor')
    .isIn(['18-25', '26-35', '36-50', '51-65', '65+'])
    .withMessage('Rango de edad inválido'),
  body('historialConductor')
    .isIn(['Excelente', 'Bueno', 'Regular', 'Malo'])
    .withMessage('Historial del conductor inválido'),
  body('usoVehiculo')
    .isIn(['Personal', 'Comercial', 'Transporte'])
    .withMessage('Uso del vehículo inválido')
];

// Rutas públicas
router.get('/tipos-vehiculo', getTiposVehiculo);
router.get('/marcas', getMarcas);
router.post('/premium', calculoValidation, calcularPrima);

module.exports = router;
