import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import Dashboard from './pages/Dashboard';
import Aseguradoras from './pages/Aseguradoras';
import Planes from './pages/Planes';
import Calculadora from './pages/Calculadora';
import Clientes from './pages/Clientes';
import Cotizaciones from './pages/Cotizaciones';
import Chat from './pages/Chat';
import Reseñas from './pages/Reseñas';
import Configuracion from './pages/Configuracion';
import './App.css';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/aseguradoras" element={<Aseguradoras />} />
          <Route path="/planes" element={<Planes />} />
          <Route path="/calculadora" element={<Calculadora />} />
          <Route path="/clientes" element={<Clientes />} />
          <Route path="/cotizaciones" element={<Cotizaciones />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/reseñas" element={<Reseñas />} />
          <Route path="/configuracion" element={<Configuracion />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
