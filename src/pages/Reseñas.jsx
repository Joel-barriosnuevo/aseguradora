import React, { useState } from 'react';
import { 
  Star, 
  MessageCircle, 
  ThumbsUp, 
  ThumbsDown, 
  Filter,
  Search,
  Plus,
  User,
  Calendar,
  Shield,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { motion } from 'framer-motion';

const Reseñas = () => {
  const [reseñas, setReseñas] = useState([
    {
      id: 1,
      cliente: 'María González',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face',
      rating: 5,
      fecha: '2024-01-15',
      titulo: 'Excelente servicio y cobertura',
      comentario: 'He estado con HUMANO Seguros por más de 5 años y el servicio ha sido excepcional. La cobertura es completa y el proceso de siniestros fue muy rápido. Definitivamente los recomiendo.',
      aseguradora: 'HUMANO Seguros',
      plan: 'Plan Full Premium',
      estado: 'aprobada',
      likes: 24,
      dislikes: 2,
      respuestas: [
        {
          id: 1,
          autor: 'HUMANO Seguros',
          fecha: '2024-01-16',
          comentario: 'Gracias María por tu confianza. Nos alegra saber que has tenido una experiencia positiva con nosotros.'
        }
      ]
    },
    {
      id: 2,
      cliente: 'Carlos Rodríguez',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face',
      rating: 4,
      fecha: '2024-01-14',
      titulo: 'Buen precio, buen servicio',
      comentario: 'Contraté el seguro con Banreservas y estoy satisfecho. El precio es competitivo y el servicio al cliente es bueno. Solo le doy 4 estrellas porque la renovación online podría ser más fácil.',
      aseguradora: 'Seguros Banreservas',
      plan: 'Plan Básico Plus',
      estado: 'aprobada',
      likes: 18,
      dislikes: 1,
      respuestas: []
    },
    {
      id: 3,
      cliente: 'Ana Martínez',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face',
      rating: 3,
      fecha: '2024-01-13',
      titulo: 'Servicio regular',
      comentario: 'El seguro de Mapfre es aceptable, pero el proceso de cotización fue un poco complicado. La cobertura es buena pero el precio podría ser mejor.',
      aseguradora: 'Mapfre Seguros',
      plan: 'Plan Premium Elite',
      estado: 'aprobada',
      likes: 8,
      dislikes: 5,
      respuestas: []
    },
    {
      id: 4,
      cliente: 'Luis Pérez',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
      rating: 5,
      fecha: '2024-01-12',
      titulo: 'La mejor experiencia',
      comentario: 'Increíble experiencia con Universal Seguros. El proceso fue súper rápido, el precio excelente y la cobertura completa. Ya renové mi póliza por segundo año consecutivo.',
      aseguradora: 'Seguros Universal',
      plan: 'Plan Hogar Premium',
      estado: 'aprobada',
      likes: 32,
      dislikes: 0,
      respuestas: []
    },
    {
      id: 5,
      cliente: 'Patricia López',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=40&h=40&fit=crop&crop=face',
      rating: 2,
      fecha: '2024-01-11',
      titulo: 'No cumplieron lo prometido',
      comentario: 'Tuve un siniestro y el proceso fue muy lento. Me prometieron resolver en 48 horas y tardaron más de una semana. No recomiendo.',
      aseguradora: 'HUMANO Seguros',
      plan: 'Plan Básico',
      estado: 'pendiente',
      likes: 5,
      dislikes: 15,
      respuestas: []
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [filterRating, setFilterRating] = useState('todas');
  const [filterEstado, setFilterEstado] = useState('todas');
  const [showModal, setShowModal] = useState(false);
  const [selectedReseña, setSelectedReseña] = useState(null);

  const filteredReseñas = reseñas.filter(reseña => {
    const matchesSearch = reseña.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         reseña.comentario.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         reseña.cliente.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         reseña.aseguradora.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRating = filterRating === 'todas' || reseña.rating === parseInt(filterRating);
    const matchesEstado = filterEstado === 'todas' || reseña.estado === filterEstado;
    return matchesSearch && matchesRating && matchesEstado;
  });

  const stats = {
    total: reseñas.length,
    promedio: (reseñas.reduce((acc, r) => acc + r.rating, 0) / reseñas.length).toFixed(1),
    aprobadas: reseñas.filter(r => r.estado === 'aprobada').length,
    pendientes: reseñas.filter(r => r.estado === 'pendiente').length
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ));
  };

  const handleLike = (id) => {
    setReseñas(prev => prev.map(r => 
      r.id === id ? { ...r, likes: r.likes + 1 } : r
    ));
  };

  const handleDislike = (id) => {
    setReseñas(prev => prev.map(r => 
      r.id === id ? { ...r, dislikes: r.dislikes + 1 } : r
    ));
  };

  const handleViewDetails = (reseña) => {
    setSelectedReseña(reseña);
    setShowModal(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-yellow-600 to-orange-600 rounded-xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="bg-white bg-opacity-20 p-3 rounded-lg">
              <Star className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Reseñas y Opiniones</h1>
              <p className="text-yellow-100">Lo que dicen nuestros clientes sobre las aseguradoras</p>
            </div>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="bg-white text-yellow-600 px-6 py-3 rounded-lg font-semibold hover:bg-yellow-50 transition-colors flex items-center space-x-2"
          >
            <Plus className="w-5 h-5" />
            <span>Nueva Reseña</span>
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Reseñas</p>
              <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-lg">
              <MessageCircle className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Calificación Promedio</p>
              <div className="flex items-center space-x-2">
                <p className="text-2xl font-bold text-gray-900">{stats.promedio}</p>
                <div className="flex">
                  {renderStars(Math.round(stats.promedio))}
                </div>
              </div>
            </div>
            <div className="bg-yellow-100 p-3 rounded-lg">
              <Star className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Aprobadas</p>
              <p className="text-2xl font-bold text-green-600">{stats.aprobadas}</p>
            </div>
            <div className="bg-green-100 p-3 rounded-lg">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Pendientes</p>
              <p className="text-2xl font-bold text-orange-600">{stats.pendientes}</p>
            </div>
            <div className="bg-orange-100 p-3 rounded-lg">
              <AlertCircle className="w-6 h-6 text-orange-600" />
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
                placeholder="Buscar reseñas..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
              />
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <select
              value={filterRating}
              onChange={(e) => setFilterRating(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
            >
              <option value="todas">Todas las calificaciones</option>
              <option value="5">5 estrellas</option>
              <option value="4">4 estrellas</option>
              <option value="3">3 estrellas</option>
              <option value="2">2 estrellas</option>
              <option value="1">1 estrella</option>
            </select>
            <select
              value={filterEstado}
              onChange={(e) => setFilterEstado(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
            >
              <option value="todas">Todos los estados</option>
              <option value="aprobada">Aprobadas</option>
              <option value="pendiente">Pendientes</option>
            </select>
            <button className="px-4 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
              <Filter className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Reseñas List */}
      <div className="space-y-6">
        {filteredReseñas.map((reseña) => (
          <motion.div
            key={reseña.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden"
          >
            <div className="p-6">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <img
                    src={reseña.avatar}
                    alt={reseña.cliente}
                    className="w-10 h-10 rounded-full"
                  />
                  <div>
                    <h3 className="font-semibold text-gray-800">{reseña.cliente}</h3>
                    <div className="flex items-center space-x-2 text-sm text-gray-500">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(reseña.fecha).toLocaleDateString('es-DO')}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="flex">
                    {renderStars(reseña.rating)}
                  </div>
                  <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                    reseña.estado === 'aprobada' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {reseña.estado}
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="mb-4">
                <h4 className="font-semibold text-gray-800 mb-2">{reseña.titulo}</h4>
                <p className="text-gray-600 mb-3">{reseña.comentario}</p>
                
                {/* Aseguradora Info */}
                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  <div className="flex items-center space-x-1">
                    <Shield className="w-4 h-4" />
                    <span>{reseña.aseguradora}</span>
                  </div>
                  <span>•</span>
                  <span>{reseña.plan}</span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => handleLike(reseña.id)}
                    className="flex items-center space-x-1 text-gray-500 hover:text-green-600 transition-colors"
                  >
                    <ThumbsUp className="w-4 h-4" />
                    <span className="text-sm">{reseña.likes}</span>
                  </button>
                  <button
                    onClick={() => handleDislike(reseña.id)}
                    className="flex items-center space-x-1 text-gray-500 hover:text-red-600 transition-colors"
                  >
                    <ThumbsDown className="w-4 h-4" />
                    <span className="text-sm">{reseña.dislikes}</span>
                  </button>
                  {reseña.respuestas.length > 0 && (
                    <div className="flex items-center space-x-1 text-gray-500">
                      <MessageCircle className="w-4 h-4" />
                      <span className="text-sm">{reseña.respuestas.length} respuesta{reseña.respuestas.length !== 1 ? 's' : ''}</span>
                    </div>
                  )}
                </div>
                
                <button
                  onClick={() => handleViewDetails(reseña)}
                  className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                >
                  Ver detalles
                </button>
              </div>

              {/* Respuestas */}
              {reseña.respuestas.length > 0 && (
                <div className="mt-4 pt-4 border-t border-gray-100">
                  {reseña.respuestas.map((respuesta) => (
                    <div key={respuesta.id} className="bg-gray-50 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                            <Shield className="w-3 h-3 text-white" />
                          </div>
                          <span className="font-medium text-gray-800">{respuesta.autor}</span>
                        </div>
                        <span className="text-xs text-gray-500">
                          {new Date(respuesta.fecha).toLocaleDateString('es-DO')}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600">{respuesta.comentario}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Empty State */}
      {filteredReseñas.length === 0 && (
        <div className="text-center py-12">
          <Star className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-600 mb-2">No se encontraron reseñas</h3>
          <p className="text-sm text-gray-500 mb-6">
            {searchTerm ? 'Intenta con otros términos de búsqueda' : 'Sé el primero en dejar una reseña'}
          </p>
          {!searchTerm && (
            <button
              onClick={() => setShowModal(true)}
              className="bg-yellow-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-yellow-700 transition-colors"
            >
              Escribir Primera Reseña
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
                {selectedReseña ? 'Detalles de la Reseña' : 'Nueva Reseña'}
              </h2>
            </div>
            
            {selectedReseña ? (
              <div className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <img
                      src={selectedReseña.avatar}
                      alt={selectedReseña.cliente}
                      className="w-12 h-12 rounded-full"
                    />
                    <div>
                      <h3 className="font-semibold text-gray-800">{selectedReseña.cliente}</h3>
                      <div className="flex items-center space-x-2">
                        <div className="flex">
                          {renderStars(selectedReseña.rating)}
                        </div>
                        <span className="text-sm text-gray-500">
                          {new Date(selectedReseña.fecha).toLocaleDateString('es-DO')}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">{selectedReseña.titulo}</h4>
                    <p className="text-gray-600">{selectedReseña.comentario}</p>
                  </div>
                  
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h5 className="font-medium text-gray-800 mb-2">Información del Seguro</h5>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500">Aseguradora:</span>
                        <p className="font-medium">{selectedReseña.aseguradora}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Plan:</span>
                        <p className="font-medium">{selectedReseña.plan}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <form className="p-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nombre *
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Aseguradora *
                    </label>
                    <select
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                    >
                      <option value="">Seleccionar aseguradora</option>
                      <option value="humano">HUMANO Seguros</option>
                      <option value="banreservas">Seguros Banreservas</option>
                      <option value="mapfre">Mapfre Seguros</option>
                      <option value="universal">Seguros Universal</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Plan *
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Calificación *
                    </label>
                    <div className="flex space-x-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          className="text-2xl text-gray-300 hover:text-yellow-400 focus:text-yellow-400"
                        >
                          ★
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Título *
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                    />
                  </div>
                  
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Comentario *
                    </label>
                    <textarea
                      required
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                    />
                  </div>
                </div>
              </form>
            )}
            
            <div className="p-6 border-t border-gray-200">
              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => {
                    setShowModal(false);
                    setSelectedReseña(null);
                  }}
                  className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cerrar
                </button>
                {!selectedReseña && (
                  <button
                    type="submit"
                    className="px-6 py-3 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors"
                  >
                    Publicar Reseña
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Reseñas;
