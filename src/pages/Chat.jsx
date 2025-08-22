import React, { useState, useRef, useEffect } from "react";
import {
  Send,
  Bot,
  User,
  MessageCircle,
  Phone,
  Mail,
  Clock,
  HelpCircle,
  FileText,
  Calculator,
  Shield,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Chat = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: "bot",
      content:
        "¡Hola! Soy tu asistente virtual de SeguroSim. ¿En qué puedo ayudarte hoy? Puedo responder preguntas sobre seguros, ayudarte con cotizaciones, o navegar por el sistema.",
      timestamp: new Date(),
      quickReplies: [
        "¿Cómo funciona la calculadora?",
        "¿Qué coberturas incluye el plan Full Premium?",
        "¿Cómo registro una nueva aseguradora?",
        "¿Cuáles son los requisitos para un seguro?",
      ],
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const botResponses = {
    calculadora: {
      content:
        "La calculadora de primas te permite obtener una cotización instantánea para tu seguro vehicular. Solo necesitas proporcionar información básica como el año del vehículo, valor asegurado, tipo de vehículo y marca/modelo. El sistema calculará automáticamente la prima basándose en múltiples factores.",
      quickReplies: [
        "¿Qué factores afectan la prima?",
        "¿Puedo calcular para diferentes vehículos?",
        "¿Los precios son finales?",
      ],
    },
    coberturas: {
      content:
        "El Plan Full Premium incluye: ✅ Cobertura de responsabilidad civil ✅ Daños a terceros ✅ Robo total ✅ Daños por accidente ✅ Asistencia vial 24/7 ✅ Cobertura de cristales ✅ Valet parking (opcional) ✅ Sin deducible en algunos casos",
      quickReplies: [
        "¿Qué no cubre el seguro?",
        "¿Puedo añadir coberturas adicionales?",
        "¿Cuál es el deducible?",
      ],
    },
    "registrar aseguradora": {
      content:
        'Para registrar una nueva aseguradora, ve a la sección "Aseguradoras" en el menú lateral. Allí encontrarás un botón "Registrar Nueva Aseguradora" donde podrás ingresar: • Nombre de la empresa • Información de contacto • Tipos de planes ofrecidos • Documentación requerida',
      quickReplies: [
        "¿Qué documentos necesito?",
        "¿Puedo editar la información después?",
        "¿Cómo gestiono los planes?",
      ],
    },
    requisitos: {
      content:
        "Los requisitos básicos para contratar un seguro vehicular son: 📋 Licencia de conducir vigente 📋 Matrícula del vehículo 📋 Cédula de identidad 📋 Comprobante de propiedad 📋 Certificado médico (en algunos casos) 📋 Historial de siniestros (si aplica)",
      quickReplies: [
        "¿Qué pasa si no tengo todos los documentos?",
        "¿Puedo contratar sin licencia?",
        "¿Necesito revisión médica?",
      ],
    },
    "factores prima": {
      content:
        "Los factores que afectan tu prima son: 🚗 Año del vehículo (más nuevo = prima más alta) 💰 Valor asegurado 🏢 Tipo de vehículo (SUV, sedán, etc.) 👤 Uso del vehículo (personal, comercial) 📜 Antigüedad de tu licencia 🚨 Historial de siniestros 🛡️ Coberturas adicionales seleccionadas",
      quickReplies: [
        "¿Cómo puedo reducir mi prima?",
        "¿Qué descuentos hay disponibles?",
        "¿Puedo pagar en cuotas?",
      ],
    },
    "reducir prima": {
      content:
        "Para reducir tu prima puedes: 💡 Mantener un historial limpio sin siniestros 💡 Tener más años de experiencia conduciendo 💡 Elegir un deducible más alto 💡 Instalar dispositivos de seguridad 💡 Tomar cursos de manejo defensivo 💡 Agrupar múltiples pólizas 💡 Pagar la prima completa",
      quickReplies: [
        "¿Qué descuentos ofrecen?",
        "¿Puedo cambiar mi deducible?",
        "¿Cómo funciona el agrupamiento?",
      ],
    },
    descuentos: {
      content:
        "Ofrecemos varios descuentos: 🎓 10% para estudiantes universitarios 👨‍👩‍👧‍👦 15% para familias con múltiples vehículos 👴 20% para conductores mayores de 55 años 🏢 25% para flotas empresariales 🎯 5% por pago anual completo 🛡️ 10% por instalación de GPS",
      quickReplies: [
        "¿Cómo aplico para un descuento?",
        "¿Puedo combinar descuentos?",
        "¿Los descuentos son permanentes?",
      ],
    },
    "pago cuotas": {
      content:
        "Sí, ofrecemos diferentes opciones de pago: 💳 Pago mensual (recargo del 5%) 💳 Pago trimestral (recargo del 3%) 💳 Pago semestral (recargo del 1%) 💳 Pago anual (sin recargo) 💳 Pago con tarjeta de crédito 💳 Débito automático bancario",
      quickReplies: [
        "¿Cuál es la mejor opción?",
        "¿Puedo cambiar mi forma de pago?",
        "¿Hay penalización por cancelación?",
      ],
    },
  };

  const handleSendMessage = async (message) => {
    if (!message.trim()) return;

    // Agregar mensaje del usuario
    const userMessage = {
      id: Date.now(),
      type: "user",
      content: message,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMessage("");
    setIsTyping(true);

    // Simular respuesta del bot
    setTimeout(() => {
      const lowerMessage = message.toLowerCase();
      let response = null;

      // Buscar respuesta basada en palabras clave
      if (
        lowerMessage.includes("calculadora") ||
        lowerMessage.includes("calcular")
      ) {
        response = botResponses.calculadora;
      } else if (
        lowerMessage.includes("cobertura") ||
        lowerMessage.includes("cubre")
      ) {
        response = botResponses.coberturas;
      } else if (
        lowerMessage.includes("registrar") ||
        lowerMessage.includes("aseguradora")
      ) {
        response = botResponses["registrar aseguradora"];
      } else if (
        lowerMessage.includes("requisito") ||
        lowerMessage.includes("documento")
      ) {
        response = botResponses.requisitos;
      } else if (
        lowerMessage.includes("factor") ||
        lowerMessage.includes("afecta")
      ) {
        response = botResponses["factores prima"];
      } else if (
        lowerMessage.includes("reducir") ||
        lowerMessage.includes("bajar")
      ) {
        response = botResponses["reducir prima"];
      } else if (
        lowerMessage.includes("descuento") ||
        lowerMessage.includes("oferta")
      ) {
        response = botResponses.descuentos;
      } else if (
        lowerMessage.includes("cuota") ||
        lowerMessage.includes("pago")
      ) {
        response = botResponses["pago cuotas"];
      } else {
        response = {
          content:
            "Entiendo tu pregunta. Te recomiendo revisar nuestra sección de ayuda o contactar directamente con nuestro equipo de soporte. ¿Te gustaría que te ayude con algo específico sobre seguros, cotizaciones o el sistema?",
          quickReplies: [
            "¿Cómo funciona la calculadora?",
            "¿Qué coberturas incluye?",
            "Contactar soporte",
          ],
        };
      }

      const botMessage = {
        id: Date.now() + 1,
        type: "bot",
        content: response.content,
        timestamp: new Date(),
        quickReplies: response.quickReplies,
      };

      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const handleQuickReply = (reply) => {
    handleSendMessage(reply);
  };

  const quickActions = [
    {
      icon: Calculator,
      label: "Calculadora",
      action: () => handleSendMessage("¿Cómo funciona la calculadora?"),
    },
    {
      icon: Shield,
      label: "Coberturas",
      action: () =>
        handleSendMessage("¿Qué coberturas incluye el plan Full Premium?"),
    },
    {
      icon: FileText,
      label: "Documentos",
      action: () =>
        handleSendMessage("¿Cuáles son los requisitos para un seguro?"),
    },
    {
      icon: HelpCircle,
      label: "Ayuda",
      action: () => handleSendMessage("Necesito ayuda general"),
    },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-teal-600 to-blue-600 rounded-xl p-8 text-white">
        <div className="flex items-center space-x-4 mb-4">
          <div className="bg-white bg-opacity-20 p-3 rounded-lg">
            <Bot className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Asistente IA</h1>
            <p className="text-teal-100">Tu compañero virtual para seguros</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="flex items-center space-x-2">
            <Clock className="w-4 h-4" />
            <span>Disponible 24/7</span>
          </div>
          <div className="flex items-center space-x-2">
            <MessageCircle className="w-4 h-4" />
            <span>Respuestas instantáneas</span>
          </div>
          <div className="flex items-center space-x-2">
            <HelpCircle className="w-4 h-4" />
            <span>Soporte personalizado</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Chat Interface */}
        <div className="lg:col-span-3 bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-teal-500 to-blue-500 rounded-full flex items-center justify-center">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="font-semibold text-gray-800">
                  SeguroSim Assistant
                </h2>
                <p className="text-sm text-gray-500">
                  En línea • Responde en segundos
                </p>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="h-96 overflow-y-auto p-6 space-y-4">
            <AnimatePresence>
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className={`flex ${
                    message.type === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-xs lg:max-w-md ${
                      message.type === "user" ? "order-2" : "order-1"
                    }`}
                  >
                    <div
                      className={`p-4 rounded-lg ${
                        message.type === "user"
                          ? "bg-blue-600 text-white"
                          : "bg-gray-100 text-gray-800"
                      }`}
                    >
                      <p className="text-sm">{message.content}</p>
                      <p className="text-xs opacity-70 mt-2">
                        {message.timestamp.toLocaleTimeString("es-DO", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>

                    {/* Quick Replies */}
                    {message.type === "bot" && message.quickReplies && (
                      <div className="mt-3 space-y-2">
                        {message.quickReplies.map((reply, index) => (
                          <button
                            key={index}
                            onClick={() => handleQuickReply(reply)}
                            className="block w-full text-left px-3 py-2 text-sm bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                          >
                            {reply}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {message.type === "bot" && (
                    <div className="order-2 ml-3">
                      <div className="w-8 h-8 bg-gradient-to-r from-teal-500 to-blue-500 rounded-full flex items-center justify-center">
                        <Bot className="w-4 h-4 text-white" />
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Typing Indicator */}
            {isTyping && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex justify-start"
              >
                <div className="flex items-center space-x-2 bg-gray-100 rounded-lg px-4 py-3">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div
                      className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                      style={{ animationDelay: "0.1s" }}
                    ></div>
                    <div
                      className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-500">Escribiendo...</span>
                </div>
              </motion.div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-6 border-t border-gray-200">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(inputMessage);
              }}
              className="flex space-x-3"
            >
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Escribe tu mensaje..."
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
              />
              <button
                type="submit"
                disabled={!inputMessage.trim()}
                className="px-6 py-3 bg-gradient-to-r from-teal-600 to-blue-600 text-white rounded-lg hover:from-teal-700 hover:to-blue-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>

        {/* Quick Actions Sidebar */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Acciones Rápidas
            </h3>
            <div className="space-y-3">
              {quickActions.map((action, index) => (
                <button
                  key={index}
                  onClick={action.action}
                  className="w-full flex items-center space-x-3 p-3 text-left bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <action.icon className="w-5 h-5 text-teal-600" />
                  <span className="text-sm font-medium text-gray-700">
                    {action.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Contacto Humano
            </h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-teal-600" />
                <div>
                  <p className="text-sm font-medium text-gray-800">Teléfono</p>
                  <p className="text-sm text-gray-500">809-555-0123</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-teal-600" />
                <div>
                  <p className="text-sm font-medium text-gray-800">Email</p>
                  <p className="text-sm text-gray-500">soporte@segurosim.com</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="w-5 h-5 text-teal-600" />
                <div>
                  <p className="text-sm font-medium text-gray-800">Horario</p>
                  <p className="text-sm text-gray-500">Lun-Vie: 8AM-6PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Chat Stats */}
          <div className="bg-gradient-to-r from-teal-50 to-blue-50 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Estadísticas del Chat
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Mensajes hoy:</span>
                <span className="font-medium text-gray-800">1,247</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Tiempo promedio:</span>
                <span className="font-medium text-gray-800">2.3s</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Satisfacción:</span>
                <span className="font-medium text-gray-800">98%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chat;
