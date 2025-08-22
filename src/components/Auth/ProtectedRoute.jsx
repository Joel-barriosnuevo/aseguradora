import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";

const ProtectedRoute = ({ children }) => {
  const { user, isAuthenticated } = useAuth();

  // Si no está autenticado, redirigir al dashboard
  if (!isAuthenticated || !user) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
