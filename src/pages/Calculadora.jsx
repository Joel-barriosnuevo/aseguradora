import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import {
  Calculator,
  Car,
  DollarSign,
  Shield,
  TrendingUp,
  CheckCircle,
  AlertCircle,
  Info,
} from "lucide-react";
import { motion } from "framer-motion";

const schema = yup.object({
  añoVehiculo: yup
    .number()
    .required("El año del vehículo es requerido")
    .min(1990, "Año mínimo 1990")
    .max(2025, "Año máximo 2025"),
  valorAsegurado: yup
    .number()
    .required("El valor asegurado es requerido")
    .min(100000, "Valor mínimo RD$ 100,000")
    .max(10000000, "Valor máximo RD$ 10,000,000"),
  tipoVehiculo: yup.string().required("El tipo de vehículo es requerido"),
  marcaModelo: yup.string().required("La marca y modelo es requerida"),
  usoVehiculo: yup.string().required("El uso del vehículo es requerido"),
  antiguedadLicencia: yup
    .number()
    .required("La antigüedad de la licencia es requerida")
    .min(0, "Mínimo 0 años")
    .max(50, "Máximo 50 años"),
  historialSiniestros: yup
    .string()
    .required("El historial de siniestros es requerido"),
  coberturaAdicional: yup.array().of(yup.string()),
});

