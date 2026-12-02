import axios from 'axios'

const base = import.meta.env.VITE_API_URL || '/api'
export const API_ROOT = base.replace(/\/api\/?$/, '')

export const api = axios.create({ baseURL: base })

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('admin_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

export function assetUrl(path) {
  if (!path) return ''
  if (/^https?:\/\//i.test(path)) return path
  return `${API_ROOT}${path}`
}