const { validationResult } = require('express-validator');
const Aseguradora = require('../models/Aseguradora');

// @desc    Obtener todas las aseguradoras
// @route   GET /api/aseguradoras
// @access  Public
const getAllAseguradoras = async (req, res) => {
  try {
    const { page = 1, limit = 10, search, estado, especialidad } = req.query;
    
    // Construir filtros
    const filters = {};
    if (search) {
      filters.$or = [
        { nombre: { $regex: search, $options: 'i' } },
        { descripcion: { $regex: search, $options: 'i' } }
      ];
    }
    if (estado) filters.estado = estado;
    if (especialidad) filters.especialidad = especialidad;

    const aseguradoras = await Aseguradora.find(filters)
      .populate('creadoPor', 'nombre email')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Aseguradora.countDocuments(filters);

    res.json({
      aseguradoras,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });

  } catch (error) {
    console.error('Error obteniendo aseguradoras:', error);
    res.status(500).json({
      message: 'Error interno del servidor'
    });
  }
};

// @desc    Obtener una aseguradora por ID
// @route   GET /api/aseguradoras/:id
// @access  Public
const getAseguradoraById = async (req, res) => {
  try {
    const aseguradora = await Aseguradora.findById(req.params.id)
      .populate('creadoPor', 'nombre email');

    if (!aseguradora) {
      return res.status(404).json({
        message: 'Aseguradora no encontrada'
      });
    }

    res.json(aseguradora);

  } catch (error) {
    console.error('Error obteniendo aseguradora:', error);
    res.status(500).json({
      message: 'Error interno del servidor'
    });
  }
};

// @desc    Crear nueva aseguradora
// @route   POST /api/aseguradoras
// @access  Private (Admin/Agente)
const createAseguradora = async (req, res) => {
  try {
    console.log('🔍 Creando aseguradora...');
    console.log('👤 Usuario:', req.user.email, 'Rol:', req.user.rol);
    console.log('📝 Datos:', req.body);

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      console.log('❌ Errores de validación:', errors.array());
      return res.status(400).json({
        message: 'Datos de entrada inválidos',
        errors: errors.array()
      });
    }

    const aseguradoraData = {
      ...req.body,
      creadoPor: req.user._id
    };

    console.log('💾 Guardando aseguradora...');
    const aseguradora = new Aseguradora(aseguradoraData);
    await aseguradora.save();

    await aseguradora.populate('creadoPor', 'nombre email');

    console.log('✅ Aseguradora creada exitosamente');
    res.status(201).json({
      message: 'Aseguradora creada exitosamente',
      aseguradora
    });

  } catch (error) {
    console.error('❌ Error creando aseguradora:', error);
    if (error.code === 11000) {
      return res.status(400).json({
        message: 'Ya existe una aseguradora con ese nombre'
      });
    }
    res.status(500).json({
      message: 'Error interno del servidor'
    });
  }
};

// @desc    Actualizar aseguradora
// @route   PUT /api/aseguradoras/:id
// @access  Private (Admin/Agente)
const updateAseguradora = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        message: 'Datos de entrada inválidos',
        errors: errors.array()
      });
    }

    const aseguradora = await Aseguradora.findById(req.params.id);

    if (!aseguradora) {
      return res.status(404).json({
        message: 'Aseguradora no encontrada'
      });
    }

    // Verificar permisos (solo administrador o el creador puede editar)
    if (req.user.rol !== 'administrador' && aseguradora.creadoPor.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: 'No tienes permisos para editar esta aseguradora'
      });
    }

    Object.assign(aseguradora, req.body);
    await aseguradora.save();

    await aseguradora.populate('creadoPor', 'nombre email');

    res.json({
      message: 'Aseguradora actualizada exitosamente',
      aseguradora
    });

  } catch (error) {
    console.error('Error actualizando aseguradora:', error);
    if (error.code === 11000) {
      return res.status(400).json({
        message: 'Ya existe una aseguradora con ese nombre'
      });
    }
    res.status(500).json({
      message: 'Error interno del servidor'
    });
  }
};

// @desc    Eliminar aseguradora
// @route   DELETE /api/aseguradoras/:id
// @access  Private (Admin)
const deleteAseguradora = async (req, res) => {
  try {
    const aseguradora = await Aseguradora.findById(req.params.id);

    if (!aseguradora) {
      return res.status(404).json({
        message: 'Aseguradora no encontrada'
      });
    }

    await Aseguradora.findByIdAndDelete(req.params.id);

    res.json({
      message: 'Aseguradora eliminada exitosamente'
    });

  } catch (error) {
    console.error('Error eliminando aseguradora:', error);
    res.status(500).json({
      message: 'Error interno del servidor'
    });
  }
};

// @desc    Obtener estadísticas de aseguradoras
// @route   GET /api/aseguradoras/stats/overview
// @access  Private
const getAseguradorasStats = async (req, res) => {
  try {
    const total = await Aseguradora.countDocuments();
    const activas = await Aseguradora.countDocuments({ estado: 'activa' });
    const inactivas = await Aseguradora.countDocuments({ estado: 'inactiva' });
    const pendientes = await Aseguradora.countDocuments({ estado: 'pendiente' });

    // Top 5 aseguradoras por rating
    const topRated = await Aseguradora.find()
      .sort({ rating: -1 })
      .limit(5)
      .select('nombre rating clientes');

    // Top 5 aseguradoras por clientes
    const topClientes = await Aseguradora.find()
      .sort({ clientes: -1 })
      .limit(5)
      .select('nombre clientes rating');

    res.json({
      total,
      activas,
      inactivas,
      pendientes,
      topRated,
      topClientes
    });

  } catch (error) {
    console.error('Error obteniendo estadísticas:', error);
    res.status(500).json({
      message: 'Error interno del servidor'
    });
  }
};

module.exports = {
  getAllAseguradoras,
  getAseguradoraById,
  createAseguradora,
  updateAseguradora,
  deleteAseguradora,
  getAseguradorasStats
};