const Calculadora = () => {
  const [resultado, setResultado] = useState(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      añoVehiculo: 2025,
      valorAsegurado: 1500000,
      tipoVehiculo: "",
      marcaModelo: "",
      usoVehiculo: "",
      antiguedadLicencia: 5,
      historialSiniestros: "sin_siniestros",
      coberturaAdicional: [],
    },
  });

  const watchedValues = watch();

  const tiposVehiculo = [
    { value: "sedan", label: "Sedán", factor: 1.0 },
    { value: "suv", label: "SUV", factor: 1.2 },
    { value: "pickup", label: "Pickup", factor: 1.1 },
    { value: "hatchback", label: "Hatchback", factor: 0.9 },
    { value: "camioneta", label: "Camioneta", factor: 1.3 },
    { value: "deportivo", label: "Deportivo", factor: 1.5 },
  ];

  const usosVehiculo = [
    { value: "personal", label: "Uso Personal", factor: 1.0 },
    { value: "comercial", label: "Uso Comercial", factor: 1.4 },
    { value: "transporte", label: "Transporte", factor: 1.6 },
    { value: "turismo", label: "Turismo", factor: 1.2 },
  ];

  const coberturasAdicionales = [
    { value: "asistencia_vial", label: "Asistencia Vial 24/7", costo: 0.05 },
    { value: "valet_parking", label: "Valet Parking", costo: 0.03 },
    { value: "cristales", label: "Cobertura de Cristales", costo: 0.02 },
    { value: "equipaje", label: "Cobertura de Equipaje", costo: 0.01 },
    { value: "mecanico", label: "Asistencia Mecánica", costo: 0.04 },
  ];

  const calcularPrima = (data) => {
    setIsCalculating(true);

    // Simular cálculo
    setTimeout(() => {
      const tipoVehiculo = tiposVehiculo.find(
        (t) => t.value === data.tipoVehiculo
      );
      const usoVehiculo = usosVehiculo.find(
        (u) => u.value === data.usoVehiculo
      );

      // Factor base por valor asegurado (0.8% - 1.2%)
      const factorBase = 0.01;

      // Factor por antigüedad del vehículo
      const antiguedadVehiculo = 2025 - data.añoVehiculo;
      const factorAntiguedad = Math.max(0.7, 1 - antiguedadVehiculo * 0.02);

      // Factor por antigüedad de licencia
      const factorLicencia = Math.min(1.2, 1 + data.antiguedadLicencia * 0.02);

      // Factor por historial de siniestros
      const factorSiniestros = {
        sin_siniestros: 0.8,
        "1_siniestro": 1.0,
        "2_siniestros": 1.3,
        "3_o_mas": 1.6,
      }[data.historialSiniestros];

      // Cálculo de prima base
      let primaBase =
        data.valorAsegurado *
        factorBase *
        tipoVehiculo.factor *
        usoVehiculo.factor *
        factorAntiguedad *
        factorLicencia *
        factorSiniestros;

      // Coberturas adicionales
      let costoAdicional = 0;
      data.coberturaAdicional.forEach((cobertura) => {
        const coberturaInfo = coberturasAdicionales.find(
          (c) => c.value === cobertura
        );
        if (coberturaInfo) {
          costoAdicional += primaBase * coberturaInfo.costo;
        }
      });

      const primaTotal = primaBase + costoAdicional;

      setResultado({
        primaBase: primaBase,
        costoAdicional: costoAdicional,
        primaTotal: primaTotal,
        desglose: {
          valorAsegurado: data.valorAsegurado,
          factorBase: factorBase,
          factorTipoVehiculo: tipoVehiculo.factor,
          factorUso: usoVehiculo.factor,
          factorAntiguedad: factorAntiguedad,
          factorLicencia: factorLicencia,
          factorSiniestros: factorSiniestros,
        },
      });

      setIsCalculating(false);
    }, 2000);
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("es-DO", {
      style: "currency",
      currency: "DOP",
      minimumFractionDigits: 0,
    }).format(amount);
  };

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
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">
            Información del Vehículo
          </h2>

          <form onSubmit={handleSubmit(calcularPrima)} className="space-y-6">
            {/* Año del Vehículo */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Año del Vehículo *
              </label>
              <input
                type="number"
                {...register("añoVehiculo")}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent ${
                  errors.añoVehiculo ? "border-red-500" : "border-gray-300"
                }`}
                placeholder="Ej: 2025"
              />
              {errors.añoVehiculo && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.añoVehiculo.message}
                </p>
              )}
            </div>

            {/* Valor Asegurado */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Valor Asegurado (RD$) *
              </label>
              <input
                type="number"
                {...register("valorAsegurado")}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent ${
                  errors.valorAsegurado ? "border-red-500" : "border-gray-300"
                }`}
                placeholder="Ej: 1500000"
              />
              {errors.valorAsegurado && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.valorAsegurado.message}
                </p>
              )}
            </div>

            {/* Tipo de Vehículo */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tipo de Vehículo *
              </label>
              <select
                {...register("tipoVehiculo")}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent ${
                  errors.tipoVehiculo ? "border-red-500" : "border-gray-300"
                }`}
              >
                <option value="">Seleccionar...</option>
                {tiposVehiculo.map((tipo) => (
                  <option key={tipo.value} value={tipo.value}>
                    {tipo.label}
                  </option>
                ))}
              </select>
              {errors.tipoVehiculo && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.tipoVehiculo.message}
                </p>
              )}
            </div>

            {/* Marca y Modelo */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Marca y Modelo *
              </label>
              <input
                type="text"
                {...register("marcaModelo")}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent ${
                  errors.marcaModelo ? "border-red-500" : "border-gray-300"
                }`}
                placeholder="Ej: Toyota Corolla"
              />
              {errors.marcaModelo && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.marcaModelo.message}
                </p>
              )}
            </div>

            {/* Uso del Vehículo */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Uso del Vehículo *
              </label>
              <select
                {...register("usoVehiculo")}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent ${
                  errors.usoVehiculo ? "border-red-500" : "border-gray-300"
                }`}
              >
                <option value="">Seleccionar...</option>
                {usosVehiculo.map((uso) => (
                  <option key={uso.value} value={uso.value}>
                    {uso.label}
                  </option>
                ))}
              </select>
              {errors.usoVehiculo && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.usoVehiculo.message}
                </p>
              )}
            </div>

            {/* Antigüedad de Licencia */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Antigüedad de Licencia (años) *
              </label>
              <input
                type="number"
                {...register("antiguedadLicencia")}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent ${
                  errors.antiguedadLicencia
                    ? "border-red-500"
                    : "border-gray-300"
                }`}
                placeholder="Ej: 5"
              />
              {errors.antiguedadLicencia && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.antiguedadLicencia.message}
                </p>
              )}
            </div>

            {/* Historial de Siniestros */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Historial de Siniestros *
              </label>
              <select
                {...register("historialSiniestros")}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent ${
                  errors.historialSiniestros
                    ? "border-red-500"
                    : "border-gray-300"
                }`}
              >
                <option value="sin_siniestros">Sin siniestros</option>
                <option value="1_siniestro">1 siniestro</option>
                <option value="2_siniestros">2 siniestros</option>
                <option value="3_o_mas">3 o más siniestros</option>
              </select>
              {errors.historialSiniestros && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.historialSiniestros.message}
                </p>
              )}
            </div>

            {/* Coberturas Adicionales */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Coberturas Adicionales
              </label>
              <div className="space-y-2">
                {coberturasAdicionales.map((cobertura) => (
                  <label
                    key={cobertura.value}
                    className="flex items-center space-x-3"
                  >
                    <input
                      type="checkbox"
                      value={cobertura.value}
                      {...register("coberturaAdicional")}
                      className="w-4 h-4 text-orange-600 border-gray-300 rounded focus:ring-orange-500"
                    />
                    <span className="text-sm text-gray-700">
                      {cobertura.label}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Botón Calcular */}
            <button
              type="submit"
              disabled={isCalculating}
              className="w-full bg-gradient-to-r from-orange-600 to-red-600 text-white py-4 px-6 rounded-lg font-semibold hover:from-orange-700 hover:to-red-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isCalculating ? (
                <div className="flex items-center justify-center space-x-2">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  <span>Calculando...</span>
                </div>
              ) : (
                <div className="flex items-center justify-center space-x-2">
                  <Calculator className="w-5 h-5" />
                  <span>Calcular Prima</span>
                </div>
              )}
            </button>
          </form>
        </div>

        {/* Resultados */}
        <div className="space-y-6">
          {resultado ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
            >
              <h2 className="text-xl font-semibold text-gray-800 mb-6">
                Resultado del Cálculo
              </h2>

              <div className="space-y-4">
                <div className="bg-gradient-to-r from-green-50 to-blue-50 p-4 rounded-lg">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-600">
                      Prima Total Anual
                    </span>
                    <span className="text-2xl font-bold text-green-600">
                      {formatCurrency(resultado.primaTotal)}
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Prima Base:</span>
                    <span className="font-medium">
                      {formatCurrency(resultado.primaBase)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">
                      Coberturas Adicionales:
                    </span>
                    <span className="font-medium">
                      {formatCurrency(resultado.costoAdicional)}
                    </span>
                  </div>
                  <hr />
                  <div className="flex justify-between text-sm font-semibold">
                    <span>Total:</span>
                    <span className="text-green-600">
                      {formatCurrency(resultado.primaTotal)}
                    </span>
                  </div>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="flex items-start space-x-3">
                    <Info className="w-5 h-5 text-blue-600 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-blue-800 mb-2">
                        Información Importante
                      </h4>
                      <ul className="text-sm text-blue-700 space-y-1">
                        <li>• La prima se calcula anualmente</li>
                        <li>• Incluye cobertura de responsabilidad civil</li>
                        <li>• Deducible aplicable según el plan</li>
                        <li>• Válido por 30 días</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="flex space-x-3">
                  <button className="flex-1 bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                    Generar Cotización
                  </button>
                  <button className="flex-1 bg-gray-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-gray-700 transition-colors">
                    Descargar PDF
                  </button>
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="text-center py-12">
                <Calculator className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-600 mb-2">
                  Calculadora de Primas
                </h3>
                <p className="text-sm text-gray-500">
                  Completa el formulario para calcular la prima de tu seguro
                  vehicular
                </p>
              </div>
            </div>
          )}

          {/* Información Adicional */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Factores que Afectan tu Prima
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Año del vehículo:</span>
                <span className="font-medium">
                  {watchedValues.añoVehiculo || "No especificado"}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Tipo de vehículo:</span>
                <span className="font-medium">
                  {tiposVehiculo.find(
                    (t) => t.value === watchedValues.tipoVehiculo
                  )?.label || "No seleccionado"}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Uso del vehículo:</span>
                <span className="font-medium">
                  {usosVehiculo.find(
                    (u) => u.value === watchedValues.usoVehiculo
                  )?.label || "No seleccionado"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Calculadora;
