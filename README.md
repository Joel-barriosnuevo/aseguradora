# 🛡️ SeguroSim - Simulador Profesional de Seguros

Un sistema completo de simulación de seguros desarrollado con React + Vite (Frontend) y Node.js + Express + MongoDB (Backend). Incluye autenticación, gestión de aseguradoras, planes, calculadora de primas, chatbot IA y sistema de notificaciones.

## 🚀 Características Principales

### Frontend (React + Vite)

- **Dashboard interactivo** con estadísticas y gráficos
- **Sistema de autenticación** con roles (Administrador, Agente, Cliente)
- **Gestión de aseguradoras** - CRUD completo
- **Gestión de planes** - Crear, editar, eliminar planes
- **Calculadora de primas** - Cálculo avanzado de seguros vehiculares
- **Chatbot IA** - Asistente virtual con navegación inteligente
- **Sistema de notificaciones** - Toast y dropdown en tiempo real
- **Protección de rutas** - Acceso restringido por autenticación
- **Diseño responsive** - Funciona en móviles y desktop
- **Animaciones** - Transiciones suaves con Framer Motion

### Backend (Node.js + Express)

- **API RESTful** completa
- **Autenticación JWT** segura
- **Base de datos MongoDB Atlas**
- **Validación de datos** con express-validator
- **Encriptación de contraseñas** con bcryptjsLÑ
- **CORS habilitado** para frontend
- **Manejo de errores** robusto

## 📋 Requisitos Previos

- **Node.js** (v16 o superior)
- **npm** o **yarn**
- **MongoDB Atlas** (cuenta gratuita)
- **Git**

## 🛠️ Instalación y Configuración

### 1. Clonar el Repositorio

```bash
git clone <repository-url>
cd aseguradora
```

### 2. Configurar el Backend

```bash
# Navegar al directorio backend
cd backend

# Instalar dependencias
npm install

# Crear archivo .env
echo "PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb+srv://joelbarriosnuevo123:jReMM9CbUVauAuCt@joel.k4xejil.mongodb.net/segurosim?retryWrites=true&w=majority&appName=Joel
JWT_SECRET=segurosim_jwt_secret_key_2024_super_segura
OPENAI_API_KEY=tu_openai_api_key_aqui
CORS_ORIGIN=http://localhost:5173" > .env

# Poblar la base de datos con datos iniciales
node src/utils/seedData.js

# Iniciar el servidor backend
npm run dev
```

### 3. Configurar el Frontend

```bash
# Abrir nueva terminal y navegar al directorio raíz
cd ..

# Instalar dependencias del frontend
npm install

# Iniciar el servidor frontend
npm run dev
```

### 4. Verificar la Instalación

- **Backend**: http://localhost:5000
- **Frontend**: http://localhost:5173
- **API Status**: http://localhost:5000/api

## 🗄️ Base de Datos - MongoDB Atlas

### Configuración

- **Proveedor**: MongoDB Atlas (Cloud)
- **URL**: `mongodb+srv://joelbarriosnuevo123:jReMM9CbUVauAuCt@joel.k4xejil.mongodb.net/segurosim`
- **Database**: `segurosim`

### Colecciones (Tablas)

#### 1. **users** - Usuarios del Sistema

```javascript
{
  nombre: String,
  email: String (único),
  password: String (encriptada),
  rol: ['administrador', 'cliente', 'agente'],
  telefono: String,
  direccion: String,
  avatar: String,
  activo: Boolean,
  ultimoAcceso: Date
}
```

#### 2. **aseguradoras** - Compañías de Seguros

```javascript
{
  nombre: String,
  logo: String,
  telefono: String,
  email: String,
  website: String,
  direccion: String,
  rating: Number,
  clientes: Number,
  planes: Number,
  estado: ['activa', 'inactiva', 'pendiente'],
  especialidad: String,
  descripcion: String,
  redesSociales: Object,
  horarioAtencion: Object,
  creadoPor: ObjectId (ref: User)
}
```

#### 3. **plans** - Planes de Seguros

```javascript
{
  nombre: String,
  descripcion: String,
  categoria: ['vida', 'auto', 'hogar', 'salud', 'viaje', 'empresarial'],
  aseguradora: ObjectId (ref: Aseguradora),
  precio: Number,
  cobertura: {
    tipo: ['Básica', 'Estándar', 'Completa', 'Premium'],
    descripcion: String
  },
  imagen: String,
  estado: ['activo', 'inactivo'],
  ventas: Number,
  rating: Number,
  creadoPor: ObjectId (ref: User)
}
```

### Datos Iniciales

El sistema incluye datos de prueba:

- **3 usuarios**: Admin, Agente, Cliente
- **3 aseguradoras**: HUMANO, Banreservas, Universal
- **3 planes**: Planes de auto, hogar y vida

## 🎯 Cómo Usar la Aplicación

### 1. Acceso Inicial

