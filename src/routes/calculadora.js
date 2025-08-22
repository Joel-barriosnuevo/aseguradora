const express = require('express');
const router = express.Router();

// Ruta temporal - será implementada en el siguiente paso
router.get('/', (req, res) => {
  res.json({ message: 'API de Calculadora - En desarrollo' });
});

module.exports = router;
