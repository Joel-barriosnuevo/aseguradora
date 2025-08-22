const mongoose = require('mongoose');

// Configuración de MongoDB Atlas
const MONGODB_URI = 'mongodb+srv://joelbarriosnuevo123:jReMM9CbUVauAuCt@joel.k4xejil.mongodb.net/segurosim?retryWrites=true&w=majority&appName=Joel';

const testConnection = async () => {
  try {
    console.log('🔍 Probando conexión a MongoDB Atlas...');
    
    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    
    console.log('✅ Conexión exitosa a MongoDB Atlas!');
    console.log('📊 Base de datos:', mongoose.connection.name);
    console.log('🌐 Host:', mongoose.connection.host);
    console.log('🔌 Puerto:', mongoose.connection.port);
    
    // Probar operación básica
    const collections = await mongoose.connection.db.listCollections().toArray();
    console.log('📚 Colecciones existentes:', collections.map(c => c.name));
    
  } catch (error) {
    console.error('❌ Error de conexión:', error.message);
    
    if (error.message.includes('authentication failed')) {
      console.log('🔑 Error de autenticación. Verifica usuario y contraseña.');
    } else if (error.message.includes('ENOTFOUND')) {
      console.log('🌐 Error de red. Verifica la URL de conexión.');
    } else if (error.message.includes('ECONNREFUSED')) {
      console.log('🚫 Conexión rechazada. Verifica si el cluster está activo.');
    }
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Desconectado de MongoDB Atlas');
  }
};

testConnection();
