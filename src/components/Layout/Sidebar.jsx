import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Home,
  Shield,
  Calculator,
  Users,
  FileText,
  MessageCircle,
  Settings,
  Star,
  Building2,
  LogIn,
} from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";

const Sidebar = () => {
  const location = useLocation();
  const { user, isAuthenticated } = useAuth();

  // Menú para usuarios no autenticados (solo dashboard)
  const publicMenuItems = [
    { path: "/", icon: Home, label: "Dashboard", color: "text-blue-600" },
  ];

  // Menú completo para usuarios autenticados
  const privateMenuItems = [
    { path: "/", icon: Home, label: "Dashboard", color: "text-blue-600" },
    {
      path: "/aseguradoras",
      icon: Building2,
      label: "Aseguradoras",
      color: "text-green-600",
    },
    {
      path: "/planes",
      icon: Shield,
      label: "Planes",
      color: "text-purple-600",
    },
    {
      path: "/calculadora",
      icon: Calculator,
      label: "Calculadora",
      color: "text-orange-600",
    },
    {
      path: "/clientes",
      icon: Users,
      label: "Clientes",
      color: "text-indigo-600",
    },
    {
      path: "/cotizaciones",
      icon: FileText,
      label: "Cotizaciones",
      color: "text-red-600",
    },
    {
      path: "/chat",
      icon: MessageCircle,
      label: "Asistente IA",
      color: "text-teal-600",
    },
    {
      path: "/reseñas",
      icon: Star,
      label: "Reseñas",
      color: "text-yellow-600",
    },
    {
      path: "/configuracion",
      icon: Settings,
      label: "Configuración",
      color: "text-gray-600",
    },
  ];

  const menuItems =
    isAuthenticated && user ? privateMenuItems : publicMenuItems;

  return (
    <div className="bg-white shadow-lg h-screen w-64 fixed left-0 top-0 z-50">
      <div className="p-6">
        <div className="flex items-center space-x-3 mb-8">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-800">SeguroSim</h1>
            <p className="text-xs text-gray-500">Simulador Profesional</p>
          </div>
        </div>

        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                  isActive
                    ? "bg-gradient-to-r from-blue-50 to-purple-50 border-l-4 border-blue-500 text-blue-700"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                }`}
              >
                <Icon
                  className={`w-5 h-5 ${
                    isActive ? item.color : "text-gray-400"
                  }`}
                />
                <span className="font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Sección de soporte solo para usuarios autenticados */}
      {isAuthenticated && user && (
        <div className="absolute bottom-6 left-6 right-6">
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4">
            <h3 className="text-sm font-semibold text-gray-800 mb-2">
              Soporte 24/7
            </h3>
            <p className="text-xs text-gray-600 mb-3">
              ¿Necesitas ayuda? Nuestro asistente IA está disponible
            </p>
            <Link
              to="/chat"
              className="bg-blue-600 text-white text-xs px-3 py-2 rounded-lg hover:bg-blue-700 transition-colors inline-block"
            >
              Chatear ahora
            </Link>
          </div>
        </div>
      )}

      {/* Mensaje para usuarios no autenticados */}
      {!isAuthenticated && (
        <div className="absolute bottom-6 left-6 right-6">
          <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-lg p-4 border border-orange-200">
            <h3 className="text-sm font-semibold text-gray-800 mb-2">
              Acceso Restringido
            </h3>
            <p className="text-xs text-gray-600 mb-3">
              Inicia sesión para acceder a todas las funciones
            </p>
            <div className="flex items-center space-x-2 text-xs text-orange-600">
              <LogIn className="w-3 h-3" />
              <span>Inicia sesión desde el menú superior</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Sidebar;
