const fs = require('fs');
const path = require('path');

console.log('🔧 Configuración de SeguroSim Backend');
console.log('=====================================\n');

// Verificar si existe .env
const envPath = path.join(__dirname, '.env');
if (fs.existsSync(envPath)) {
  console.log('✅ Archivo .env ya existe');
} else {
  console.log('📝 Creando archivo .env...');
  
  const envContent = `# Configuración del servidor
PORT=5000
NODE_ENV=development

# MongoDB Atlas (reemplaza con tu propia URL)
# Obtén una URL gratuita en: https://www.mongodb.com/atlas
MONGODB_URI=mongodb+srv://usuario:password@cluster0.mongodb.net/segurosim?retryWrites=true&w=majority

# JWT Secret (genera uno seguro)
JWT_SECRET=tu_jwt_secret_super_seguro_aqui

# Configuración de CORS
CORS_ORIGIN=http://localhost:5173
`;

  fs.writeFileSync(envPath, envContent);
  console.log('✅ Archivo .env creado');
}

console.log('\n📋 Pasos para configurar MongoDB:');
console.log('1. Ve a https://www.mongodb.com/atlas');
console.log('2. Crea una cuenta gratuita');
console.log('3. Crea un nuevo cluster');
console.log('4. Obtén la URL de conexión');
console.log('5. Reemplaza MONGODB_URI en el archivo .env');
console.log('\n🚀 O ejecuta: npm run dev para continuar sin MongoDB');
