export interface User {
  id: string
  firstName: string
  lastName: string
  email: string
  createdAtUtc: string
}

export interface CreateUserRequest {
  firstName: string
  lastName: string
  email: string
}

export interface UpdateUserRequest extends CreateUserRequest {}

export interface LoginRequest {
  username: string
  password: string
}

export interface AuthResponse {
  accessToken: string
  expiresAtUtc: string
}
