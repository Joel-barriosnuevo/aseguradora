import React, { useState } from 'react';
import { 
  Building2, 
  Plus, 
  Search, 
  Filter, 
  Edit, 
  Trash2, 
  Eye,
  Phone,
  Mail,
  Globe,
  Star,
  MapPin,
  Users,
  Shield
} from 'lucide-react';
import { motion } from 'framer-motion';

const Aseguradoras = () => {
  const [aseguradoras, setAseguradoras] = useState([
    {
      id: 1,
      nombre: 'HUMANO Seguros',
      logo: 'https://via.placeholder.com/80x80/2563eb/ffffff?text=H',
      telefono: '809-565-0101',
      email: 'info@humano.com.do',
      website: 'www.humano.com.do',
      direccion: 'Av. 27 de Febrero #123, Santo Domingo',
      rating: 4.8,
      clientes: 15420,
      planes: 12,
      estado: 'activa',
      especialidad: 'Seguros de Vida y Vehículos',
      descripcion: 'Líder en seguros de vida y vehículos en República Dominicana con más de 30 años de experiencia.'
    },
    {
      id: 2,
      nombre: 'Seguros Banreservas',
      logo: 'https://via.placeholder.com/80x80/059669/ffffff?text=B',
      telefono: '809-200-2131',
      email: 'seguros@banreservas.com',
      website: 'www.banreservas.com',
      direccion: 'Av. Winston Churchill #1001, Santo Domingo',
      rating: 4.6,
      clientes: 12850,
      planes: 15,
      estado: 'activa',
      especialidad: 'Seguros Bancarios',
      descripcion: 'Institución financiera líder que ofrece seguros integrales para todos los sectores.'
    },
    {
      id: 3,
      nombre: 'Mapfre Seguros',
      logo: 'https://via.placeholder.com/80x80/dc2626/ffffff?text=M',
      telefono: '809-565-0101',
      email: 'info@mapfre.com.do',
      website: 'www.mapfre.com.do',
      direccion: 'Av. Abraham Lincoln #456, Santo Domingo',
      rating: 4.7,
      clientes: 9850,
      planes: 18,
      estado: 'activa',
      especialidad: 'Seguros Internacionales',
      descripcion: 'Compañía internacional con presencia en más de 50 países, especializada en seguros corporativos.'
    },
    {
      id: 4,
      nombre: 'Seguros Universal',
      logo: 'https://via.placeholder.com/80x80/7c3aed/ffffff?text=U',
      telefono: '809-565-0101',
      email: 'contacto@universal.com.do',
      website: 'www.universal.com.do',
      direccion: 'Av. Independencia #789, Santo Domingo',
      rating: 4.4,
      clientes: 7200,
      planes: 10,
      estado: 'activa',
      especialidad: 'Seguros de Hogar',
      descripcion: 'Especialistas en seguros de hogar y propiedades con cobertura integral.'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [filterEstado, setFilterEstado] = useState('todas');
  const [showModal, setShowModal] = useState(false);
  const [editingAseguradora, setEditingAseguradora] = useState(null);

  const filteredAseguradoras = aseguradoras.filter(aseguradora => {
    const matchesSearch = aseguradora.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         aseguradora.especialidad.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesEstado = filterEstado === 'todas' || aseguradora.estado === filterEstado;
    return matchesSearch && matchesEstado;
  });

  const handleEdit = (aseguradora) => {
    setEditingAseguradora(aseguradora);
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar esta aseguradora?')) {
      setAseguradoras(prev => prev.filter(a => a.id !== id));
    }
  };

  const handleSave = (aseguradoraData) => {
    if (editingAseguradora) {
      // Editar aseguradora existente
      setAseguradoras(prev => prev.map(a => 
        a.id === editingAseguradora.id ? { ...a, ...aseguradoraData } : a
      ));
    } else {
      // Agregar nueva aseguradora
      const newAseguradora = {
        ...aseguradoraData,
        id: Date.now(),
        rating: 0,
        clientes: 0,
        planes: 0,
        estado: 'activa'
      };
      setAseguradoras(prev => [...prev, newAseguradora]);
    }
    setShowModal(false);
    setEditingAseguradora(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="bg-white bg-opacity-20 p-3 rounded-lg">
              <Building2 className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Gestión de Aseguradoras</h1>
              <p className="text-green-100">Administra las compañías aseguradoras del sistema</p>
            </div>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="bg-white text-green-600 px-6 py-3 rounded-lg font-semibold hover:bg-green-50 transition-colors flex items-center space-x-2"
          >
            <Plus className="w-5 h-5" />
            <span>Nueva Aseguradora</span>
          </button>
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
                placeholder="Buscar aseguradoras..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <select
              value={filterEstado}
              onChange={(e) => setFilterEstado(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              <option value="todas">Todas las aseguradoras</option>
              <option value="activa">Activas</option>
              <option value="inactiva">Inactivas</option>
            </select>
            <button className="px-4 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
              <Filter className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Aseguradoras Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAseguradoras.map((aseguradora) => (
          <motion.div
            key={aseguradora.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
          >
            {/* Header */}
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <img
                    src={aseguradora.logo}
                    alt={aseguradora.nombre}
                    className="w-12 h-12 rounded-lg"
                  />
                  <div>
                    <h3 className="font-semibold text-gray-800">{aseguradora.nombre}</h3>
                    <p className="text-sm text-gray-500">{aseguradora.especialidad}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-1">
                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                  <span className="text-sm font-medium">{aseguradora.rating}</span>
                </div>
              </div>
              
              <p className="text-sm text-gray-600 line-clamp-2">{aseguradora.descripcion}</p>
            </div>

            {/* Stats */}
            <div className="p-6">
              <div className="grid grid-cols-3 gap-4 mb-4">
                <div className="text-center">
                  <div className="text-lg font-bold text-gray-800">{aseguradora.clientes.toLocaleString()}</div>
                  <div className="text-xs text-gray-500">Clientes</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-gray-800">{aseguradora.planes}</div>
                  <div className="text-xs text-gray-500">Planes</div>
                </div>
                <div className="text-center">
                  <div className={`text-sm font-medium px-2 py-1 rounded-full ${
                    aseguradora.estado === 'activa' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {aseguradora.estado}
                  </div>
                </div>
              </div>

              {/* Contact Info */}
              <div className="space-y-2 mb-4">
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Phone className="w-4 h-4" />
                  <span>{aseguradora.telefono}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Mail className="w-4 h-4" />
                  <span>{aseguradora.email}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Globe className="w-4 h-4" />
                  <span>{aseguradora.website}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <MapPin className="w-4 h-4" />
                  <span className="truncate">{aseguradora.direccion}</span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex space-x-2">
                <button
                  onClick={() => handleEdit(aseguradora)}
                  className="flex-1 flex items-center justify-center space-x-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                >
                  <Edit className="w-4 h-4" />
                  <span>Editar</span>
                </button>
                <button
                  onClick={() => handleDelete(aseguradora.id)}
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
      {filteredAseguradoras.length === 0 && (
        <div className="text-center py-12">
          <Building2 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-600 mb-2">No se encontraron aseguradoras</h3>
          <p className="text-sm text-gray-500 mb-6">
            {searchTerm ? 'Intenta con otros términos de búsqueda' : 'Comienza agregando tu primera aseguradora'}
          </p>
          {!searchTerm && (
            <button
              onClick={() => setShowModal(true)}
              className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
            >
              Agregar Primera Aseguradora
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
                {editingAseguradora ? 'Editar Aseguradora' : 'Nueva Aseguradora'}
              </h2>
            </div>
            
            <form className="p-6 space-y-6" onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.target);
              const data = {
                nombre: formData.get('nombre'),
                telefono: formData.get('telefono'),
                email: formData.get('email'),
                website: formData.get('website'),
                direccion: formData.get('direccion'),
                especialidad: formData.get('especialidad'),
                descripcion: formData.get('descripcion')
              };
              handleSave(data);
            }}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nombre de la Aseguradora *
                  </label>
                  <input
                    type="text"
                    name="nombre"
                    defaultValue={editingAseguradora?.nombre}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Teléfono *
                  </label>
                  <input
                    type="tel"
                    name="telefono"
                    defaultValue={editingAseguradora?.telefono}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    defaultValue={editingAseguradora?.email}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Sitio Web
                  </label>
                  <input
                    type="url"
                    name="website"
                    defaultValue={editingAseguradora?.website}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
                
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Dirección
                  </label>
                  <input
                    type="text"
                    name="direccion"
                    defaultValue={editingAseguradora?.direccion}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Especialidad
                  </label>
                  <input
                    type="text"
                    name="especialidad"
                    defaultValue={editingAseguradora?.especialidad}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
                
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Descripción
                  </label>
                  <textarea
                    name="descripcion"
                    defaultValue={editingAseguradora?.descripcion}
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
              </div>
              
              <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false);
                    setEditingAseguradora(null);
                  }}
                  className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  {editingAseguradora ? 'Actualizar' : 'Crear'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Aseguradoras;
