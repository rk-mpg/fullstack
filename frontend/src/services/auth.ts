import { apiClient } from './api'
import type { AuthResponse, LoginRequest } from '../types/user'

const TOKEN_KEY = 'authToken'

export const getAuthToken = (): string | null => localStorage.getItem(TOKEN_KEY)

export const setAuthToken = (token: string): void => {
  localStorage.setItem(TOKEN_KEY, token)
}

export const clearAuthToken = (): void => {
  localStorage.removeItem(TOKEN_KEY)
}

export const login = async (request: LoginRequest): Promise<AuthResponse> => {
  const response = await apiClient.post<AuthResponse>('/auth/login', request)
  setAuthToken(response.data.accessToken)
  return response.data
}
