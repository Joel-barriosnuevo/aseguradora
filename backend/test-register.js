const mongoose = require('mongoose');
const User = require('./src/models/User');
require('dotenv').config();

const testRegister = async () => {
  try {
    console.log('🔍 Iniciando prueba de registro...');
    
    // Conectar a MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/segurosim');
    console.log('✅ Conectado a MongoDB');
    
    // Datos de prueba
    const userData = {
      nombre: 'Test User',
      email: 'test@test.com',
      password: '123456',
      rol: 'cliente'
    };
    
    console.log('📝 Datos de prueba:', userData);
    
    // Verificar si el usuario ya existe
    const existingUser = await User.findOne({ email: userData.email });
    if (existingUser) {
      console.log('⚠️ Usuario ya existe, eliminando...');
      await User.deleteOne({ email: userData.email });
    }
    
    // Crear nuevo usuario
    console.log('🔄 Creando usuario...');
    const user = new User(userData);
    await user.save();
    
    console.log('✅ Usuario creado exitosamente!');
    console.log('📋 Usuario:', user.toPublicJSON());
    
    // Probar login
    console.log('🔐 Probando login...');
    const isPasswordValid = await user.comparePassword('123456');
    console.log('🔑 Contraseña válida:', isPasswordValid);
    
  } catch (error) {
    console.error('❌ Error:', error);
    console.error('📋 Stack:', error.stack);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Desconectado de MongoDB');
  }
};

testRegister();
