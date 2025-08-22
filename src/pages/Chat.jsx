import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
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
  Loader2,
  Trash2,
  Settings,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { chatService } from "../services/api";
import { useAuth } from "../contexts/AuthContext";

const Chat = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: "bot",
      content:
        "¡Hola! Soy tu asistente virtual de SeguroSim. ¿En qué puedo ayudarte hoy? Puedo responder preguntas sobre seguros, ayudarte con cotizaciones, o navegar por el sistema.",
      timestamp: new Date(),
      suggestions: [
        "Calcular prima",
        "Ver planes",
        "Información de seguros",
        "Contactar agente",
      ],
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async (content) => {
    if (!content.trim()) return;

    const userMessage = {
      id: Date.now(),
      type: "user",
      content: content.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMessage("");
    setIsTyping(true);
    setIsLoading(true);

    try {
      const response = await chatService.sendMessage(content, user?._id);

      const botMessage = {
        id: Date.now() + 1,
        type: "bot",
        content: response.message,
        timestamp: new Date(),
        suggestions: response.suggestions || [],
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error("Error enviando mensaje:", error);

      const errorMessage = {
        id: Date.now() + 1,
        type: "bot",
        content:
          "Lo siento, estoy teniendo problemas técnicos. Te recomiendo contactar directamente a nuestro equipo de atención al cliente al +1 (809) 565-9595.",
        timestamp: new Date(),
        suggestions: ["Contactar agente", "Llamar ahora", "Enviar email"],
      };

      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
      setIsLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(inputMessage);
  };

  const handleSuggestionClick = (suggestion) => {
    // Verificar si la sugerencia es una acción de navegación
    if (
      suggestion.toLowerCase().includes("ir a calculadora") ||
      suggestion.toLowerCase().includes("calculadora") ||
      suggestion.toLowerCase().includes("calcular prima")
    ) {
      navigate("/calculadora");
      return;
    }

    if (
      suggestion.toLowerCase().includes("ver planes") ||
      suggestion.toLowerCase().includes("planes")
    ) {
      navigate("/planes");
      return;
    }

    if (suggestion.toLowerCase().includes("aseguradoras")) {
      navigate("/aseguradoras");
      return;
    }

    if (
      suggestion.toLowerCase().includes("dashboard") ||
      suggestion.toLowerCase().includes("inicio")
    ) {
      navigate("/");
      return;
    }

    // Si no es una acción de navegación, enviar como mensaje normal
    sendMessage(suggestion);
  };

  const clearChat = () => {
    setMessages([
      {
        id: 1,
        type: "bot",
        content:
          "¡Hola! Soy tu asistente virtual de SeguroSim. ¿En qué puedo ayudarte hoy? Puedo responder preguntas sobre seguros, ayudarte con cotizaciones, o navegar por el sistema.",
        timestamp: new Date(),
        suggestions: [
          "Calcular prima",
          "Ver planes",
          "Información de seguros",
          "Contactar agente",
        ],
      },
    ]);
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString("es-DO", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="max-w-4xl mx-auto h-screen flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-white bg-opacity-20 p-2 rounded-lg">
              <Bot className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold">Asistente Virtual</h1>
              <p className="text-blue-100 text-sm">SeguroSim - IA Chatbot</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={clearChat}
              className="p-2 hover:bg-white hover:bg-opacity-20 rounded-lg transition-colors"
              title="Limpiar chat"
            >
              <Trash2 className="w-5 h-5" />
            </button>
            <div className="flex items-center space-x-1 text-sm">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span>En línea</span>
            </div>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto bg-gray-50 p-4 space-y-4">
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
                className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl ${
                  message.type === "user"
                    ? "bg-blue-600 text-white"
                    : "bg-white text-gray-800 shadow-sm border border-gray-200"
                }`}
              >
                <div className="flex items-start space-x-2">
                  {message.type === "bot" && (
                    <div className="bg-blue-100 p-1 rounded-full mt-1">
                      <Bot className="w-3 h-3 text-blue-600" />
                    </div>
                  )}
                  <div className="flex-1">
                    <p className="text-sm leading-relaxed">{message.content}</p>
                    <p
                      className={`text-xs mt-2 ${
                        message.type === "user"
                          ? "text-blue-100"
                          : "text-gray-500"
                      }`}
                    >
                      {formatTime(message.timestamp)}
                    </p>
                  </div>
                  {message.type === "user" && (
                    <div className="bg-blue-500 p-1 rounded-full mt-1">
                      <User className="w-3 h-3 text-white" />
                    </div>
                  )}
                </div>

                {/* Suggestions */}
                {message.type === "bot" &&
                  message.suggestions &&
                  message.suggestions.length > 0 && (
                    <div className="mt-3 space-y-2">
                      {message.suggestions.map((suggestion, index) => (
                        <button
                          key={index}
                          onClick={() => handleSuggestionClick(suggestion)}
                          className="block w-full text-left px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm text-gray-700 transition-colors"
                        >
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Typing indicator */}
        {isTyping && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-start"
          >
            <div className="bg-white text-gray-800 shadow-sm border border-gray-200 px-4 py-3 rounded-2xl">
              <div className="flex items-center space-x-2">
                <div className="bg-blue-100 p-1 rounded-full">
                  <Bot className="w-3 h-3 text-blue-600" />
                </div>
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
              </div>
            </div>
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="bg-white border-t border-gray-200 p-4">
        <form onSubmit={handleSubmit} className="flex space-x-3">
          <div className="flex-1 relative">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Escribe tu mensaje..."
              disabled={isLoading}
              className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50"
            />
            {isLoading && (
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                <Loader2 className="w-5 h-5 text-gray-400 animate-spin" />
              </div>
            )}
          </div>
          <button
            type="submit"
            disabled={!inputMessage.trim() || isLoading}
            className="bg-blue-600 text-white p-3 rounded-2xl hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="w-5 h-5" />
          </button>
        </form>

        {/* Quick actions */}
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            onClick={() => handleSuggestionClick("Calcular prima")}
            className="flex items-center space-x-1 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm hover:bg-blue-200 transition-colors"
          >
            <Calculator className="w-3 h-3" />
            <span>Calculadora</span>
          </button>
          <button
            onClick={() => handleSuggestionClick("Ver planes")}
            className="flex items-center space-x-1 px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm hover:bg-green-200 transition-colors"
          >
            <Shield className="w-3 h-3" />
            <span>Planes</span>
          </button>
          <button
            onClick={() => handleSuggestionClick("Contactar agente")}
            className="flex items-center space-x-1 px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm hover:bg-purple-200 transition-colors"
          >
            <Phone className="w-3 h-3" />
            <span>Contacto</span>
          </button>
        </div>
      </div>

      {/* Info panel */}
      <div className="bg-gray-50 border-t border-gray-200 p-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="flex items-center space-x-2">
            <Clock className="w-4 h-4 text-gray-500" />
            <span className="text-gray-600">Respuesta en segundos</span>
          </div>
          <div className="flex items-center space-x-2">
            <HelpCircle className="w-4 h-4 text-gray-500" />
            <span className="text-gray-600">Asistencia 24/7</span>
          </div>
          <div className="flex items-center space-x-2">
            <FileText className="w-4 h-4 text-gray-500" />
            <span className="text-gray-600">Información actualizada</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chat;
