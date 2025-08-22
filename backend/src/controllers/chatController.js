const { validationResult } = require('express-validator');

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

    // Si no hay respuesta predefinida, generar respuesta con IA
    if (!respuesta) {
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
    // Si tienes OpenAI configurado, puedes usar esto:
    // const OpenAI = require('openai');
    // const openai = new OpenAI({
    //   apiKey: process.env.OPENAI_API_KEY
    // });
    
    // const completion = await openai.chat.completions.create({
    //   model: "gpt-3.5-turbo",
    //   messages: [
    //     {
    //       role: "system",
    //       content: "Eres un asistente virtual especializado en seguros de la empresa SeguroSim. Debes ser amigable, profesional y ayudar a los clientes con información sobre seguros, cotizaciones, y navegación del sitio web."
    //     },
    //     {
    //       role: "user",
    //       content: message
    //     }
    //   ],
    //   max_tokens: 150
    // });

    // return {
    //   text: completion.choices[0].message.content,
    //   suggestions: ['Calcular prima', 'Ver planes', 'Contactar agente']
    // };

         // Por ahora, usamos respuestas inteligentes predefinidas
     const respuestasIA = [
       {
         text: 'Entiendo tu consulta. Como asistente virtual de SeguroSim, puedo ayudarte con información sobre nuestros servicios de seguros, calcular primas, o guiarte por nuestro sitio web. ¿Qué te gustaría saber específicamente?',
         suggestions: ['Ir a calculadora', 'Ver planes', 'Información de seguros', 'Contactar agente']
       },
       {
         text: 'Gracias por tu mensaje. En SeguroSim estamos aquí para ayudarte a encontrar el seguro perfecto para tus necesidades. ¿Te gustaría que te ayude con alguna cotización o información específica?',
         suggestions: ['Ir a calculadora', 'Ver planes', 'Tipos de cobertura', 'Contactar agente']
       },
       {
         text: 'Excelente pregunta. Nuestro equipo de expertos en seguros está disponible para ayudarte. Mientras tanto, puedo guiarte por nuestro sitio web o ayudarte con una cotización rápida.',
         suggestions: ['Ir a calculadora', 'Ver planes', 'Contactar agente', 'Información de seguros']
       }
     ];

    // Seleccionar respuesta aleatoria
    const respuestaAleatoria = respuestasIA[Math.floor(Math.random() * respuestasIA.length)];
    
    return respuestaAleatoria;

  } catch (error) {
    console.error('Error generando respuesta IA:', error);
    return {
      text: 'Lo siento, estoy teniendo problemas técnicos. Te recomiendo contactar directamente a nuestro equipo de atención al cliente al +1 (809) 565-9595.',
      suggestions: ['Contactar agente', 'Llamar ahora', 'Enviar email']
    };
  }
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
