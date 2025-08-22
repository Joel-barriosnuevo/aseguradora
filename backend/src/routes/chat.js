const express = require('express');
const { body } = require('express-validator');
const { auth } = require('../middleware/auth');
const {
  sendMessage,
  getChatHistory,
  clearChatHistory
} = require('../controllers/chatController');

const router = express.Router();

// Validación para mensajes del chat
const messageValidation = [
  body('message')
    .trim()
    .isLength({ min: 1, max: 500 })
    .withMessage('El mensaje debe tener entre 1 y 500 caracteres'),
  body('userId')
    .optional()
    .isMongoId()
    .withMessage('ID de usuario inválido')
];

// Rutas públicas
router.post('/message', messageValidation, sendMessage);

// Rutas protegidas (requieren autenticación)
router.get('/history/:userId', auth, getChatHistory);
router.delete('/history/:userId', auth, clearChatHistory);

module.exports = router;
