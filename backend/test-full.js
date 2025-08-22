const mongoose = require('mongoose');
const User = require('./src/models/User');
const bcrypt = require('bcryptjs');

// Configuración de MongoDB Atlas
const MONGODB_URI = 'mongodb+srv://joelbarriosnuevo123:jReMM9CbUVauAuCt@joel.k4xejil.mongodb.net/segurosim?retryWrites=true&w=majority&appName=Joel';

const testFull = async () => {
  try {
    console.log('🔍 Iniciando prueba completa...');
    
    // Conectar a MongoDB
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Conectado a MongoDB Atlas');
    
    // Limpiar usuarios existentes
    await User.deleteMany({});
    console.log('🧹 Base de datos limpiada');
    
    // Crear usuarios de prueba
    const users = [
      {
        nombre: 'Administrador',
        email: 'admin@segurosim.com',
        password: 'admin123',
        rol: 'administrador',
        telefono: '809-555-0001',
        direccion: 'Santo Domingo, RD'
      },
      {
        nombre: 'Agente Seguros',
        email: 'agente@segurosim.com',
        password: 'agente123',
        rol: 'agente',
        telefono: '809-555-0002',
        direccion: 'Santiago, RD'
      },
      {
        nombre: 'Cliente Demo',
        email: 'cliente@segurosim.com',
        password: 'cliente123',
        rol: 'cliente',
        telefono: '809-555-0003',
        direccion: 'La Romana, RD'
      }
    ];
    
    console.log('👥 Creando usuarios de prueba...');
    for (const userData of users) {
      const user = new User(userData);
      await user.save();
      console.log(`✅ Usuario creado: ${userData.email}`);
    }
    
    // Probar login
    console.log('🔐 Probando login...');
    const testUser = await User.findOne({ email: 'admin@segurosim.com' });
    const isPasswordValid = await testUser.comparePassword('admin123');
    console.log('🔑 Contraseña válida:', isPasswordValid);
    
    // Listar usuarios
    const allUsers = await User.find({}).select('-password');
    console.log('📋 Usuarios en la base de datos:', allUsers.length);
    
    console.log('🎉 Prueba completada exitosamente!');
    console.log('\n📋 Credenciales de prueba:');
    console.log('👤 Admin: admin@segurosim.com / admin123');
    console.log('👨‍💼 Agente: agente@segurosim.com / agente123');
    console.log('👩 Cliente: cliente@segurosim.com / cliente123');
    
  } catch (error) {
    console.error('❌ Error:', error);
    console.error('📋 Stack:', error.stack);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Desconectado de MongoDB Atlas');
  }
};

testFull();
