const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./src/config/database');

// Cargar variables de entorno
dotenv.config();

const app = express();
const isDev = process.env.NODE_ENV !== 'production';

// Configurar CORS limitado al origen permitido
const corsOptions = {
  origin: process.env.CORS_ORIGIN,
  credentials: true
};

// Middleware
app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Conectar a la base de datos
connectDB().then(() => {
  // Ejecutar seed de datos solo en desarrollo
  if (isDev) {
    const seedData = require('./src/utils/seedData');
    seedData();
  }
});

// Rutas básicas
app.get('/', (req, res) => {
  res.json({ 
    message: 'API de SeguroSim funcionando correctamente',
    version: '1.0.0',
    status: 'online'
  });
});

// Rutas de la API
app.use('/api/auth', require('./src/routes/auth'));
app.use('/api/aseguradoras', require('./src/routes/aseguradoras'));
app.use('/api/planes', require('./src/routes/planes'));
app.use('/api/resenas', require('./src/routes/resenas'));
app.use('/api/chat', require('./src/routes/chat'));
app.use('/api/calculadora', require('./src/routes/calculadora'));

// Middleware de manejo de errores
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    message: 'Error interno del servidor',
    error: process.env.NODE_ENV === 'development' ? err.message : {}
  });
});

// Manejo de rutas no encontradas
app.use((req, res) => {
  res.status(404).json({ message: 'Ruta no encontrada' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(` Servidor corriendo en puerto ${PORT}`);
  console.log(` API disponible en: http://localhost:${PORT}`);
  console.log(` Frontend: http://localhost:5173`);
});
