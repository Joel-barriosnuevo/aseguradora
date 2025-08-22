import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Plus,
  Search,
  Filter,
  Edit,
  Trash2,
  Eye,
  Star,
  Phone,
  Mail,
  MapPin,
  Users,
  Shield,
} from "lucide-react";
import { aseguradorasService } from "../services/api";
import AseguradoraForm from "../components/Aseguradoras/AseguradoraForm";

const Aseguradoras = () => {
  const [aseguradoras, setAseguradoras] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterEstado, setFilterEstado] = useState("todos");
  const [showModal, setShowModal] = useState(false);
  const [selectedAseguradora, setSelectedAseguradora] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingAseguradora, setEditingAseguradora] = useState(null);

  // Cargar aseguradoras desde la API
  useEffect(() => {
    loadAseguradoras();
  }, []);

  const loadAseguradoras = async () => {
    try {
      setLoading(true);
      const response = await aseguradorasService.getAll();
      setAseguradoras(response.aseguradoras || []);
      setError(null);
    } catch (error) {
      console.error("Error cargando aseguradoras:", error);
      setError("Error al cargar las aseguradoras");
      // Usar datos de ejemplo si la API falla
      setAseguradoras([
        {
          _id: "1",
          nombre: "HUMANO Seguros",
          logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=80&h=80&fit=crop&crop=center",
          telefono: "+1 (809) 565-9595",
          email: "info@humano.com.do",
          direccion: "Av. Abraham Lincoln 1061, Santo Domingo",
          rating: 4.8,
          clientes: 1250000,
          planes: 45,
          estado: "activa",
          especialidad: "Seguros de Salud",
          descripcion:
            "Líder en seguros de salud en República Dominicana con más de 30 años de experiencia.",
        },
        {
          _id: "2",
          nombre: "Seguros Banreservas",
          logo: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=80&h=80&fit=crop&crop=center",
          telefono: "+1 (809) 960-2121",
          email: "contacto@banreservas.com",
          direccion: "Av. 27 de Febrero 206, Santo Domingo",
          rating: 4.6,
          clientes: 850000,
          planes: 38,
          estado: "activa",
          especialidad: "Seguros Generales",
          descripcion:
            "Compañía de seguros del Grupo Banreservas, ofreciendo soluciones integrales.",
        },
        {
          _id: "3",
          nombre: "Seguros Universal",
          logo: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=80&h=80&fit=crop&crop=center",
          telefono: "+1 (809) 565-9595",
          email: "info@universal.com.do",
          direccion: "Av. Winston Churchill 1000, Santo Domingo",
          rating: 4.4,
          clientes: 650000,
          planes: 32,
          estado: "activa",
          especialidad: "Seguros de Vida",
          descripcion:
            "Especialistas en seguros de vida y protección familiar con más de 25 años en el mercado.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  // Filtrar aseguradoras
  const filteredAseguradoras = aseguradoras.filter((aseguradora) => {
    const matchesSearch =
      aseguradora.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      aseguradora.especialidad.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesEstado =
      filterEstado === "todos" || aseguradora.estado === filterEstado;
    return matchesSearch && matchesEstado;
  });

  const handleViewDetails = (aseguradora) => {
    setSelectedAseguradora(aseguradora);
    setShowModal(true);
  };

  const handleEdit = (aseguradora) => {
    setEditingAseguradora(aseguradora);
    setShowForm(true);
  };

  const handleDelete = async (aseguradoraId) => {
    if (
      window.confirm("¿Estás seguro de que quieres eliminar esta aseguradora?")
    ) {
      try {
        await aseguradorasService.delete(aseguradoraId);
        await loadAseguradoras();
      } catch (error) {
        console.error("Error eliminando aseguradora:", error);
        alert("Error al eliminar la aseguradora");
      }
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Aseguradoras</h1>
          <p className="text-gray-600">Gestiona las compañías de seguros</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowForm(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Nueva Aseguradora</span>
        </motion.button>
      </div>

      {/* Filtros */}
      <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200 mb-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Buscar aseguradoras..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full"
            />
          </div>
          <div className="flex gap-2">
            <select
              value={filterEstado}
              onChange={(e) => setFilterEstado(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="todos">Todos los estados</option>
              <option value="activa">Activa</option>
              <option value="inactiva">Inactiva</option>
              <option value="pendiente">Pendiente</option>
            </select>
          </div>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
          {error}
        </div>
      )}

      {/* Grid de Aseguradoras */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAseguradoras.map((aseguradora) => (
          <motion.div
            key={aseguradora._id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
          >
            {/* Header */}
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <img
                    src={aseguradora.logo}
                    alt={aseguradora.nombre}
                    className="w-12 h-12 rounded-lg object-cover"
                  />
                  <div>
                    <h3 className="font-semibold text-gray-800">
                      {aseguradora.nombre}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {aseguradora.especialidad}
                    </p>
                  </div>
                </div>
                <div
                  className={`px-2 py-1 rounded-full text-xs font-medium ${
                    aseguradora.estado === "activa"
                      ? "bg-green-100 text-green-800"
                      : aseguradora.estado === "inactiva"
                      ? "bg-red-100 text-red-800"
                      : "bg-yellow-100 text-yellow-800"
                  }`}
                >
                  {aseguradora.estado}
                </div>
              </div>

              <p className="text-gray-600 text-sm mb-4">
                {aseguradora.descripcion}
              </p>

              <div className="flex items-center space-x-4 text-sm text-gray-500">
                <div className="flex items-center space-x-1">
                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                  <span>{aseguradora.rating}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Users className="w-4 h-4" />
                  <span>{aseguradora.clientes.toLocaleString()}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Shield className="w-4 h-4" />
                  <span>{aseguradora.planes}</span>
                </div>
              </div>
            </div>

            {/* Contact Info */}
            <div className="p-4 bg-gray-50">
              <div className="space-y-2 text-sm">
                <div className="flex items-center space-x-2 text-gray-600">
                  <Phone className="w-4 h-4" />
                  <span>{aseguradora.telefono}</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-600">
                  <Mail className="w-4 h-4" />
                  <span>{aseguradora.email}</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-600">
                  <MapPin className="w-4 h-4" />
                  <span className="truncate">{aseguradora.direccion}</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="p-4 border-t border-gray-100">
              <div className="flex items-center justify-between">
                <button
                  onClick={() => handleViewDetails(aseguradora)}
                  className="flex items-center space-x-1 text-blue-600 hover:text-blue-700 text-sm font-medium"
                >
                  <Eye className="w-4 h-4" />
                  <span>Ver detalles</span>
                </button>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleEdit(aseguradora)}
                    className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(aseguradora._id)}
                    className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Modal de Detalles */}
      {showModal && selectedAseguradora && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-800">
                {selectedAseguradora.nombre}
              </h2>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <img
                  src={selectedAseguradora.logo}
                  alt={selectedAseguradora.nombre}
                  className="w-16 h-16 rounded-lg object-cover"
                />
                <div>
                  <p className="font-medium text-gray-800">
                    {selectedAseguradora.especialidad}
                  </p>
                  <div className="flex items-center space-x-2">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm text-gray-600">
                      {selectedAseguradora.rating} / 5
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-gray-600">{selectedAseguradora.descripcion}</p>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium text-gray-800 mb-2">
                    Información de Contacto
                  </h4>
                  <div className="space-y-1 text-sm text-gray-600">
                    <p>
                      <Phone className="w-3 h-3 inline mr-2" />
                      {selectedAseguradora.telefono}
                    </p>
                    <p>
                      <Mail className="w-3 h-3 inline mr-2" />
                      {selectedAseguradora.email}
                    </p>
                    <p>
                      <MapPin className="w-3 h-3 inline mr-2" />
                      {selectedAseguradora.direccion}
                    </p>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium text-gray-800 mb-2">
                    Estadísticas
                  </h4>
                  <div className="space-y-1 text-sm text-gray-600">
                    <p>
                      <Users className="w-3 h-3 inline mr-2" />
                      {selectedAseguradora.clientes.toLocaleString()} clientes
                    </p>
                    <p>
                      <Shield className="w-3 h-3 inline mr-2" />
                      {selectedAseguradora.planes} planes
                    </p>
                    <p>
                      Estado:{" "}
                      <span
                        className={`px-2 py-1 rounded-full text-xs ${
                          selectedAseguradora.estado === "activa"
                            ? "bg-green-100 text-green-800"
                            : selectedAseguradora.estado === "inactiva"
                            ? "bg-red-100 text-red-800"
                            : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {selectedAseguradora.estado}
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Formulario de Aseguradora */}
      <AseguradoraForm
        isOpen={showForm}
        onClose={() => {
          setShowForm(false);
          setEditingAseguradora(null);
        }}
        aseguradora={editingAseguradora}
        onSuccess={loadAseguradoras}
      />
    </div>
  );
};

export default Aseguradoras;
