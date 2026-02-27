import { apiClient } from './client'
import { HelpPage } from '../types'

export const cmsApi = {
  listHelpPages: () => apiClient.get<HelpPage[]>('/cms/help/'),
  getHelpPage: (slug: string) => apiClient.get<HelpPage>(`/cms/help/${slug}/`)
}
