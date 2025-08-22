import React, { useState, useEffect } from "react";
import {
  Calculator,
  Car,
  DollarSign,
  Shield,
  TrendingUp,
  CheckCircle,
  AlertCircle,
  Info,
  Loader2,
  Star,
  Clock,
  MapPin,
} from "lucide-react";
import { motion } from "framer-motion";
import { calculadoraService } from "../services/api";

const Calculadora = () => {
  const [formData, setFormData] = useState({
    tipoVehiculo: "",
    marca: "",
    modelo: "",
    año: new Date().getFullYear(),
    valorAsegurado: 1500000,
    tipoCobertura: "Estándar",
    edadConductor: "26-35",
    historialConductor: "Bueno",
    usoVehiculo: "Personal",
  });

  const [resultado, setResultado] = useState(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [tiposVehiculo, setTiposVehiculo] = useState([]);
  const [marcas, setMarcas] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [tiposResponse, marcasResponse] = await Promise.all([
        calculadoraService.getTiposVehiculo(),
        calculadoraService.getMarcas(),
      ]);

      setTiposVehiculo(tiposResponse);
      setMarcas(marcasResponse);
    } catch (error) {
      console.error("Error cargando datos:", error);
      setError("Error al cargar los datos de la calculadora");
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const calcularPrima = async (e) => {
    e.preventDefault();
    setIsCalculating(true);
    setError(null);
    setResultado(null);

    try {
      const response = await calculadoraService.calcularPrima(formData);
      setResultado(response);
    } catch (error) {
      console.error("Error calculando prima:", error);
      setError(error.message || "Error al calcular la prima");
    } finally {
      setIsCalculating(false);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("es-DO", {
      style: "currency",
      currency: "DOP",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const tiposCobertura = [
    { value: "Básica", label: "Básica", desc: "Cobertura esencial" },
    { value: "Estándar", label: "Estándar", desc: "Cobertura balanceada" },
    { value: "Completa", label: "Completa", desc: "Cobertura amplia" },
    { value: "Premium", label: "Premium", desc: "Cobertura total" },
  ];

  const rangosEdad = [
    { value: "18-25", label: "18-25 años" },
    { value: "26-35", label: "26-35 años" },
    { value: "36-50", label: "36-50 años" },
    { value: "51-65", label: "51-65 años" },
    { value: "65+", label: "65+ años" },
  ];

  const historiales = [
    { value: "Excelente", label: "Excelente", desc: "Sin siniestros" },
    { value: "Bueno", label: "Bueno", desc: "1-2 siniestros menores" },
    { value: "Regular", label: "Regular", desc: "3-5 siniestros" },
    { value: "Malo", label: "Malo", desc: "Múltiples siniestros" },
  ];

  const usos = [
    { value: "Personal", label: "Personal" },
    { value: "Comercial", label: "Comercial" },
    { value: "Transporte", label: "Transporte" },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-600 to-red-600 rounded-xl p-8 text-white">
        <div className="flex items-center space-x-4 mb-4">
          <div className="bg-white bg-opacity-20 p-3 rounded-lg">
            <Calculator className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Calculadora de Primas</h1>
            <p className="text-orange-100">
              Plan Full Premium - HUMANO Seguros
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="flex items-center space-x-2">
            <CheckCircle className="w-4 h-4" />
            <span>Cálculo instantáneo</span>
          </div>
          <div className="flex items-center space-x-2">
            <Shield className="w-4 h-4" />
            <span>Cobertura completa</span>
          </div>
          <div className="flex items-center space-x-2">
            <TrendingUp className="w-4 h-4" />
            <span>Mejores precios</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Formulario */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
        >
          <h2 className="text-xl font-semibold text-gray-800 mb-6 flex items-center space-x-2">
            <Car className="w-5 h-5 text-orange-600" />
            <span>Datos del Vehículo</span>
          </h2>

          <form onSubmit={calcularPrima} className="space-y-6">
            {/* Tipo de Vehículo */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tipo de Vehículo *
              </label>
              <select
                name="tipoVehiculo"
                value={formData.tipoVehiculo}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              >
                <option value="">Seleccionar tipo</option>
                {tiposVehiculo.map((tipo) => (
                  <option key={tipo.id} value={tipo.nombre}>
                    {tipo.nombre} - {tipo.descripcion}
                  </option>
                ))}
              </select>
            </div>

            {/* Marca y Modelo */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Marca *
                </label>
                <select
                  name="marca"
                  value={formData.marca}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                >
                  <option value="">Seleccionar marca</option>
                  {marcas.map((marca) => (
                    <option key={marca} value={marca}>
                      {marca}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Modelo *
                </label>
                <input
                  type="text"
                  name="modelo"
                  value={formData.modelo}
                  onChange={handleInputChange}
                  required
                  placeholder="Ej: Corolla"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Año y Valor */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Año del Vehículo *
                </label>
                <input
                  type="number"
                  name="año"
                  value={formData.año}
                  onChange={handleInputChange}
                  required
                  min="1990"
                  max={new Date().getFullYear() + 1}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Valor Asegurado (RD$) *
                </label>
                <input
                  type="number"
                  name="valorAsegurado"
                  value={formData.valorAsegurado}
                  onChange={handleInputChange}
                  required
                  min="100000"
                  max="100000000"
                  step="10000"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Cobertura */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tipo de Cobertura *
              </label>
              <select
                name="tipoCobertura"
                value={formData.tipoCobertura}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              >
                {tiposCobertura.map((tipo) => (
                  <option key={tipo.value} value={tipo.value}>
                    {tipo.label} - {tipo.desc}
                  </option>
                ))}
              </select>
            </div>

            {/* Datos del Conductor */}
            <div className="border-t pt-6">
              <h3 className="text-lg font-medium text-gray-800 mb-4 flex items-center space-x-2">
                <Shield className="w-5 h-5 text-blue-600" />
                <span>Datos del Conductor</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Rango de Edad *
                  </label>
                  <select
                    name="edadConductor"
                    value={formData.edadConductor}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  >
                    {rangosEdad.map((rango) => (
                      <option key={rango.value} value={rango.value}>
                        {rango.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Historial *
                  </label>
                  <select
                    name="historialConductor"
                    value={formData.historialConductor}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  >
                    {historiales.map((historial) => (
                      <option key={historial.value} value={historial.value}>
                        {historial.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Uso del Vehículo *
                  </label>
                  <select
                    name="usoVehiculo"
                    value={formData.usoVehiculo}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  >
                    {usos.map((uso) => (
                      <option key={uso.value} value={uso.value}>
                        {uso.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Botón de cálculo */}
            <button
              type="submit"
              disabled={isCalculating}
              className="w-full bg-gradient-to-r from-orange-600 to-red-600 text-white py-4 rounded-lg font-semibold hover:from-orange-700 hover:to-red-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              {isCalculating ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Calculando...</span>
                </>
              ) : (
                <>
                  <Calculator className="w-5 h-5" />
                  <span>Calcular Prima</span>
                </>
              )}
            </button>
          </form>
        </motion.div>

        {/* Resultados */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-6">
              <div className="flex items-center space-x-3">
                <AlertCircle className="w-6 h-6 text-red-600" />
                <div>
                  <h3 className="font-medium text-red-800">
                    Error en el cálculo
                  </h3>
                  <p className="text-red-600">{error}</p>
                </div>
              </div>
            </div>
          )}

          {resultado && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-6 flex items-center space-x-2">
                <DollarSign className="w-5 h-5 text-green-600" />
                <span>Resultado del Cálculo</span>
              </h2>

              {/* Prima Total */}
              <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl p-6 text-white mb-6">
                <div className="text-center">
                  <p className="text-green-100 mb-2">Prima Anual</p>
                  <p className="text-4xl font-bold">
                    {formatCurrency(resultado.calculo.primaFinal)}
                  </p>
                  <p className="text-green-100 mt-2">
                    {formatCurrency(
                      Math.round(resultado.calculo.primaFinal / 12)
                    )}{" "}
                    / mes
                  </p>
                </div>
              </div>

              {/* Detalles */}
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-600">Prima Base</p>
                    <p className="text-lg font-semibold text-gray-800">
                      {formatCurrency(resultado.calculo.primaBase)}
                    </p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-600">Deducible</p>
                    <p className="text-lg font-semibold text-gray-800">
                      {formatCurrency(resultado.calculo.deducible)}
                    </p>
                  </div>
                </div>

                {/* Coberturas */}
                <div className="bg-blue-50 rounded-lg p-4">
                  <h4 className="font-medium text-blue-800 mb-3 flex items-center space-x-2">
                    <Shield className="w-4 h-4" />
                    <span>Coberturas Incluidas</span>
                  </h4>
                  <div className="grid grid-cols-1 gap-2">
                    {resultado.coberturas.map((cobertura, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-blue-600" />
                        <span className="text-sm text-blue-700">
                          {cobertura}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recomendaciones */}
                {resultado.recomendaciones.length > 0 && (
                  <div className="bg-yellow-50 rounded-lg p-4">
                    <h4 className="font-medium text-yellow-800 mb-3 flex items-center space-x-2">
                      <Info className="w-4 h-4" />
                      <span>Recomendaciones</span>
                    </h4>
                    <div className="space-y-2">
                      {resultado.recomendaciones.map((recomendacion, index) => (
                        <div key={index} className="flex items-start space-x-2">
                          <Star className="w-4 h-4 text-yellow-600 mt-0.5" />
                          <span className="text-sm text-yellow-700">
                            {recomendacion}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Botón de contacto */}
                <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2">
                  <MapPin className="w-4 h-4" />
                  <span>Contactar Agente</span>
                </button>
              </div>
            </div>
          )}

          {/* Información adicional */}
          <div className="bg-gray-50 rounded-xl p-6">
            <h3 className="font-medium text-gray-800 mb-4 flex items-center space-x-2">
              <Info className="w-5 h-5 text-gray-600" />
              <span>Información Importante</span>
            </h3>
            <div className="space-y-3 text-sm text-gray-600">
              <div className="flex items-start space-x-2">
                <Clock className="w-4 h-4 mt-0.5" />
                <span>
                  Los cálculos son estimados y pueden variar según la evaluación
                  final
                </span>
              </div>
              <div className="flex items-start space-x-2">
                <Shield className="w-4 h-4 mt-0.5" />
                <span>Todas las pólizas incluyen asistencia vial básica</span>
              </div>
              <div className="flex items-start space-x-2">
                <CheckCircle className="w-4 h-4 mt-0.5" />
                <span>Cotización válida por 30 días</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Calculadora;
