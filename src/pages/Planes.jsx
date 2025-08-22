import React, { useState, useEffect } from "react";
import {
  Shield,
  Plus,
  Search,
  Filter,
  Edit,
  Trash2,
  DollarSign,
  Star,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import { motion } from "framer-motion";
import { planesService } from "../services/api";

const Planes = () => {
  const [planes, setPlanes] = useState([]);
  const [aseguradoras, setAseguradoras] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Datos de ejemplo para fallback
  const planesData = [
    {
      id: 1,
      nombre: "Plan Full Premium",
      aseguradora: "HUMANO Seguros",
      precio: 15000,
      tipo: "Vehículos",
      cobertura: "Completa",
      estado: "activo",
      descripcion:
        "Cobertura total para vehículos con asistencia 24/7 y sin deducible",
      caracteristicas: [
        "Cobertura Total",
        "Asistencia 24/7",
        "Sin deducible",
        "Valet Parking",
      ],
      rating: 4.8,
      ventas: 1250,
      imagen:
        "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=300&h=200&fit=crop&crop=center",
    },
    {
      id: 2,
      nombre: "Plan Básico Plus",
      aseguradora: "Seguros Banreservas",
      precio: 8500,
      tipo: "Vehículos",
      cobertura: "Básica",
      estado: "activo",
      descripcion: "Plan básico con cobertura esencial y asistencia vial",
      caracteristicas: [
        "Cobertura Básica",
        "Asistencia Vial",
        "Deducible RD$ 5,000",
      ],
      rating: 4.5,
      ventas: 890,
      imagen:
        "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=300&h=200&fit=crop&crop=center",
    },
    {
      id: 3,
      nombre: "Plan Premium Elite",
      aseguradora: "Mapfre Seguros",
      precio: 22000,
      tipo: "Vehículos",
      cobertura: "Premium",
      estado: "activo",
      descripcion:
        "Plan premium con cobertura extendida y servicios exclusivos",
      caracteristicas: [
        "Cobertura Premium",
        "Valet Parking",
        "Sin límite de millas",
        "GPS incluido",
      ],
      rating: 4.9,
      ventas: 650,
      imagen:
        "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=300&h=200&fit=crop&crop=center",
    },
    {
      id: 4,
      nombre: "Plan Hogar Premium",
      aseguradora: "Seguros Universal",
      precio: 12000,
      tipo: "Hogar",
      cobertura: "Completa",
      estado: "activo",
      descripcion:
        "Cobertura completa para hogar con protección contra desastres naturales",
      caracteristicas: [
        "Cobertura Hogar",
        "Desastres Naturales",
        "Robo",
        "Daños por Agua",
      ],
      rating: 4.6,
      ventas: 420,
      imagen:
        "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=300&h=200&fit=crop&crop=center",
    },
  ];

  useEffect(() => {
    loadPlanes();
    loadAseguradoras();
  }, []);

  const loadPlanes = async () => {
    try {
      setLoading(true);
      const response = await planesService.getAll();
      if (response.planes) {
        setPlanes(response.planes);
      } else {
        // Fallback a datos de ejemplo si la API no responde
        setPlanes(planesData);
      }
    } catch (error) {
      console.error("Error cargando planes:", error);
      setError("Error al cargar los planes");
      // Fallback a datos de ejemplo
      setPlanes(planesData);
    } finally {
      setLoading(false);
    }
  };

  const loadAseguradoras = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/aseguradoras");
      if (response.ok) {
        const data = await response.json();
        setAseguradoras(data.aseguradoras || []);
      }
    } catch (error) {
      console.error("Error cargando aseguradoras:", error);
    }
  };

  const [searchTerm, setSearchTerm] = useState("");
  const [filterTipo, setFilterTipo] = useState("todos");
  const [filterEstado, setFilterEstado] = useState("todos");
  const [showModal, setShowModal] = useState(false);
  const [editingPlan, setEditingPlan] = useState(null);

  const filteredPlanes = planes.filter((plan) => {
    const aseguradoraNombre =
      plan.aseguradora?.nombre || plan.aseguradora || "";
    const matchesSearch =
      plan.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      aseguradoraNombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      plan.descripcion.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTipo = filterTipo === "todos" || plan.categoria === filterTipo;
    const matchesEstado =
      filterEstado === "todos" || plan.estado === filterEstado;
    return matchesSearch && matchesTipo && matchesEstado;
  });

  const stats = {
    total: planes.length,
    activos: planes.filter((p) => p.estado === "activo").length,
    ventas: planes.reduce((acc, p) => acc + p.ventas, 0),
    promedio: (
      planes.reduce((acc, p) => acc + p.precio, 0) / planes.length
    ).toFixed(0),
  };

  const handleEdit = (plan) => {
    setEditingPlan(plan);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("¿Estás seguro de que quieres eliminar este plan?")) {
      try {
        await planesService.delete(id);
        setPlanes((prev) => prev.filter((p) => p._id !== id && p.id !== id));
      } catch (error) {
        console.error("Error eliminando plan:", error);
        alert("Error al eliminar el plan. Por favor, intenta de nuevo.");
      }
    }
  };

  const handleSave = async (planData) => {
    try {
      // Validación del frontend
      if (!planData.descripcion || planData.descripcion.trim().length < 10) {
        alert("La descripción debe tener al menos 10 caracteres");
        return;
      }

      if (editingPlan) {
        // Actualizar plan existente
        const response = await planesService.update(
          editingPlan._id || editingPlan.id,
          planData
        );
        if (response.plan) {
          setPlanes((prev) =>
            prev.map((p) =>
              p._id === editingPlan._id || p.id === editingPlan.id
                ? response.plan
                : p
            )
          );
        }
      } else {
        // Crear nuevo plan
        const planToCreate = {
          nombre: planData.nombre,
          descripcion: planData.descripcion.trim(),
          categoria: planData.tipo,
          precio: planData.precio,
          aseguradora: planData.aseguradora, // ID de aseguradora
          cobertura: {
            tipo: planData.cobertura,
            descripcion: planData.descripcion.trim(),
          },
          estado: "activo",
          rating: 0,
          ventas: 0,
        };

        console.log("Datos a enviar:", planToCreate);
        console.log("Token:", localStorage.getItem("token"));
        const response = await planesService.create(planToCreate);
        if (response.plan) {
          setPlanes((prev) => [...prev, response.plan]);
        }
      }
      setShowModal(false);
      setEditingPlan(null);
    } catch (error) {
      console.error("Error guardando plan:", error);
      if (error.message.includes("Datos de entrada inválidos")) {
        alert(
          "Por favor, verifica que todos los campos estén completos y la descripción tenga al menos 10 caracteres."
        );
      } else {
        alert("Error al guardar el plan. Por favor, intenta de nuevo.");
      }
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("es-DO", {
      style: "currency",
      currency: "DOP",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Cargando planes...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto" />
          <p className="mt-4 text-red-600">{error}</p>
          <button
            onClick={loadPlanes}
            className="mt-4 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700"
          >
            Reintentar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="bg-white bg-opacity-20 p-3 rounded-lg">
              <Shield className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Gestión de Planes</h1>
              <p className="text-purple-100">
                Administra los planes de seguros disponibles
              </p>
            </div>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="bg-white text-purple-600 px-6 py-3 rounded-lg font-semibold hover:bg-purple-50 transition-colors flex items-center space-x-2"
          >
            <Plus className="w-5 h-5" />
            <span>Nuevo Plan</span>
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Planes</p>
              <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
            </div>
            <div className="bg-purple-100 p-3 rounded-lg">
              <Shield className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                Planes Activos
              </p>
              <p className="text-2xl font-bold text-green-600">
                {stats.activos}
              </p>
            </div>
            <div className="bg-green-100 p-3 rounded-lg">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Ventas</p>
              <p className="text-2xl font-bold text-blue-600">
                {stats.ventas.toLocaleString()}
              </p>
            </div>
            <div className="bg-blue-100 p-3 rounded-lg">
              <DollarSign className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                Precio Promedio
              </p>
              <p className="text-2xl font-bold text-orange-600">
                {formatCurrency(stats.promedio)}
              </p>
            </div>
            <div className="bg-orange-100 p-3 rounded-lg">
              <DollarSign className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Buscar planes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <select
              value={filterTipo}
              onChange={(e) => setFilterTipo(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              <option value="todos">Todos los tipos</option>
              <option value="auto">Vehículos</option>
              <option value="hogar">Hogar</option>
              <option value="vida">Vida</option>
              <option value="salud">Salud</option>
              <option value="viaje">Viaje</option>
              <option value="empresarial">Empresarial</option>
            </select>
            <select
              value={filterEstado}
              onChange={(e) => setFilterEstado(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              <option value="todos">Todos los estados</option>
              <option value="activo">Activos</option>
              <option value="inactivo">Inactivos</option>
            </select>
            <button className="px-4 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
              <Filter className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Planes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPlanes.map((plan) => (
          <motion.div
            key={plan._id || plan.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
          >
            {/* Image */}
            <div className="relative h-48 overflow-hidden">
              <img
                src={plan.imagen}
                alt={plan.nombre}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              <div className="absolute top-4 right-4">
                <div
                  className={`px-2 py-1 rounded-full text-xs font-medium ${
                    plan.estado === "activo"
                      ? "bg-green-100 text-green-800"
                      : "bg-red-100 text-red-800"
                  }`}
                >
                  {plan.estado}
                </div>
              </div>
            </div>

            {/* Header */}
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-gray-800">{plan.nombre}</h3>
                  <p className="text-sm text-gray-500">
                    {plan.aseguradora?.nombre || plan.aseguradora}
                  </p>
                </div>
                <div className="flex items-center space-x-1">
                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                  <span className="text-sm font-medium">{plan.rating}</span>
                </div>
              </div>

              <p className="text-sm text-gray-600 mb-4">{plan.descripcion}</p>

              <div className="flex items-center justify-between">
                <div className="text-2xl font-bold text-purple-600">
                  {formatCurrency(plan.precio)}
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-xs text-gray-500">Tipo</p>
                  <p className="text-sm font-medium">
                    {plan.categoria || plan.tipo}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Cobertura</p>
                  <p className="text-sm font-medium">
                    {plan.cobertura?.tipo || plan.cobertura}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Ventas</p>
                  <p className="text-sm font-medium">
                    {plan.ventas.toLocaleString()}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Rating</p>
                  <p className="text-sm font-medium">{plan.rating}/5</p>
                </div>
              </div>

              {/* Características */}
              {plan.caracteristicas && plan.caracteristicas.length > 0 && (
                <div className="mb-4">
                  <p className="text-xs text-gray-500 mb-2">
                    Características principales:
                  </p>
                  <div className="space-y-1">
                    {plan.caracteristicas
                      .slice(0, 3)
                      .map((caracteristica, index) => (
                        <div
                          key={index}
                          className="flex items-center space-x-2"
                        >
                          <CheckCircle className="w-3 h-3 text-green-500" />
                          <span className="text-xs text-gray-600">
                            {caracteristica}
                          </span>
                        </div>
                      ))}
                    {plan.caracteristicas.length > 3 && (
                      <p className="text-xs text-gray-500">
                        +{plan.caracteristicas.length - 3} más
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex space-x-2">
                <button
                  onClick={() => handleEdit(plan)}
                  className="flex-1 flex items-center justify-center space-x-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                >
                  <Edit className="w-4 h-4" />
                  <span>Editar</span>
                </button>
                <button
                  onClick={() => handleDelete(plan._id || plan.id)}
                  className="flex items-center justify-center px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Empty State */}
      {filteredPlanes.length === 0 && (
        <div className="text-center py-12">
          <Shield className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-600 mb-2">
            No se encontraron planes
          </h3>
          <p className="text-sm text-gray-500 mb-6">
            {searchTerm
              ? "Intenta con otros términos de búsqueda"
              : "Comienza agregando tu primer plan"}
          </p>
          {!searchTerm && (
            <button
              onClick={() => setShowModal(true)}
              className="bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors"
            >
              Agregar Primer Plan
            </button>
          )}
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-800">
                {editingPlan ? "Editar Plan" : "Nuevo Plan"}
              </h2>
            </div>

            <form
              className="p-6 space-y-6"
              onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.target);
                const data = {
                  nombre: formData.get("nombre"),
                  aseguradora: formData.get("aseguradora"),
                  precio: parseFloat(formData.get("precio")),
                  tipo: formData.get("tipo"),
                  cobertura: formData.get("cobertura"),
                  descripcion: formData.get("descripcion"),
                };
                handleSave(data);
              }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nombre del Plan *
                  </label>
                  <input
                    type="text"
                    name="nombre"
                    defaultValue={editingPlan?.nombre}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Aseguradora *
                  </label>
                  <select
                    name="aseguradora"
                    defaultValue={editingPlan?.aseguradora}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    <option value="">Seleccionar aseguradora</option>
                    {aseguradoras.map((aseguradora) => (
                      <option key={aseguradora._id} value={aseguradora._id}>
                        {aseguradora.nombre}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Precio (RD$) *
                  </label>
                  <input
                    type="number"
                    name="precio"
                    defaultValue={editingPlan?.precio}
                    required
                    min="0"
                    step="0.01"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tipo *
                  </label>
                  <select
                    name="tipo"
                    defaultValue={editingPlan?.categoria || editingPlan?.tipo}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    <option value="">Seleccionar tipo</option>
                    <option value="auto">Vehículos</option>
                    <option value="hogar">Hogar</option>
                    <option value="vida">Vida</option>
                    <option value="salud">Salud</option>
                    <option value="viaje">Viaje</option>
                    <option value="empresarial">Empresarial</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Cobertura *
                  </label>
                  <select
                    name="cobertura"
                    defaultValue={editingPlan?.cobertura}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    <option value="">Seleccionar cobertura</option>
                    <option value="Básica">Básica</option>
                    <option value="Estándar">Estándar</option>
                    <option value="Completa">Completa</option>
                    <option value="Premium">Premium</option>
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Descripción *
                  </label>
                  <textarea
                    name="descripcion"
                    defaultValue={editingPlan?.descripcion}
                    rows={3}
                    required
                    minLength={10}
                    maxLength={500}
                    placeholder="Describe las características principales del plan (mínimo 10 caracteres)"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false);
                    setEditingPlan(null);
                  }}
                  className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                >
                  {editingPlan ? "Actualizar" : "Crear"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Planes;
