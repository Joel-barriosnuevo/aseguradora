const { validationResult } = require('express-validator');

// Configuración de OpenAI (solo si está disponible)
let OpenAI;
try {
  OpenAI = require('openai');
} catch (error) {
  console.log('OpenAI no está instalado. Ejecuta: npm install openai');
}

// @desc    Enviar mensaje al chatbot
// @route   POST /api/chat/message
// @access  Public
const sendMessage = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        message: 'Datos de entrada inválidos',
        errors: errors.array()
      });
    }

    const { message, userId } = req.body;

    // Respuestas predefinidas para casos comunes
    const respuestasPredefinidas = {
      'hola': {
        text: '¡Hola! Soy el asistente virtual de SeguroSim. ¿En qué puedo ayudarte hoy? Puedo ayudarte con información sobre seguros, calcular primas, o guiarte por nuestro sitio web.',
        suggestions: ['Calcular prima', 'Ver planes', 'Información de seguros', 'Contactar agente']
      },
             'calcular prima': {
         text: '¡Perfecto! Te voy a llevar directamente a la calculadora de primas donde podrás ingresar los datos de tu vehículo y obtener una cotización personalizada.',
         suggestions: ['Ir a calculadora', 'Tipos de cobertura', 'Documentos necesarios']
       },
             'planes': {
         text: 'Tenemos una amplia variedad de planes de seguros. Te voy a mostrar todos los planes disponibles, incluyendo seguros de auto, hogar, vida, salud y más.',
         suggestions: ['Ver planes', 'Ver planes de auto', 'Ver planes de hogar', 'Ver planes de vida']
       },
             'aseguradoras': {
         text: 'Trabajamos con las mejores aseguradoras del país. Te voy a mostrar información detallada de cada aseguradora con la que trabajamos.',
         suggestions: ['Ver aseguradoras', 'Comparar aseguradoras', 'Contactar aseguradora']
       },
      'contacto': {
        text: 'Para contactar a un agente, puedes usar el botón "Contactar Agente" en cualquier página, o llamarnos al +1 (809) 565-9595. También puedes enviarnos un email a info@segurosim.com',
        suggestions: ['Llamar ahora', 'Enviar email', 'Chat en vivo']
      },
      'documentos': {
        text: 'Los documentos necesarios varían según el tipo de seguro. Para seguros de auto necesitas: licencia de conducir, matrícula del vehículo, y cédula de identidad. ¿Qué tipo de seguro te interesa?',
        suggestions: ['Seguro de auto', 'Seguro de hogar', 'Seguro de vida', 'Seguro de salud']
      },
      'precio': {
        text: 'Los precios varían según múltiples factores como el tipo de cobertura, valor asegurado, historial del conductor, etc. Te recomiendo usar nuestra calculadora para obtener una cotización personalizada.',
        suggestions: ['Usar calculadora', 'Ver planes', 'Contactar agente']
      },
             'cobertura': {
         text: 'Ofrecemos diferentes tipos de cobertura: Básica, Estándar, Completa y Premium. Cada una incluye diferentes niveles de protección. ¿Te gustaría que te explique las diferencias?',
         suggestions: ['Tipos de cobertura', 'Ver planes', 'Comparar coberturas']
       },
       'prima': {
         text: 'La prima de seguro se calcula considerando varios factores: 🚗 **Tipo de vehículo** (marca, modelo, año) 💰 **Valor asegurado** (valor comercial del vehículo) 👤 **Edad del conductor** (conductores jóvenes pagan más) 📊 **Historial de manejo** (accidentes, multas) 🏠 **Ubicación** (zona de riesgo) 🛡️ **Tipo de cobertura** (básica, completa, premium) 📈 **Uso del vehículo** (personal, comercial) ¿Te gustaría calcular tu prima personalizada?',
         suggestions: ['Ir a calculadora', 'Tipos de cobertura', 'Factores de riesgo', 'Ver planes']
       }
    };

    // Buscar respuesta predefinida
    const mensajeLower = message.toLowerCase();
    let respuesta = null;

         // Palabras clave más específicas para diferentes consultas
     if (mensajeLower.includes('que define') || mensajeLower.includes('factores') || mensajeLower.includes('cómo se calcula')) {
       respuesta = {
         text: 'Los factores que definen el resultado de la prima son: 🚗 **Características del vehículo**: Marca, modelo, año, valor comercial 👤 **Perfil del conductor**: Edad, experiencia, historial de manejo 📊 **Historial de siniestros**: Accidentes previos, multas, reclamaciones 🏠 **Ubicación geográfica**: Zona de riesgo, índice de robos 🛡️ **Tipo de cobertura**: Básica, completa, premium con diferentes límites 📈 **Uso del vehículo**: Personal, comercial, transporte 🕒 **Deducible elegido**: Mayor deducible = menor prima 💰 **Valor asegurado**: Valor real del vehículo en el mercado ¿Te gustaría que calculemos tu prima considerando estos factores?',
         suggestions: ['Ir a calculadora', 'Tipos de cobertura', 'Factores de riesgo', 'Ver planes']
       };
     } else if (mensajeLower.includes('información') || mensajeLower.includes('info') || mensajeLower.includes('servicios')) {
      respuesta = {
        text: 'En SeguroSim ofrecemos una amplia gama de servicios de seguros: 🚗 Seguros de Auto (Básico, Estándar, Completo, Premium) 🏠 Seguros de Hogar (Protección contra robos, desastres naturales) 💙 Seguros de Vida (Protección familiar, ahorro) 🏥 Seguros de Salud (Cobertura médica integral) 🏢 Seguros Empresariales (Protección para empresas) ¿Qué tipo de seguro te interesa más?',
        suggestions: ['Seguro de auto', 'Seguro de hogar', 'Seguro de vida', 'Seguro de salud', 'Seguro empresarial']
      };
         } else if (mensajeLower.includes('seguro de auto') || mensajeLower.includes('auto') || mensajeLower.includes('vehículo')) {
       respuesta = {
         text: '🚗 Nuestros seguros de auto incluyen: • Cobertura de responsabilidad civil • Daños a terceros • Robo total y parcial • Daños por colisión • Asistencia vial 24/7 • Cobertura de cristales • Valet parking (opcional) Los precios varían según el tipo de cobertura y características del vehículo. ¿Te gustaría calcular una cotización?',
         suggestions: ['Ir a calculadora', 'Ver planes de auto', 'Tipos de cobertura', 'Documentos necesarios']
       };
         } else if (mensajeLower.includes('seguro de hogar') || mensajeLower.includes('hogar') || mensajeLower.includes('casa')) {
       respuesta = {
         text: '🏠 Nuestros seguros de hogar protegen: • Daños por desastres naturales • Robo y hurto • Daños por agua • Incendio • Responsabilidad civil • Contenido del hogar • Estructura de la vivienda ¿Te gustaría conocer más detalles o calcular una cotización?',
         suggestions: ['Ir a calculadora', 'Ver planes de hogar', 'Coberturas incluidas', 'Contactar agente']
       };
         } else if (mensajeLower.includes('seguro de vida') || mensajeLower.includes('vida')) {
       respuesta = {
         text: '💙 Nuestros seguros de vida ofrecen: • Protección financiera para tu familia • Cobertura por muerte natural y accidental • Beneficios por invalidez • Ahorro programado • Flexibilidad en pagos • Cobertura adicional para enfermedades críticas ¿Te gustaría conocer más detalles?',
         suggestions: ['Ver planes de vida', 'Ir a calculadora', 'Coberturas incluidas', 'Contactar agente']
       };
         } else if (mensajeLower.includes('seguro de salud') || mensajeLower.includes('salud') || mensajeLower.includes('médico')) {
       respuesta = {
         text: '🏥 Nuestros seguros de salud incluyen: • Cobertura médica integral • Consultas médicas • Hospitalización • Medicamentos • Exámenes de laboratorio • Cirugías • Atención de emergencias • Medicina preventiva ¿Te gustaría conocer más detalles?',
         suggestions: ['Ver planes de salud', 'Ir a calculadora', 'Coberturas incluidas', 'Contactar agente']
       };
     } else if (mensajeLower.includes('deducible') || mensajeLower.includes('franquicia')) {
       respuesta = {
         text: 'El deducible es la cantidad que pagas antes de que el seguro cubra los daños. 💰 **Deducible bajo** (RD$ 5,000): Prima más alta, menos gasto en siniestros 💰 **Deducible medio** (RD$ 10,000): Prima moderada, equilibrio costo-beneficio 💰 **Deducible alto** (RD$ 25,000): Prima más baja, mayor responsabilidad en siniestros ¿Qué tipo de deducible prefieres?',
         suggestions: ['Ir a calculadora', 'Tipos de cobertura', 'Ver planes', 'Contactar agente']
       };
     } else if (mensajeLower.includes('cobertura completa') || mensajeLower.includes('cobertura premium')) {
       respuesta = {
         text: '🛡️ **Cobertura Completa/Premium** incluye: • Daños por colisión • Robo total y parcial • Daños por fenómenos naturales • Responsabilidad civil ampliada • Asistencia vial 24/7 • Cobertura de cristales • Valet parking • Cobertura de equipos electrónicos • Extensión de cobertura a otros conductores ¿Te gustaría conocer los precios?',
         suggestions: ['Ir a calculadora', 'Ver planes', 'Comparar coberturas', 'Contactar agente']
       };
    } else {
      for (const [palabraClave, respuestaPredefinida] of Object.entries(respuestasPredefinidas)) {
        if (mensajeLower.includes(palabraClave)) {
          respuesta = respuestaPredefinida;
          break;
        }
      }
    }

    // Usar IA real para consultas más complejas o específicas
    if (mensajeLower.includes('cómo') || mensajeLower.includes('como') || mensajeLower.includes('qué') || mensajeLower.includes('que') || mensajeLower.includes('cuál') || mensajeLower.includes('cual') || mensajeLower.includes('dónde') || mensajeLower.includes('donde') || mensajeLower.includes('cuándo') || mensajeLower.includes('cuando') || mensajeLower.includes('por qué') || mensajeLower.includes('porque') || mensajeLower.includes('explica') || mensajeLower.includes('detalle') || mensajeLower.includes('diferencias') || mensajeLower.includes('comparar') || mensajeLower.includes('recomienda') || mensajeLower.includes('sugiere')) {
      console.log('Usando IA real para consulta compleja:', message);
      respuesta = await generarRespuestaIA(message);
    } else if (!respuesta) {
      // Si no hay respuesta predefinida, usar IA
      respuesta = await generarRespuestaIA(message);
    }

    // Guardar el mensaje en el historial (opcional)
    // await guardarMensaje(userId, message, respuesta.text);

    res.json({
      success: true,
      message: respuesta.text,
      suggestions: respuesta.suggestions || [],
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('Error en chat:', error);
    res.status(500).json({
      message: 'Error interno del servidor'
    });
  }
};

