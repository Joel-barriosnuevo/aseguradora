const mongoose = require('mongoose');

const planSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: [true, 'El nombre del plan es requerido'],
    trim: true,
    maxlength: [100, 'El nombre no puede tener más de 100 caracteres']
  },
  descripcion: {
    type: String,
    required: [true, 'La descripción es requerida'],
    trim: true,
    maxlength: [500, 'La descripción no puede tener más de 500 caracteres']
  },
  categoria: {
    type: String,
    required: [true, 'La categoría del plan es requerida'],
    enum: ['vida', 'auto', 'hogar', 'salud', 'viaje', 'empresarial'],
    default: 'auto'
  },
  aseguradora: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Aseguradora',
    required: [true, 'La aseguradora es requerida']
  },
  precio: {
    type: Number,
    required: [true, 'El precio es requerido'],
    min: [0, 'El precio no puede ser negativo']
  },
  cobertura: {
    tipo: {
      type: String,
      required: [true, 'El tipo de cobertura es requerido'],
      enum: ['Básica', 'Estándar', 'Completa', 'Premium']
    },
    descripcion: {
      type: String,
      trim: true
    }
  },
  imagen: {
    type: String,
    default: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=300&h=200&fit=crop&crop=center'
  },
  estado: {
    type: String,
    enum: ['activo', 'inactivo'],
    default: 'activo'
  },
  ventas: {
    type: Number,
    default: 0,
    min: [0, 'Las ventas no pueden ser negativas']
  },
  rating: {
    type: Number,
    default: 0,
    min: [0, 'El rating no puede ser menor a 0'],
    max: [5, 'El rating no puede ser mayor a 5']
  },
  creadoPor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: false
  }
}, {
  timestamps: true
});

// Índices para mejorar el rendimiento
planSchema.index({ nombre: 1 });
planSchema.index({ categoria: 1 });
planSchema.index({ aseguradora: 1 });
planSchema.index({ estado: 1 });

module.exports = mongoose.model('Plan', planSchema);
