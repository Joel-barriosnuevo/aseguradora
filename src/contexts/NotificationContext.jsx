import React, { createContext, useContext, useState, useEffect } from "react";

const NotificationContext = createContext();

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error(
      "useNotifications debe ser usado dentro de NotificationProvider"
    );
  }
  return context;
};

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);

  // Simular notificaciones iniciales
  useEffect(() => {
    const initialNotifications = [
      {
        id: 1,
        type: "success",
        title: "Nueva cotización generada",
        message: "Se ha generado una cotización para Toyota Corolla 2025",
        timestamp: new Date(Date.now() - 300000), // 5 minutos atrás
        read: false,
        icon: "calculator",
      },
      {
        id: 2,
        type: "info",
        title: "Cliente registrado",
        message: "María González se ha registrado como nuevo cliente",
        timestamp: new Date(Date.now() - 600000), // 10 minutos atrás
        read: false,
        icon: "user",
      },
      {
        id: 3,
        type: "warning",
        title: "Póliza por vencer",
        message: "La póliza #POL-2024-001 vence en 15 días",
        timestamp: new Date(Date.now() - 900000), // 15 minutos atrás
        read: true,
        icon: "shield",
      },
    ];
    setNotifications(initialNotifications);
    setUnreadCount(initialNotifications.filter((n) => !n.read).length);
  }, []);

  const addNotification = (notification) => {
    const newNotification = {
      id: Date.now(),
      timestamp: new Date(),
      read: false,
      ...notification,
    };

    setNotifications((prev) => [newNotification, ...prev]);
    setUnreadCount((prev) => prev + 1);
  };

  const markAsRead = (notificationId) => {
    setNotifications((prev) =>
      prev.map((notification) =>
        notification.id === notificationId
          ? { ...notification, read: true }
          : notification
      )
    );
    setUnreadCount((prev) => Math.max(0, prev - 1));
  };

  const markAllAsRead = () => {
    setNotifications((prev) =>
      prev.map((notification) => ({ ...notification, read: true }))
    );
    setUnreadCount(0);
  };

  const removeNotification = (notificationId) => {
    setNotifications((prev) => {
      const notification = prev.find((n) => n.id === notificationId);
      if (notification && !notification.read) {
        setUnreadCount((prevCount) => Math.max(0, prevCount - 1));
      }
      return prev.filter((n) => n.id !== notificationId);
    });
  };

  const clearAllNotifications = () => {
    setNotifications([]);
    setUnreadCount(0);
  };

  // Simular notificaciones automáticas solo para usuarios autenticados
  useEffect(() => {
    const interval = setInterval(() => {
      const randomEvents = [
        {
          type: "success",
          title: "Cotización completada",
          message: "Nueva cotización procesada exitosamente",
          icon: "calculator",
        },
        {
          type: "info",
          title: "Actualización del sistema",
          message: "Nuevas funciones disponibles en la calculadora",
          icon: "settings",
        },
        {
          type: "warning",
          title: "Mantenimiento programado",
          message:
            "El sistema estará en mantenimiento mañana de 2:00 AM a 4:00 AM",
          icon: "tool",
        },
        {
          type: "success",
          title: "Cliente registrado",
          message: "Nuevo cliente agregado al sistema",
          icon: "user",
        },
        {
          type: "info",
          title: "Póliza renovada",
          message: "Póliza #POL-2024-001 renovada automáticamente",
          icon: "shield",
        },
      ];

      // 5% de probabilidad de generar una notificación cada 60 segundos
      if (Math.random() < 0.05) {
        const randomEvent =
          randomEvents[Math.floor(Math.random() * randomEvents.length)];
        addNotification(randomEvent);
      }
    }, 60000); // Cada 60 segundos

    return () => clearInterval(interval);
  }, []);

  const value = {
    notifications,
    unreadCount,
    addNotification,
    markAsRead,
    markAllAsRead,
    removeNotification,
    clearAllNotifications,
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
};
