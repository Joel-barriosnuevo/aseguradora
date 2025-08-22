const express = require('express');
const router = express.Router();

// Ruta temporal - será implementada en el siguiente paso
router.get('/', (req, res) => {
  res.json({ message: 'API de Aseguradoras - En desarrollo' });
});

module.exports = router;
