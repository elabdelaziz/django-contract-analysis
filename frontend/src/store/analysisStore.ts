import { create } from 'zustand'
import { RiskAnalysis, DashboardStats } from '../types'
import { analysisApi } from '../api/analysis'

interface AnalysisStore {
  analyses: Record<string, RiskAnalysis>
  stats: DashboardStats | null
  fetchAnalysis: (documentId: string) => Promise<void>
  fetchStats: () => Promise<void>
}

export const useAnalysisStore = create<AnalysisStore>((set) => ({
  analyses: {},
  stats: null,
  fetchAnalysis: async (documentId: string) => {
    const { data } = await analysisApi.getAnalysis(documentId)
    set((state) => ({
      analyses: { ...state.analyses, [documentId]: data }
    }))
  },
  fetchStats: async () => {
    const { data } = await analysisApi.getDashboardStats()
    set({ stats: data })
  }
}))
