import { useState, useCallback } from 'react';
import { useNotifications } from '../contexts/NotificationContext';

export const useToast = () => {
  const [toastNotifications, setToastNotifications] = useState([]);
  const { addNotification } = useNotifications();

  const showToast = useCallback((notification) => {
    const id = Date.now();
    const toastNotification = {
      id,
      ...notification,
      timestamp: new Date()
    };

    setToastNotifications(prev => [...prev, toastNotification]);

    // También agregar a las notificaciones permanentes
    addNotification(notification);

    // Auto-remover después de 5 segundos
    setTimeout(() => {
      removeToast(id);
    }, 5000);
  }, [addNotification]);

  const removeToast = useCallback((id) => {
    setToastNotifications(prev => prev.filter(toast => toast.id !== id));
  }, []);

  const clearAllToasts = useCallback(() => {
    setToastNotifications([]);
  }, []);

  return {
    toastNotifications,
    showToast,
    removeToast,
    clearAllToasts
  };
};
