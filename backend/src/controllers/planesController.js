const { validationResult } = require('express-validator');
const Plan = require('../models/Plan');

// @desc    Obtener todos los planes
// @route   GET /api/planes
// @access  Public
const getAllPlanes = async (req, res) => {
  try {
    const { page = 1, limit = 10, search, categoria, aseguradora } = req.query;
    
    // Construir filtros
    const filters = {};
    if (search) {
      filters.$or = [
        { nombre: { $regex: search, $options: 'i' } },
        { descripcion: { $regex: search, $options: 'i' } }
      ];
    }
    if (categoria) filters.categoria = categoria;
    if (aseguradora) filters.aseguradora = aseguradora;

    const planes = await Plan.find(filters)
      .populate('aseguradora', 'nombre logo')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Plan.countDocuments(filters);

    res.json({
      planes,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });

  } catch (error) {
    console.error('Error obteniendo planes:', error);
    res.status(500).json({
      message: 'Error interno del servidor'
    });
  }
};

// @desc    Obtener un plan por ID
// @route   GET /api/planes/:id
// @access  Public
const getPlanById = async (req, res) => {
  try {
    const plan = await Plan.findById(req.params.id)
      .populate('aseguradora', 'nombre logo descripcion');

    if (!plan) {
      return res.status(404).json({
        message: 'Plan no encontrado'
      });
    }

    res.json(plan);

  } catch (error) {
    console.error('Error obteniendo plan:', error);
    res.status(500).json({
      message: 'Error interno del servidor'
    });
  }
};

// @desc    Crear nuevo plan
// @route   POST /api/planes
// @access  Private (Admin/Agente)
const createPlan = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        message: 'Datos de entrada inválidos',
        errors: errors.array()
      });
    }

    const planData = {
      ...req.body,
      creadoPor: req.user._id
    };

    const plan = new Plan(planData);
    await plan.save();

    await plan.populate('aseguradora', 'nombre logo');

    res.status(201).json({
      message: 'Plan creado exitosamente',
      plan
    });

  } catch (error) {
    console.error('Error creando plan:', error);
    if (error.code === 11000) {
      return res.status(400).json({
        message: 'Ya existe un plan con ese nombre'
      });
    }
    res.status(500).json({
      message: 'Error interno del servidor'
    });
  }
};

// @desc    Actualizar plan
// @route   PUT /api/planes/:id
// @access  Private (Admin/Agente)
const updatePlan = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        message: 'Datos de entrada inválidos',
        errors: errors.array()
      });
    }

    const plan = await Plan.findById(req.params.id);

    if (!plan) {
      return res.status(404).json({
        message: 'Plan no encontrado'
      });
    }

    // Verificar permisos (solo administrador o el creador puede editar)
    if (req.user.rol !== 'administrador' && plan.creadoPor.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: 'No tienes permisos para editar este plan'
      });
    }

    Object.assign(plan, req.body);
    await plan.save();

    await plan.populate('aseguradora', 'nombre logo');

    res.json({
      message: 'Plan actualizado exitosamente',
      plan
    });

  } catch (error) {
    console.error('Error actualizando plan:', error);
    if (error.code === 11000) {
      return res.status(400).json({
        message: 'Ya existe un plan con ese nombre'
      });
    }
    res.status(500).json({
      message: 'Error interno del servidor'
    });
  }
};

// @desc    Eliminar plan
// @route   DELETE /api/planes/:id
// @access  Private (Admin)
const deletePlan = async (req, res) => {
  try {
    const plan = await Plan.findById(req.params.id);

    if (!plan) {
      return res.status(404).json({
        message: 'Plan no encontrado'
      });
    }

    await Plan.findByIdAndDelete(req.params.id);

    res.json({
      message: 'Plan eliminado exitosamente'
    });

  } catch (error) {
    console.error('Error eliminando plan:', error);
    res.status(500).json({
      message: 'Error interno del servidor'
    });
  }
};

// @desc    Obtener planes por categoría
// @route   GET /api/planes/categoria/:categoria
// @access  Public
const getPlanesByCategoria = async (req, res) => {
  try {
    const { categoria } = req.params;
    const { limit = 10 } = req.query;

    const planes = await Plan.find({ categoria })
      .populate('aseguradora', 'nombre logo')
      .limit(limit * 1)
      .sort({ precio: 1 });

    res.json(planes);

  } catch (error) {
    console.error('Error obteniendo planes por categoría:', error);
    res.status(500).json({
      message: 'Error interno del servidor'
    });
  }
};

// @desc    Obtener planes por aseguradora
// @route   GET /api/planes/aseguradora/:aseguradoraId
// @access  Public
const getPlanesByAseguradora = async (req, res) => {
  try {
    const { aseguradoraId } = req.params;
    const { limit = 10 } = req.query;

    const planes = await Plan.find({ aseguradora: aseguradoraId })
      .populate('aseguradora', 'nombre logo')
      .limit(limit * 1)
      .sort({ createdAt: -1 });

    res.json(planes);

  } catch (error) {
    console.error('Error obteniendo planes por aseguradora:', error);
    res.status(500).json({
      message: 'Error interno del servidor'
    });
  }
};

// @desc    Obtener estadísticas de planes
// @route   GET /api/planes/stats/overview
// @access  Private
const getPlanesStats = async (req, res) => {
  try {
    const total = await Plan.countDocuments();
    const activos = await Plan.countDocuments({ estado: 'activo' });
    const inactivos = await Plan.countDocuments({ estado: 'inactivo' });

    // Top 5 planes por precio
    const topPrecio = await Plan.find()
      .sort({ precio: -1 })
      .limit(5)
      .select('nombre precio categoria');

    // Top 5 planes por rating
    const topRating = await Plan.find()
      .sort({ rating: -1 })
      .limit(5)
      .select('nombre rating categoria');

    // Planes por categoría
    const planesPorCategoria = await Plan.aggregate([
      {
        $group: {
          _id: '$categoria',
          count: { $sum: 1 },
          avgPrecio: { $avg: '$precio' }
        }
      },
      { $sort: { count: -1 } }
    ]);

    res.json({
      total,
      activos,
      inactivos,
      topPrecio,
      topRating,
      planesPorCategoria
    });

  } catch (error) {
    console.error('Error obteniendo estadísticas:', error);
    res.status(500).json({
      message: 'Error interno del servidor'
    });
  }
};

module.exports = {
  getAllPlanes,
  getPlanById,
  createPlan,
  updatePlan,
  deletePlan,
  getPlanesByCategoria,
  getPlanesByAseguradora,
  getPlanesStats
};
