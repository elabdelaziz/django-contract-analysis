export type UserRole = 'admin' | 'analyst'
export type Language = 'en' | 'ar'
export type Direction = 'ltr' | 'rtl'
export type DocumentStatus = 'pending' | 'processing' | 'done' | 'failed'
export type RiskSeverity = 'high' | 'medium' | 'low'

export interface User {
  id: string
  email: string
  role: UserRole
  language_preference: Language
}

export interface Document {
  id: string
  filename: string
  status: DocumentStatus
  uploaded_at: string
  file_url: string
}

export interface RiskItem {
  id: string
  category: string
  severity: RiskSeverity
  description: string
  page_number: number
  chunk_text: string
}

export interface RiskAnalysis {
  id: string
  document: string
  overall_risk_score: number
  summary: string
  model_used: string
  processing_time: number
  created_at: string
  items: RiskItem[]
}

export interface DashboardStats {
  total_documents: number
  high_risk_count: number
  medium_risk_count: number
  low_risk_count: number
  average_score: number
  recent_trend: Array<{ date: string; score: number }>
}

export interface CMSBlock {
  id: string
  type: 'rich_text' | 'code' | 'image' | 'callout'
  value: unknown
}

export interface HelpPage {
  title: string
  slug: string
  body: CMSBlock[]
}

export interface ApiError {
  error: boolean
  status_code: number
  detail: Record<string, string[]> | string
}
