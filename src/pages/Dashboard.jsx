import React from "react";
import {
  TrendingUp,
  Users,
  Shield,
  DollarSign,
  Car,
  Star,
  ArrowRight,
  CheckCircle,
  Clock,
  Award,
  LogIn,
  Lock,
} from "lucide-react";
import { motion } from "framer-motion";
import { useAuth } from "../contexts/AuthContext";

const Dashboard = () => {
  const { user, isAuthenticated } = useAuth();

  const stats = [
    {
      title: "Cotizaciones Generadas",
      value: "1,247",
      change: "+12.5%",
      icon: TrendingUp,
      color: "bg-blue-500",
      bgColor: "bg-blue-50",
    },
    {
      title: "Clientes Activos",
      value: "856",
      change: "+8.2%",
      icon: Users,
      color: "bg-green-500",
      bgColor: "bg-green-50",
    },
    {
      title: "Pólizas Activas",
      value: "1,089",
      change: "+15.3%",
      icon: Shield,
      color: "bg-purple-500",
      bgColor: "bg-purple-50",
    },
    {
      title: "Ingresos Mensuales",
      value: "RD$ 2.4M",
      change: "+22.1%",
      icon: DollarSign,
      color: "bg-orange-500",
      bgColor: "bg-orange-50",
    },
  ];

  const recentActivities = [
    {
      id: 1,
      type: "cotización",
      message: "Nueva cotización generada para Toyota Corolla 2025",
      time: "Hace 5 minutos",
      status: "pending",
    },
    {
      id: 2,
      type: "póliza",
      message: "Póliza #POL-2024-001 renovada exitosamente",
      time: "Hace 1 hora",
      status: "completed",
    },
    {
      id: 3,
      type: "cliente",
      message: "Nuevo cliente registrado: María González",
      time: "Hace 2 horas",
      status: "completed",
    },
    {
      id: 4,
      type: "siniestro",
      message: "Siniestro reportado para Honda Civic 2023",
      time: "Hace 3 horas",
      status: "pending",
    },
  ];

  const topPlans = [
    {
      name: "Plan Full Premium",
      company: "HUMANO Seguros",
      price: "RD$ 15,000",
      rating: 4.8,
      features: ["Cobertura Total", "Asistencia 24/7", "Sin deducible"],
    },
    {
      name: "Plan Básico Plus",
      company: "Seguros Banreservas",
      price: "RD$ 8,500",
      rating: 4.5,
      features: ["Cobertura Básica", "Asistencia Vial", "Deducible RD$ 5,000"],
    },
    {
      name: "Plan Premium Elite",
      company: "Mapfre Seguros",
      price: "RD$ 22,000",
      rating: 4.9,
      features: ["Cobertura Premium", "Valet Parking", "Sin límite de millas"],
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="relative bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 text-white overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 opacity-10">
          <img
            src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&h=400&fit=crop&crop=center"
            alt="Background"
            className="w-full h-full object-cover"
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative z-10"
        >
          {isAuthenticated && user ? (
            <>
              <h1 className="text-3xl font-bold mb-2">
                Bienvenido, {user.nombre}!
              </h1>
              <p className="text-blue-100 text-lg">
                El simulador más avanzado para cotizaciones de seguros
                vehiculares en República Dominicana
              </p>
              <div className="flex items-center space-x-4 mt-6">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-300" />
                  <span className="text-sm">Más de 50 aseguradoras</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Award className="w-5 h-5 text-yellow-300" />
                  <span className="text-sm">Cotizaciones instantáneas</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="w-5 h-5 text-blue-300" />
                  <span className="text-sm">Soporte 24/7</span>
                </div>
              </div>
            </>
          ) : (
            <>
              <h1 className="text-3xl font-bold mb-2">
                Bienvenido a SeguroSim
              </h1>
              <p className="text-blue-100 text-lg">
                El simulador más avanzado para cotizaciones de seguros
                vehiculares en República Dominicana
              </p>
              <div className="flex items-center space-x-4 mt-6">
                <div className="flex items-center space-x-2">
                  <Lock className="w-5 h-5 text-orange-300" />
                  <span className="text-sm">Acceso restringido</span>
                </div>
                <div className="flex items-center space-x-2">
                  <LogIn className="w-5 h-5 text-blue-300" />
                  <span className="text-sm">Inicia sesión para continuar</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Shield className="w-5 h-5 text-green-300" />
                  <span className="text-sm">Funciones premium</span>
                </div>
              </div>
            </>
          )}
        </motion.div>
      </div>

      {/* Stats Grid - Solo para usuarios autenticados */}
      {isAuthenticated && user && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">
                    {stat.title}
                  </p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">
                    {stat.value}
                  </p>
                  <p className="text-sm text-green-600 mt-1">{stat.change}</p>
                </div>
                <div className={`${stat.bgColor} p-3 rounded-lg`}>
                  <stat.icon
                    className={`w-6 h-6 ${stat.color.replace("bg-", "text-")}`}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Mensaje para usuarios no autenticados */}
      {!isAuthenticated && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-gradient-to-r from-orange-50 to-red-50 border border-orange-200 rounded-xl p-8 mb-8"
        >
          <div className="text-center">
            <Lock className="w-16 h-16 text-orange-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              Acceso Restringido
            </h2>
            <p className="text-gray-600 mb-6">
              Para acceder a todas las funciones del simulador, incluyendo
              cotizaciones, gestión de planes y estadísticas, necesitas iniciar
              sesión con tu cuenta.
            </p>
            <div className="flex items-center justify-center space-x-4 text-sm text-gray-500">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>Cotizaciones personalizadas</span>
              </div>
              <div className="flex items-center space-x-2">
                <Shield className="w-4 h-4 text-blue-500" />
                <span>Gestión de planes</span>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="w-4 h-4 text-purple-500" />
                <span>Gestión de clientes</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Featured Images Section */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 mb-8">
        <h2 className="text-xl font-semibold text-gray-800 mb-6">
          Imágenes Destacadas
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative group overflow-hidden rounded-lg"
          >
            <img
              src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=250&fit=crop&crop=center"
              alt="Seguros de Vida"
              className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-4 left-4 text-white">
              <h3 className="font-semibold text-lg">Seguros de Vida</h3>
              <p className="text-sm opacity-90">
                Protección integral para tu familia
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="relative group overflow-hidden rounded-lg"
          >
            <img
              src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=250&fit=crop&crop=center"
              alt="Seguros Vehiculares"
              className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-4 left-4 text-white">
              <h3 className="font-semibold text-lg">Seguros Vehiculares</h3>
              <p className="text-sm opacity-90">
                Protección completa para tu vehículo
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="relative group overflow-hidden rounded-lg"
          >
            <img
              src="https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=250&fit=crop&crop=center"
              alt="Seguros de Hogar"
              className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-4 left-4 text-white">
              <h3 className="font-semibold text-lg">Seguros de Hogar</h3>
              <p className="text-sm opacity-90">
                Protege tu hogar y pertenencias
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main Content Grid - Solo para usuarios autenticados */}
      {isAuthenticated && user && (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Recent Activities */}
            <div className="lg:col-span-2 bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-800">
                  Actividad Reciente
                </h2>
                <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                  Ver todas
                </button>
              </div>
              <div className="space-y-4">
                {recentActivities.map((activity) => (
                  <div
                    key={activity.id}
                    className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg"
                  >
                    <div
                      className={`w-3 h-3 rounded-full ${
                        activity.status === "completed"
                          ? "bg-green-500"
                          : "bg-yellow-500"
                      }`}
                    />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-800">
                        {activity.message}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        {activity.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Top Plans */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-800">
                  Planes Destacados
                </h2>
                <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                  Ver todos
                </button>
              </div>
              <div className="space-y-4">
                {topPlans.map((plan) => (
                  <div
                    key={plan.name}
                    className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-gray-800">
                        {plan.name}
                      </h3>
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span className="text-sm font-medium">
                          {plan.rating}
                        </span>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{plan.company}</p>
                    <p className="text-lg font-bold text-blue-600 mb-3">
                      {plan.price}
                    </p>
                    <div className="space-y-1">
                      {plan.features.map((feature, index) => (
                        <div
                          key={index}
                          className="flex items-center space-x-2"
                        >
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          <span className="text-xs text-gray-600">
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <h2 className="text-xl font-semibold text-gray-800 mb-6">
              Acciones Rápidas
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <button className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-colors">
                <Car className="w-6 h-6 text-blue-600" />
                <div className="text-left">
                  <p className="font-medium text-gray-800">Nueva Cotización</p>
                  <p className="text-sm text-gray-500">Calcular prima</p>
                </div>
                <ArrowRight className="w-4 h-4 text-gray-400 ml-auto" />
              </button>

              <button className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-green-50 hover:border-green-300 transition-colors">
                <Shield className="w-6 h-6 text-green-600" />
                <div className="text-left">
                  <p className="font-medium text-gray-800">Gestionar Planes</p>
                  <p className="text-sm text-gray-500">Añadir/editar</p>
                </div>
                <ArrowRight className="w-4 h-4 text-gray-400 ml-auto" />
              </button>

              <button className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-purple-50 hover:border-purple-300 transition-colors">
                <Users className="w-6 h-6 text-purple-600" />
                <div className="text-left">
                  <p className="font-medium text-gray-800">Registrar Cliente</p>
                  <p className="text-sm text-gray-500">Nuevo cliente</p>
                </div>
                <ArrowRight className="w-4 h-4 text-gray-400 ml-auto" />
              </button>

              <button className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-orange-50 hover:border-orange-300 transition-colors">
                <Star className="w-6 h-6 text-orange-600" />
                <div className="text-left">
                  <p className="font-medium text-gray-800">Ver Reseñas</p>
                  <p className="text-sm text-gray-500">Opiniones clientes</p>
                </div>
                <ArrowRight className="w-4 h-4 text-gray-400 ml-auto" />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Dashboard;