// Función para generar respuesta con IA
const generarRespuestaIA = async (message) => {
  try {
    // Verificar si OpenAI está configurado
    if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'tu_api_key_de_openai_aqui') {
      console.log('OpenAI no configurado, usando respuestas predefinidas');
      return generarRespuestaPredefinida(message);
    }

    // Usar OpenAI real
    const OpenAI = require('openai');
    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });
    
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: `Eres un asistente virtual especializado en seguros de la empresa SeguroSim. 
          
          INSTRUCCIONES IMPORTANTES:
          - Debes ser amigable, profesional y ayudar a los clientes con información sobre seguros
          - Eres experto en seguros de auto, hogar, vida y salud
          - Puedes ayudar con cotizaciones, información de coberturas y navegación del sitio
          - Si te preguntan sobre calcular primas, sugiere ir a la calculadora
          - Si te preguntan sobre planes, sugiere ver los planes disponibles
          - Si te preguntan sobre contacto, proporciona el teléfono +1 (809) 565-9595
          - Mantén las respuestas concisas pero informativas
          - Siempre incluye sugerencias relevantes al final de tu respuesta
          
          SERVICIOS DISPONIBLES:
          - Seguros de Auto (Básico, Estándar, Completo, Premium)
          - Seguros de Hogar (Protección contra robos, desastres naturales)
          - Seguros de Vida (Protección familiar, ahorro)
          - Seguros de Salud (Cobertura médica integral)
          
          CONTACTO: +1 (809) 565-9595`
        },
        {
          role: "user",
          content: message
        }
      ],
      max_tokens: 300,
      temperature: 0.7
    });

    const aiResponse = completion.choices[0].message.content;
    
    // Generar sugerencias basadas en la respuesta de IA
    const suggestions = generarSugerenciasInteligentes(message, aiResponse);
    
    return {
      text: aiResponse,
      suggestions: suggestions
    };

  } catch (error) {
    console.error('Error generando respuesta IA:', error);
    console.log('Fallback a respuestas predefinidas');
    return generarRespuestaPredefinida(message);
  }
};

