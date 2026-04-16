import axios from 'axios'
import { getAuthToken } from './auth'

const baseURL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:5264/api'

export const apiClient = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
})

apiClient.interceptors.request.use((config) => {
  const token = getAuthToken()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})