- Abrir http://localhost:5173
- Verás el dashboard público con acceso restringido
- Solo podrás ver la página de bienvenida

### 2. Registro/Inicio de Sesión

- **Hacer clic** en el ícono de usuario en la esquina superior derecha
- **Elegir** "Registrarse" o "Iniciar sesión"

#### Credenciales de Prueba:

```
👤 Administrador:
   Email: admin@segurosim.com
   Password: admin123

👨‍💼 Agente:
   Email: agente@segurosim.com
   Password: agente123

👩 Cliente:
   Email: cliente@segurosim.com
   Password: cliente123
```

### 3. Funcionalidades Disponibles (Solo para Usuarios Autenticados)

#### 📊 Dashboard

- Estadísticas en tiempo real
- Actividad reciente
- Planes destacados
- Acciones rápidas

#### 🏢 Gestión de Aseguradoras

- **Ver lista** de aseguradoras
- **Crear nueva** aseguradora
- **Editar** información existente
- **Eliminar** aseguradoras

#### 🛡️ Gestión de Planes

- **Ver planes** disponibles
- **Crear nuevo** plan
- **Editar** planes existentes
- **Eliminar** planes

#### 🧮 Calculadora de Primas

- **Ingresar datos** del vehículo:
  - Año del vehículo
  - Valor asegurado
  - Tipo de vehículo
  - Marca y modelo
- **Calcular prima** automáticamente
- **Ver resultados** detallados

#### 🤖 Chatbot IA

- **Hacer preguntas** sobre seguros
- **Navegación inteligente** a secciones
- **Información detallada** sobre:
  - Tipos de cobertura
  - Factores de prima
  - Documentos necesarios
  - Servicios disponibles

#### 🔔 Sistema de Notificaciones

- **Notificaciones toast** en tiempo real
- **Dropdown de notificaciones** en el navbar
- **Marcar como leídas** o eliminar
- **Contador** de notificaciones no leídas

### 4. Navegación

- **Sidebar**: Menú lateral con todas las secciones
- **Navbar**: Barra superior con búsqueda, notificaciones y perfil
- **Breadcrumbs**: Navegación contextual

## 🔐 Roles y Permisos

### 👤 Administrador

- Acceso completo a todas las funciones
- Gestión de usuarios
- Estadísticas del sistema
- Configuración global

### 👨‍💼 Agente

- Gestión de aseguradoras y planes
- Creación de cotizaciones
- Atención al cliente
- Reportes de ventas

### 👩 Cliente

- Ver planes disponibles
- Usar calculadora de primas
- Chatear con el asistente IA
- Ver su historial

## 🚀 Comandos Útiles

### Backend

```bash
cd backend

# Desarrollo
npm run dev

# Producción
npm start

# Poblar base de datos
node src/utils/seedData.js

# Ver logs
npm run logs
```

### Frontend

```bash
# Desarrollo
npm run dev

# Construir para producción
npm run build

# Preview de producción
npm run preview
```

### Base de Datos

```bash
# Conectar a MongoDB Atlas
# URL: mongodb+srv://joelbarriosnuevo123:jReMM9CbUVauAuCt@joel.k4xejil.mongodb.net/segurosim

# Ver datos en MongoDB Compass
# Conectar con la URL de arriba
```

## 📱 Características Técnicas

### Frontend

- **React 18** con hooks modernos
- **Vite** para desarrollo rápido
- **Tailwind CSS** para estilos
- **Framer Motion** para animaciones
- **React Router** para navegación
- **Context API** para estado global
- **Lucide React** para iconos

### Backend

- **Node.js** con Express
- **MongoDB** con Mongoose
- **JWT** para autenticación
- **bcryptjs** para encriptación
- **express-validator** para validación
- **CORS** para comunicación frontend

### Seguridad

- Contraseñas encriptadas con bcrypt
- Tokens JWT seguros
- Validación de entrada
- Protección de rutas
- CORS configurado

## 🐛 Solución de Problemas

### Error de Conexión a la Base de Datos

```bash
# Verificar que MongoDB Atlas esté activo
# Verificar la URL de conexión en .env
# Verificar credenciales de MongoDB Atlas
```

### Error de Puerto en Uso

```bash
# Cambiar puerto en .env
PORT=5001

# O matar proceso que usa el puerto
npx kill-port 5000
```

### Error de Dependencias

```bash
# Limpiar cache de npm
npm cache clean --force

# Reinstalar dependencias
rm -rf node_modules package-lock.json
npm install
```

## 📞 Soporte

Para soporte técnico:

- **Email**: soporte@segurosim.com
- **Teléfono**: +1 (809) 565-9595
- **Chat**: Usar el chatbot integrado en la aplicación

## 📄 Licencia

Este proyecto está bajo la Licencia MIT.

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/NuevaFuncionalidad`)
3. Commit tus cambios (`git commit -m 'Agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/NuevaFuncionalidad`)
5. Abre un Pull Request

---

**🎉 ¡Disfruta usando SeguroSim!**