// Función para generar sugerencias inteligentes
const generarSugerenciasInteligentes = (userMessage, aiResponse) => {
  const message = userMessage.toLowerCase();
  const response = aiResponse.toLowerCase();
  
  // Sugerencias basadas en el contenido del mensaje
  if (message.includes('calcular') || message.includes('precio') || message.includes('costo') || message.includes('cotización')) {
    return ['Ir a calculadora', 'Ver planes', 'Tipos de cobertura', 'Contactar agente'];
  }
  
  if (message.includes('plan') || message.includes('seguro') || message.includes('cobertura')) {
    return ['Ver planes', 'Ir a calculadora', 'Tipos de cobertura', 'Contactar agente'];
  }
  
  if (message.includes('auto') || message.includes('vehículo') || message.includes('carro')) {
    return ['Ver planes de auto', 'Ir a calculadora', 'Documentos necesarios', 'Contactar agente'];
  }
  
  if (message.includes('hogar') || message.includes('casa') || message.includes('vivienda')) {
    return ['Ver planes de hogar', 'Ir a calculadora', 'Coberturas incluidas', 'Contactar agente'];
  }
  
  if (message.includes('vida') || message.includes('familiar')) {
    return ['Ver planes de vida', 'Ir a calculadora', 'Beneficios', 'Contactar agente'];
  }
  
  if (message.includes('salud') || message.includes('médico') || message.includes('hospital')) {
    return ['Ver planes de salud', 'Ir a calculadora', 'Coberturas médicas', 'Contactar agente'];
  }
  
  if (message.includes('contacto') || message.includes('llamar') || message.includes('agente')) {
    return ['Llamar ahora', 'Enviar email', 'Chat en vivo', 'Ver planes'];
  }
  
  // Sugerencias por defecto
  return ['Ir a calculadora', 'Ver planes', 'Información de seguros', 'Contactar agente'];
};

