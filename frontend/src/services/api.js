import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1'

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Agregar token a las peticiones
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Experiencias
export const experiencesService = {
  getAll: (params) => api.get('/experiences', { params }),
  getById: (id) => api.get(`/experiences/${id}`),
  search: (query) => api.get('/experiences/search', { params: { q: query } }),
  getByCategory: (category) => api.get(`/experiences/category/${category}`),
}

// Creador
export const creatorService = {
  getExperiences: () => api.get('/creator/experiences'),
  createExperience: (data) => api.post('/creator/experiences', data),
  updateExperience: (id, data) => api.put(`/creator/experiences/${id}`, data),
  deleteExperience: (id) => api.delete(`/creator/experiences/${id}`),
  upload: (file) => {
    const formData = new FormData()
    formData.append('file', file)
    return api.post('/creator/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
  },
  getEarnings: () => api.get('/creator/earnings'),
  getSales: () => api.get('/creator/sales'),
}

// Pagos
export const paymentsService = {
  createCheckout: (experienceId) => api.post('/payments/checkout', { experienceId }),
  getHistory: () => api.get('/payments/history'),
  webhook: (data) => api.post('/payments/webhook', data),
}

// Autenticación
export const authService = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  register: (email, password, displayName) => api.post('/auth/register', { email, password, displayName }),
  logout: () => api.post('/auth/logout'),
  getCurrentUser: () => api.get('/auth/me'),
  refreshToken: () => api.post('/auth/refresh-token'),
}

export default api
