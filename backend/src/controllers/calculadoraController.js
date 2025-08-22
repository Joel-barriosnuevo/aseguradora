const { validationResult } = require('express-validator');

// @desc    Calcular prima de seguro
// @route   POST /api/calculadora/premium
// @access  Public
const calcularPrima = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        message: 'Datos de entrada inválidos',
        errors: errors.array()
      });
    }

    const {
      tipoVehiculo,
      marca,
      modelo,
      año,
      valorAsegurado,
      tipoCobertura,
      edadConductor,
      historialConductor,
      usoVehiculo
    } = req.body;

    // Factores base por tipo de cobertura
    const factoresCobertura = {
      'Básica': 0.015,
      'Estándar': 0.025,
      'Completa': 0.035,
      'Premium': 0.045
    };

    // Factores por tipo de vehículo
    const factoresTipoVehiculo = {
      'Sedán': 1.0,
      'SUV': 1.15,
      'Pickup': 1.25,
      'Deportivo': 1.5,
      'Lujo': 1.8,
      'Comercial': 1.3
    };

    // Factores por edad del conductor
    const factoresEdad = {
      '18-25': 1.5,
      '26-35': 1.2,
      '36-50': 1.0,
      '51-65': 1.1,
      '65+': 1.3
    };

    // Factores por historial del conductor
    const factoresHistorial = {
      'Excelente': 0.8,
      'Bueno': 1.0,
      'Regular': 1.3,
      'Malo': 1.8
    };

    // Factores por uso del vehículo
    const factoresUso = {
      'Personal': 1.0,
      'Comercial': 1.4,
      'Transporte': 1.6
    };

    // Factor por antigüedad del vehículo
    const añoActual = new Date().getFullYear();
    const antiguedad = añoActual - año;
    let factorAntiguedad = 1.0;
    
    if (antiguedad <= 3) factorAntiguedad = 1.0;
    else if (antiguedad <= 5) factorAntiguedad = 0.9;
    else if (antiguedad <= 10) factorAntiguedad = 0.8;
    else factorAntiguedad = 0.7;

    // Cálculo de la prima base
    const factorCobertura = factoresCobertura[tipoCobertura] || 0.025;
    const factorTipo = factoresTipoVehiculo[tipoVehiculo] || 1.0;
    const factorEdad = factoresEdad[edadConductor] || 1.0;
    const factorHistorial = factoresHistorial[historialConductor] || 1.0;
    const factorUso = factoresUso[usoVehiculo] || 1.0;

    // Prima base = Valor asegurado × Factor de cobertura
    const primaBase = valorAsegurado * factorCobertura;

    // Prima final con todos los factores
    const primaFinal = primaBase * factorTipo * factorEdad * factorHistorial * factorUso * factorAntiguedad;

    // Cálculo de deducible
    const deducibles = {
      'Básica': valorAsegurado * 0.05,
      'Estándar': valorAsegurado * 0.03,
      'Completa': valorAsegurado * 0.02,
      'Premium': valorAsegurado * 0.01
    };

    const deducible = deducibles[tipoCobertura] || valorAsegurado * 0.03;

    // Desglose de costos
    const desglose = {
      primaBase: Math.round(primaBase),
      ajusteTipoVehiculo: Math.round(primaBase * (factorTipo - 1)),
      ajusteEdad: Math.round(primaBase * (factorEdad - 1)),
      ajusteHistorial: Math.round(primaBase * (factorHistorial - 1)),
      ajusteUso: Math.round(primaBase * (factorUso - 1)),
      ajusteAntiguedad: Math.round(primaBase * (factorAntiguedad - 1))
    };

    // Coberturas incluidas según el tipo
    const coberturas = {
      'Básica': [
        'Daños a terceros',
        'Responsabilidad civil',
        'Asistencia vial básica'
      ],
      'Estándar': [
        'Daños a terceros',
        'Responsabilidad civil',
        'Asistencia vial completa',
        'Robo parcial',
        'Daños por colisión'
      ],
      'Completa': [
        'Daños a terceros',
        'Responsabilidad civil',
        'Asistencia vial premium',
        'Robo total',
        'Daños por colisión',
        'Daños por eventos naturales',
        'Cristales'
      ],
      'Premium': [
        'Daños a terceros',
        'Responsabilidad civil',
        'Asistencia vial 24/7',
        'Robo total',
        'Daños por colisión',
        'Daños por eventos naturales',
        'Cristales',
        'Valet parking',
        'GPS incluido',
        'Cobertura internacional'
      ]
    };

    res.json({
      success: true,
      datos: {
        vehiculo: {
          tipo: tipoVehiculo,
          marca,
          modelo,
          año,
          valorAsegurado
        },
        cobertura: tipoCobertura,
        conductor: {
          edad: edadConductor,
          historial: historialConductor,
          uso: usoVehiculo
        }
      },
      calculo: {
        primaBase: Math.round(primaBase),
        primaFinal: Math.round(primaFinal),
        deducible: Math.round(deducible),
        desglose
      },
      coberturas: coberturas[tipoCobertura] || [],
      recomendaciones: generarRecomendaciones(tipoCobertura, primaFinal, valorAsegurado)
    });

  } catch (error) {
    console.error('Error calculando prima:', error);
    res.status(500).json({
      message: 'Error interno del servidor'
    });
  }
};

