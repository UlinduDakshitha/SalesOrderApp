import axios from 'axios'

const baseURL = import.meta.env.VITE_API_BASE_URL || 'https://localhost:7100/api'

const api = axios.create({
  baseURL,
  headers: { 'Content-Type': 'application/json' }
})

export const clientsApi = {
  getAll: () => api.get('/clients'),
  getById: (id) => api.get(`/clients/${id}`)
}

export const itemsApi = {
  getAll: () => api.get('/items')
}

export const salesOrdersApi = {
  getAll: () => api.get('/salesorders'),
  getById: (id) => api.get(`/salesorders/${id}`),
  create: (payload) => api.post('/salesorders', payload),
  update: (id, payload) => api.put(`/salesorders/${id}`, payload)
}

export default api
