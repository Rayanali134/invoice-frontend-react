import axios from 'axios'

const BASE_URL = 'http://127.0.0.1:5000/api'

const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' }
})

// Request interceptor - token add karo
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) config.headers.Authorization = `Bearer ${token}`
    return config
  },
  (error) => Promise.reject(error)
)

// Response interceptor - 401 par logout
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

// ==========================================
// AUTH
// ==========================================
export const registerUser   = (data)           => api.post('/auth/register', data)
export const loginUser      = (data)           => api.post('/auth/login', data)
export const logoutUser     = ()               => api.post('/auth/logout')
export const getCurrentUser = ()               => api.get('/auth/me')
export const forgotPassword = (email)          => api.post('/auth/forgot-password', { email })
export const resetPassword  = (data, token)   => api.post('/auth/reset-password', data, {
  headers: { Authorization: `Bearer ${token}` }
})
export const socialLogin    = (idToken, provider) =>
  api.post('/auth/social-login', { id_token: idToken, provider })

// ==========================================
// CLIENTS
// ==========================================
export const getClients   = (search = '') => api.get(`/clients/?search=${search}`)
export const getClient    = (id)          => api.get(`/clients/${id}`)
export const createClient = (data)        => api.post('/clients/', data)
export const updateClient = (id, data)    => api.put(`/clients/${id}`, data)
export const deleteClient = (id)          => api.delete(`/clients/${id}`)

// ==========================================
// INVOICES
// ==========================================
export const getInvoices          = (status = '') => api.get(`/invoices/?status=${status}`)
export const getInvoice           = (id)          => api.get(`/invoices/${id}`)
export const createInvoice        = (data)        => api.post('/invoices/', data)
export const updateInvoice        = (id, data)    => api.put(`/invoices/${id}`, data)
export const deleteInvoice        = (id)          => api.delete(`/invoices/${id}`)
export const updateInvoiceStatus  = (id, status)  => api.patch(`/invoices/${id}/status`, { status })
export const downloadInvoicePdf   = (id)          => api.get(`/invoices/${id}/pdf`, { responseType: 'blob' })
export const emailInvoice         = (id)          => api.post(`/invoices/${id}/send-email`)

// ==========================================
// DASHBOARD
// ==========================================
export const getDashboard = () => api.get('/dashboard/')

export default api