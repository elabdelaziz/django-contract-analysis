import { create } from 'zustand'
import { Document } from '../types'
import { documentsApi } from '../api/documents'

interface DocumentStore {
  documents: Document[]
  isUploading: boolean
  fetchDocuments: () => Promise<void>
  uploadDocument: (file: File) => Promise<void>
  deleteDocument: (id: string) => Promise<void>
  pollStatus: (id: string) => void
}

export const useDocumentStore = create<DocumentStore>((set, get) => ({
  documents: [],
  isUploading: false,
  fetchDocuments: async () => {
    const { data } = await documentsApi.listDocuments()
    set({ documents: data })
  },
  uploadDocument: async (file: File) => {
    set({ isUploading: true })
    try {
      const { data } = await documentsApi.uploadDocument(file)
      set((state) => ({ documents: [data, ...state.documents] }))
    } finally {
      set({ isUploading: false })
    }
  },
  deleteDocument: async (id: string) => {
    await documentsApi.deleteDocument(id)
    set((state) => ({ documents: state.documents.filter(d => d.id !== id) }))
  },
  pollStatus: async (id: string) => {
    try {
      const { data } = await documentsApi.pollDocumentStatus(id)
      set((state) => ({
        documents: state.documents.map(d => 
          d.id === id ? { ...d, status: data.status as any } : d
        )
      }))
    } catch (e) {
      console.error(e)
    }
  }
}))
