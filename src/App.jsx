import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import { NotificationProvider } from "./contexts/NotificationContext";
import Layout from "./components/Layout/Layout";
import ProtectedRoute from "./components/Auth/ProtectedRoute";
import ToastContainer from "./components/Notifications/ToastNotification";
import Dashboard from "./pages/Dashboard";
import Aseguradoras from "./pages/Aseguradoras";
import Planes from "./pages/Planes";
import Calculadora from "./pages/Calculadora";
import Clientes from "./pages/Clientes";
import Cotizaciones from "./pages/Cotizaciones";
import Chat from "./pages/Chat";
import Reseñas from "./pages/Reseñas";
import Configuracion from "./pages/Configuracion";
import "./App.css";

function App() {
  return (
    <NotificationProvider>
      <AuthProvider>
        <Router>
          <Layout>
            <Routes>
              {/* Rutas públicas */}
              <Route path="/" element={<Dashboard />} />

              {/* Rutas protegidas - solo usuarios autenticados */}
              <Route
                path="/aseguradoras"
                element={
                  <ProtectedRoute>
                    <Aseguradoras />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/planes"
                element={
                  <ProtectedRoute>
                    <Planes />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/calculadora"
                element={
                  <ProtectedRoute>
                    <Calculadora />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/clientes"
                element={
                  <ProtectedRoute>
                    <Clientes />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/cotizaciones"
                element={
                  <ProtectedRoute>
                    <Cotizaciones />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/chat"
                element={
                  <ProtectedRoute>
                    <Chat />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/reseñas"
                element={
                  <ProtectedRoute>
                    <Reseñas />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/configuracion"
                element={
                  <ProtectedRoute>
                    <Configuracion />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </Layout>
          <ToastContainer />
        </Router>
      </AuthProvider>
    </NotificationProvider>
  );
}

export default App;
