const mongoose = require('mongoose');

const aseguradoraSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: [true, 'El nombre de la aseguradora es requerido'],
    trim: true,
    maxlength: [100, 'El nombre no puede tener más de 100 caracteres']
  },
  logo: {
    type: String,
    required: [true, 'El logo es requerido']
  },
  telefono: {
    type: String,
    required: [true, 'El teléfono es requerido'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'El email es requerido'],
    lowercase: true,
    trim: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Email inválido']
  },
  website: {
    type: String,
    trim: true
  },
  direccion: {
    type: String,
    required: [true, 'La dirección es requerida'],
    trim: true
  },
  rating: {
    type: Number,
    default: 0,
    min: [0, 'El rating no puede ser menor a 0'],
    max: [5, 'El rating no puede ser mayor a 5']
  },
  clientes: {
    type: Number,
    default: 0,
    min: [0, 'El número de clientes no puede ser negativo']
  },
  planes: {
    type: Number,
    default: 0,
    min: [0, 'El número de planes no puede ser negativo']
  },
  estado: {
    type: String,
    enum: ['activa', 'inactiva', 'pendiente'],
    default: 'activa'
  },
  especialidad: {
    type: String,
    required: [true, 'La especialidad es requerida'],
    trim: true
  },
  descripcion: {
    type: String,
    required: [true, 'La descripción es requerida'],
    trim: true,
    maxlength: [500, 'La descripción no puede tener más de 500 caracteres']
  },
  redesSociales: {
    facebook: String,
    twitter: String,
    instagram: String,
    linkedin: String
  },
  horarioAtencion: {
    lunesViernes: {
      type: String,
      default: '8:00 AM - 6:00 PM'
    },
    sabado: {
      type: String,
      default: '9:00 AM - 2:00 PM'
    },
    domingo: {
      type: String,
      default: 'Cerrado'
    }
  },
  ubicacion: {
    latitud: Number,
    longitud: Number
  },
  creadoPor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true
});

// Índices para mejorar el rendimiento de las consultas
aseguradoraSchema.index({ nombre: 1 });
aseguradoraSchema.index({ estado: 1 });
aseguradoraSchema.index({ especialidad: 1 });
aseguradoraSchema.index({ rating: -1 });

// Método para obtener datos públicos de la aseguradora
aseguradoraSchema.methods.toPublicJSON = function() {
  const aseguradoraObject = this.toObject();
  delete aseguradoraObject.creadoPor;
  return aseguradoraObject;
};

module.exports = mongoose.model('Aseguradora', aseguradoraSchema);
