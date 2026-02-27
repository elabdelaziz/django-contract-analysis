import { apiClient } from './client'
import { Document } from '../types'

export const documentsApi = {
  listDocuments: () => apiClient.get<Document[]>('/documents/'),
  getDocument: (id: string) => apiClient.get<Document>(`/documents/${id}/`),
  uploadDocument: (file: File) => {
    const formData = new FormData()
    formData.append('file', file)
    return apiClient.post<Document>('/documents/', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
  },
  deleteDocument: (id: string) => apiClient.delete(`/documents/${id}/`),
  pollDocumentStatus: (id: string) => apiClient.get<{status: string}>(`/documents/${id}/status/`)
}
