import { apiClient } from './api'
import type { CreateUserRequest, UpdateUserRequest, User } from '../types/user'

export const userService = {
  async getUsers(): Promise<User[]> {
    const response = await apiClient.get<User[]>('/users')
    return response.data
  },

  async getUser(id: string): Promise<User> {
    const response = await apiClient.get<User>(`/users/${id}`)
    return response.data
  },

  async createUser(payload: CreateUserRequest): Promise<User> {
    const response = await apiClient.post<User>('/users', payload)
    return response.data
  },

  async updateUser(id: string, payload: UpdateUserRequest): Promise<User> {
    const response = await apiClient.put<User>(`/users/${id}`, payload)
    return response.data
  },

  async deleteUser(id: string): Promise<void> {
    await apiClient.delete(`/users/${id}`)
  },
}
