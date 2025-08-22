import React, { useEffect } from "react";
import {
  CheckCircle,
  Info,
  AlertTriangle,
  X,
  Calculator,
  User,
  Shield,
  Settings,
  Wrench,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "../../hooks/useToast";

const ToastNotification = ({ notification, onClose, onRemove }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose(notification.id);
    }, 5000); // Auto-cerrar después de 5 segundos

    return () => clearTimeout(timer);
  }, [notification.id, onClose]);

  const getIcon = (iconName, type) => {
    const iconProps = { className: `w-5 h-5 ${getIconColor(type)}` };

    switch (iconName) {
      case "calculator":
        return <Calculator {...iconProps} />;
      case "user":
        return <User {...iconProps} />;
      case "shield":
        return <Shield {...iconProps} />;
      case "settings":
        return <Settings {...iconProps} />;
      case "tool":
        return <Wrench {...iconProps} />;
      default:
        return <Info {...iconProps} />;
    }
  };

  const getIconColor = (type) => {
    switch (type) {
      case "success":
        return "text-green-500";
      case "warning":
        return "text-yellow-500";
      case "error":
        return "text-red-500";
      default:
        return "text-blue-500";
    }
  };

  const getTypeStyles = (type) => {
    switch (type) {
      case "success":
        return "bg-green-50 border-green-200 text-green-800";
      case "warning":
        return "bg-yellow-50 border-yellow-200 text-yellow-800";
      case "error":
        return "bg-red-50 border-red-200 text-red-800";
      default:
        return "bg-blue-50 border-blue-200 text-blue-800";
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 300, scale: 0.8 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 300, scale: 0.8 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={`relative p-4 rounded-lg border shadow-lg max-w-sm ${getTypeStyles(
        notification.type
      )}`}
    >
      <div className="flex items-start space-x-3">
        <div className="flex-shrink-0">
          {getIcon(notification.icon, notification.type)}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium">{notification.title}</p>
          <p className="text-sm opacity-90 mt-1">{notification.message}</p>
        </div>
        <div className="flex-shrink-0">
          <button
            onClick={() => onRemove(notification.id)}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Barra de progreso */}
      <div className="absolute bottom-0 left-0 h-1 bg-current opacity-20 rounded-b-lg">
        <motion.div
          initial={{ width: "100%" }}
          animate={{ width: "0%" }}
          transition={{ duration: 5, ease: "linear" }}
          className="h-full bg-current opacity-60"
        />
      </div>
    </motion.div>
  );
};

const ToastContainer = () => {
  const { toastNotifications, removeToast } = useToast();

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2">
      <AnimatePresence>
        {toastNotifications.map((notification) => (
          <ToastNotification
            key={notification.id}
            notification={notification}
            onClose={removeToast}
            onRemove={removeToast}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};

export default ToastContainer;
