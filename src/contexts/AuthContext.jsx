import { createContext, useContext, useState, useEffect } from "react";
import { authService, apiUtils } from "../services/api";
import { useNotifications } from "./NotificationContext";

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth debe ser usado dentro de un AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addNotification } = useNotifications();

  // Verificar si hay un usuario autenticado al cargar la aplicación
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = apiUtils.getToken();
        if (token) {
          const userData = await authService.getProfile();
          setUser(userData);
        }
      } catch (error) {
        console.error("Error verificando autenticación:", error);
        apiUtils.removeToken();
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  // Registrar usuario
  const register = async (userData) => {
    try {
      setError(null);
      const response = await authService.register(userData);

      // Guardar token y datos del usuario
      apiUtils.setToken(response.token);
      setUser(response.user);

      // Notificación de registro exitoso
      addNotification({
        type: "success",
        title: "Cuenta creada",
        message: `¡Bienvenido a SeguroSim, ${response.user.nombre}!`,
        icon: "user",
      });

      return response;
    } catch (error) {
      setError(error.message);
      throw error;
    }
  };

  // Iniciar sesión
  const login = async (credentials) => {
    try {
      setError(null);
      const response = await authService.login(credentials);

      // Guardar token y datos del usuario
      apiUtils.setToken(response.token);
      setUser(response.user);

      // Notificación de inicio de sesión exitoso
      addNotification({
        type: "success",
        title: "Sesión iniciada",
        message: `Bienvenido de vuelta, ${response.user.nombre}!`,
        icon: "user",
      });

      return response;
    } catch (error) {
      setError(error.message);
      throw error;
    }
  };

  // Cerrar sesión
  const logout = () => {
    const userName = user?.nombre || "Usuario";
    apiUtils.logout();
    setUser(null);
    setError(null);

    // Notificación de cierre de sesión
    addNotification({
      type: "info",
      title: "Sesión cerrada",
      message: `Hasta pronto, ${userName}!`,
      icon: "user",
    });
  };

  // Actualizar perfil
  const updateProfile = async (profileData) => {
    try {
      setError(null);
      const response = await authService.updateProfile(profileData);
      setUser(response.user);
      return response;
    } catch (error) {
      setError(error.message);
      throw error;
    }
  };

  // Cambiar contraseña
  const changePassword = async (passwordData) => {
    try {
      setError(null);
      const response = await authService.changePassword(passwordData);
      return response;
    } catch (error) {
      setError(error.message);
      throw error;
    }
  };

  // Limpiar error
  const clearError = () => {
    setError(null);
  };

  const value = {
    user,
    loading,
    error,
    isAuthenticated: !!user,
    register,
    login,
    logout,
    updateProfile,
    changePassword,
    clearError,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