// Función para generar recomendaciones
const generarRecomendaciones = (tipoCobertura, primaFinal, valorAsegurado) => {
  const recomendaciones = [];

  if (tipoCobertura === 'Básica' && primaFinal > valorAsegurado * 0.04) {
    recomendaciones.push('Considera una cobertura Estándar para mejor protección');
  }

  if (valorAsegurado > 5000000) {
    recomendaciones.push('Para vehículos de alto valor, recomendamos cobertura Premium');
  }

  if (primaFinal < valorAsegurado * 0.015) {
    recomendaciones.push('¡Excelente precio! Esta es una oferta muy competitiva');
  }

  return recomendaciones;
};

// @desc    Obtener tipos de vehículos disponibles
// @route   GET /api/calculadora/tipos-vehiculo
// @access  Public
const getTiposVehiculo = async (req, res) => {
  try {
    const tipos = [
      { id: 'sedan', nombre: 'Sedán', descripcion: 'Automóvil de pasajeros estándar' },
      { id: 'suv', nombre: 'SUV', descripcion: 'Vehículo utilitario deportivo' },
      { id: 'pickup', nombre: 'Pickup', descripcion: 'Camioneta de carga' },
      { id: 'deportivo', nombre: 'Deportivo', descripcion: 'Automóvil de alto rendimiento' },
      { id: 'lujo', nombre: 'Lujo', descripcion: 'Automóvil de lujo premium' },
      { id: 'comercial', nombre: 'Comercial', descripcion: 'Vehículo para uso comercial' }
    ];

    res.json(tipos);
  } catch (error) {
    console.error('Error obteniendo tipos de vehículo:', error);
    res.status(500).json({
      message: 'Error interno del servidor'
    });
  }
};

// @desc    Obtener marcas populares
// @route   GET /api/calculadora/marcas
// @access  Public
const getMarcas = async (req, res) => {
  try {
    const marcas = [
      'Toyota', 'Honda', 'Nissan', 'Mazda', 'Mitsubishi',
      'Ford', 'Chevrolet', 'Dodge', 'Jeep', 'Chrysler',
      'BMW', 'Mercedes-Benz', 'Audi', 'Volkswagen', 'Volvo',
      'Hyundai', 'Kia', 'Subaru', 'Lexus', 'Acura',
      'Infiniti', 'Buick', 'Cadillac', 'Lincoln', 'Pontiac'
    ];

    res.json(marcas.sort());
  } catch (error) {
    console.error('Error obteniendo marcas:', error);
    res.status(500).json({
      message: 'Error interno del servidor'
    });
  }
};

module.exports = {
  calcularPrima,
  getTiposVehiculo,
  getMarcas
};
