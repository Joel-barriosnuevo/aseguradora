const API_BASE_URL = `${(import.meta && import.meta.env && import.meta.env.VITE_API_BASE_URL) || 'http://localhost:5000'}/api`;

// Función para hacer peticiones HTTP
const apiRequest = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const defaultOptions = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  };

  // Agregar token de autenticación si existe
  const token = localStorage.getItem('token');
  if (token) {
    defaultOptions.headers.Authorization = `Bearer ${token}`;
  }

  const config = {
    ...defaultOptions,
    ...options,
    headers: {
      ...defaultOptions.headers,
      ...options.headers,
    },
  };

  try {
    const response = await fetch(url, config);
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `Error ${response.status}: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

// Servicios de autenticación
export const authService = {
  // Registrar usuario
  register: (userData) => apiRequest('/auth/register', {
    method: 'POST',
    body: JSON.stringify(userData),
  }),

  // Iniciar sesión
  login: (credentials) => apiRequest('/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  }),

  // Obtener perfil del usuario
  getProfile: () => apiRequest('/auth/profile'),

  // Actualizar perfil
  updateProfile: (profileData) => apiRequest('/auth/profile', {
    method: 'PUT',
    body: JSON.stringify(profileData),
  }),

  // Cambiar contraseña
  changePassword: (passwordData) => apiRequest('/auth/change-password', {
    method: 'PUT',
    body: JSON.stringify(passwordData),
  }),
};

// Servicios de aseguradoras
export const aseguradorasService = {
  // Obtener todas las aseguradoras
  getAll: () => apiRequest('/aseguradoras'),

  // Obtener una aseguradora por ID
  getById: (id) => apiRequest(`/aseguradoras/${id}`),

  // Crear nueva aseguradora
  create: (aseguradoraData) => apiRequest('/aseguradoras', {
    method: 'POST',
    body: JSON.stringify(aseguradoraData),
  }),

  // Actualizar aseguradora
  update: (id, aseguradoraData) => apiRequest(`/aseguradoras/${id}`, {
    method: 'PUT',
    body: JSON.stringify(aseguradoraData),
  }),

  // Eliminar aseguradora
  delete: (id) => apiRequest(`/aseguradoras/${id}`, {
    method: 'DELETE',
  }),
};

// Servicios de planes
export const planesService = {
  // Obtener todos los planes
  getAll: () => apiRequest('/planes'),

  // Obtener un plan por ID
  getById: (id) => apiRequest(`/planes/${id}`),

  // Crear nuevo plan
  create: (planData) => apiRequest('/planes', {
    method: 'POST',
    body: JSON.stringify(planData),
  }),

  // Actualizar plan
  update: (id, planData) => apiRequest(`/planes/${id}`, {
    method: 'PUT',
    body: JSON.stringify(planData),
  }),

  // Eliminar plan
  delete: (id) => apiRequest(`/planes/${id}`, {
    method: 'DELETE',
  }),
};

// Servicios de reseñas
export const resenasService = {
  // Obtener todas las reseñas
  getAll: () => apiRequest('/resenas'),

  // Obtener una reseña por ID
  getById: (id) => apiRequest(`/resenas/${id}`),

  // Crear nueva reseña
  create: (resenaData) => apiRequest('/resenas', {
    method: 'POST',
    body: JSON.stringify(resenaData),
  }),

  // Actualizar reseña
  update: (id, resenaData) => apiRequest(`/resenas/${id}`, {
    method: 'PUT',
    body: JSON.stringify(resenaData),
  }),

  // Eliminar reseña
  delete: (id) => apiRequest(`/resenas/${id}`, {
    method: 'DELETE',
  }),
};

// Servicios de chat
export const chatService = {
  // Enviar mensaje al chatbot
  sendMessage: (message, userId = null) => apiRequest('/chat/message', {
    method: 'POST',
    body: JSON.stringify({ message, userId }),
  }),

  // Obtener historial de chat
  getHistory: (userId) => apiRequest(`/chat/history/${userId}`),

  // Limpiar historial de chat
  clearHistory: (userId) => apiRequest(`/chat/history/${userId}`, {
    method: 'DELETE',
  }),
};

// Servicios de calculadora
export const calculadoraService = {
  // Calcular prima
  calcularPrima: (datos) => apiRequest('/calculadora/premium', {
    method: 'POST',
    body: JSON.stringify(datos),
  }),

  // Obtener tipos de vehículo
  getTiposVehiculo: () => apiRequest('/calculadora/tipos-vehiculo'),

  // Obtener marcas
  getMarcas: () => apiRequest('/calculadora/marcas'),
};

// Utilidades
export const apiUtils = {
  // Verificar si el usuario está autenticado
  isAuthenticated: () => {
    const token = localStorage.getItem('token');
    return !!token;
  },

  // Obtener token
  getToken: () => localStorage.getItem('token'),

  // Guardar token
  setToken: (token) => localStorage.setItem('token', token),

  // Eliminar token
  removeToken: () => localStorage.removeItem('token'),

  // Cerrar sesión
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/';
  },
};
