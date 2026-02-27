import { apiClient } from './client'
import { User } from '../types'

export const authApi = {
  register: (data: any) => apiClient.post<{ user: User, access: string, refresh: string }>('/auth/register/', data),
  login: (data: any) => apiClient.post<{ user: User, access: string, refresh: string }>('/auth/login/', data),
  logout: (refresh: string) => apiClient.post('/auth/logout/', { refresh }),
  getMe: () => apiClient.get<User>('/auth/me/'),
  updateMe: (data: Partial<User>) => apiClient.patch<User>('/auth/me/', data),
  refresh: (refresh: string) => apiClient.post<{ access: string }>('/auth/refresh/', { refresh })
}
