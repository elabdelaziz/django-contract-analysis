import { apiClient } from './client'
import { RiskAnalysis, RiskItem, DashboardStats } from '../types'

export const analysisApi = {
  getAnalysis: (documentId: string) => apiClient.get<RiskAnalysis>(`/analysis/${documentId}/`),
  getRiskItems: (documentId: string, severity?: string) => 
    apiClient.get<RiskItem[]>(`/analysis/${documentId}/items/${severity ? `?severity=${severity}` : ''}`),
  getDashboardStats: () => apiClient.get<DashboardStats>('/analysis/dashboard/stats/'),
  sendChatMessage: (documentId: string, question: string) => 
    apiClient.post<{answer: string, sources: number[]}>(`/analysis/${documentId}/chat/`, { question })
}