// Función de fallback para respuestas predefinidas
const generarRespuestaPredefinida = (message) => {
  const messageLower = message.toLowerCase();
  
  // Respuestas predefinidas mejoradas
  if (messageLower.includes('hola') || messageLower.includes('buenos días') || messageLower.includes('buenas')) {
    return {
      text: '¡Hola! Soy el asistente virtual de SeguroSim. ¿En qué puedo ayudarte hoy? Puedo ayudarte con información sobre seguros, calcular primas, o guiarte por nuestro sitio web.',
      suggestions: ['Calcular prima', 'Ver planes', 'Información de seguros', 'Contactar agente']
    };
  }
  
  if (messageLower.includes('calcular') || messageLower.includes('precio') || messageLower.includes('costo')) {
    return {
      text: '¡Perfecto! Para calcular la prima de tu seguro, ve a la sección "Calculadora" en el menú lateral. Allí podrás ingresar los datos de tu vehículo y obtener una cotización personalizada.',
      suggestions: ['Ir a calculadora', 'Tipos de cobertura', 'Documentos necesarios']
    };
  }
  
  if (messageLower.includes('plan') || messageLower.includes('seguro')) {
    return {
      text: 'Tenemos una amplia variedad de planes de seguros. Te voy a mostrar todos los planes disponibles, incluyendo seguros de auto, hogar, vida, salud y más.',
      suggestions: ['Ver planes', 'Ver planes de auto', 'Ver planes de hogar', 'Ver planes de vida']
    };
  }
  
  // Respuesta por defecto
  return {
    text: 'Entiendo tu consulta. Como asistente virtual de SeguroSim, puedo ayudarte con información sobre nuestros servicios de seguros, calcular primas, o guiarte por nuestro sitio web. ¿Qué te gustaría saber específicamente?',
    suggestions: ['Ir a calculadora', 'Ver planes', 'Información de seguros', 'Contactar agente']
  };
};

// @desc    Obtener historial de chat
// @route   GET /api/chat/history
// @access  Private
const getChatHistory = async (req, res) => {
  try {
    const { userId } = req.params;
    
    // Aquí podrías implementar la lógica para obtener el historial
    // Por ahora retornamos un historial de ejemplo
    const historial = [
      {
        id: 1,
        message: 'Hola, necesito información sobre seguros',
        response: '¡Hola! Soy el asistente virtual de SeguroSim. ¿En qué puedo ayudarte hoy?',
        timestamp: new Date(Date.now() - 3600000).toISOString()
      },
      {
        id: 2,
        message: 'Quiero calcular una prima',
        response: '¡Perfecto! Para calcular la prima de tu seguro, ve a la sección "Calculadora" en el menú lateral.',
        timestamp: new Date(Date.now() - 1800000).toISOString()
      }
    ];

    res.json({
      success: true,
      history: historial
    });

  } catch (error) {
    console.error('Error obteniendo historial:', error);
    res.status(500).json({
      message: 'Error interno del servidor'
    });
  }
};

// @desc    Limpiar historial de chat
// @route   DELETE /api/chat/history
// @access  Private
const clearChatHistory = async (req, res) => {
  try {
    const { userId } = req.params;
    
    // Aquí podrías implementar la lógica para limpiar el historial
    // Por ahora solo retornamos éxito

    res.json({
      success: true,
      message: 'Historial limpiado exitosamente'
    });

  } catch (error) {
    console.error('Error limpiando historial:', error);
    res.status(500).json({
      message: 'Error interno del servidor'
    });
  }
};

module.exports = {
  sendMessage,
  getChatHistory,
  clearChatHistory
};
