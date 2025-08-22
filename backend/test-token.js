const jwt = require('jsonwebtoken');
const User = require('./src/models/User');
require('dotenv').config();

// Configuración de MongoDB Atlas
const MONGODB_URI = 'mongodb+srv://joelbarriosnuevo123:jReMM9CbUVauAuCt@joel.k4xejil.mongodb.net/segurosim?retryWrites=true&w=majority&appName=Joel';

const testToken = async () => {
  try {
    console.log('🔍 Probando generación y validación de tokens...');
    
    // Conectar a MongoDB
    const mongoose = require('mongoose');
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Conectado a MongoDB Atlas');
    
    // Buscar un usuario administrador
    const adminUser = await User.findOne({ email: 'admin@segurosim.com' });
    if (!adminUser) {
      console.log('❌ No se encontró el usuario administrador');
      return;
    }
    
    console.log('👤 Usuario encontrado:', adminUser.email);
    console.log('🔑 Rol:', adminUser.rol);
    
         // Generar token
     const JWT_SECRET = process.env.JWT_SECRET || 'segurosim_jwt_secret_key_2024_super_segura';
     const token = jwt.sign({ userId: adminUser._id }, JWT_SECRET, {
       expiresIn: '7d'
     });
    
    console.log('🎫 Token generado:', token.substring(0, 50) + '...');
    
    // Verificar token
    const decoded = jwt.verify(token, JWT_SECRET);
    console.log('🔍 Token decodificado:', decoded);
    
    // Buscar usuario por ID del token
    const userFromToken = await User.findById(decoded.userId).select('-password');
    console.log('👤 Usuario del token:', userFromToken.email);
    console.log('🔑 Rol del token:', userFromToken.rol);
    
    // Probar middleware de autenticación
    const { auth, adminAuth, agentAuth } = require('./src/middleware/auth');
    
    // Simular request
    const mockReq = {
      header: (name) => {
        if (name === 'Authorization') {
          return `Bearer ${token}`;
        }
        return null;
      }
    };
    
    const mockRes = {
      status: (code) => ({
        json: (data) => {
          console.log(`📤 Response ${code}:`, data);
          return mockRes;
        }
      })
    };
    
         const mockNext = () => {
       console.log('✅ Middleware passed');
       if (mockReq.user) {
         console.log('👤 User in request:', mockReq.user.email);
         console.log('🔑 User role:', mockReq.user.rol);
       }
     };
    
    // Probar auth middleware
    console.log('\n🔐 Probando auth middleware...');
    await auth(mockReq, mockRes, mockNext);
    
    // Probar adminAuth middleware
    console.log('\n👑 Probando adminAuth middleware...');
    await adminAuth(mockReq, mockRes, mockNext);
    
    // Probar agentAuth middleware
    console.log('\n👨‍💼 Probando agentAuth middleware...');
    await agentAuth(mockReq, mockRes, mockNext);
    
  } catch (error) {
    console.error('❌ Error:', error);
     } finally {
     const mongoose = require('mongoose');
     await mongoose.disconnect();
     console.log('🔌 Desconectado de MongoDB Atlas');
   }
};

testToken();
