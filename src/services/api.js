import axios from 'axios';

const API_BASE_URL = 'http://127.0.0.1:5000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  signup: async (data) => {
    const response = await api.post('/auth/signup', data);
    return response.data;
  },

  login: async (data) => {
    const response = await api.post('/auth/login', data);
    return response.data;
  },

  getCurrentUser: async () => {
    const response = await api.get('/auth/user');
    return response.data;
  },

  updateCurrentUser: async (data) => {
    const response = await api.put('/auth/user', data);
    return response.data;
  },

  googleLogin: () => {
    window.location.href = `${API_BASE_URL}/auth/login/google`;
  },

  githubLogin: () => {
    window.location.href = `${API_BASE_URL}/auth/login/github`;
  },
};

// Tasks API
export const tasksAPI = {
  getTasks: async (params = {}) => {
    const response = await api.get('/user/tasks/', { params });
    return response.data;
  },

  getTask: async (taskId) => {
    const response = await api.get(`/user/tasks/${taskId}`);
    return response.data;
  },

  createTask: async (formData) => {
    const response = await api.post('/user/tasks/', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },

  updateTask: async (taskId, formData) => {
    const response = await api.put(`/user/tasks/${taskId}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },

  deleteTask: async (taskId) => {
    const response = await api.delete(`/user/tasks/${taskId}`);
    return response.data;
  },

  getUpcomingTasks: async () => {
    const response = await api.get('/user/tasks/upcoming');
    return response.data;
  },

  getOverdueTasks: async () => {
    const response = await api.get('/user/tasks/overdue');
    return response.data;
  },

  getTodayTasks: async () => {
    const response = await api.get('/user/tasks/today');
    return response.data;
  },

  getTaskStats: async () => {
    const response = await api.get('/user/tasks/stats');
    return response.data;
  },
};

// Notifications API
export const notificationsAPI = {
  subscribe: async () => {
    const response = await api.post('/notifications/subscribe');
    return response.data;
  },

  unsubscribe: async () => {
    const response = await api.post('/notifications/unsubscribe');
    return response.data;
  },

  getStatus: async () => {
    const response = await api.get('/notifications/subscription/status');
    return response.data;
  },

  getPending: async () => {
    const response = await api.get('/notifications/pending');
    return response.data;
  },

  send: async (message) => {
    const response = await api.post('/notifications/send', { message });
    return response.data;
  },
};

export default api;