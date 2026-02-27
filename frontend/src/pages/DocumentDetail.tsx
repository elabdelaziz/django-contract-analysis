import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAnalysisStore } from '../store/analysisStore'
import { useLanguage } from '../context/LanguageContext'
import { Skeleton } from '../components/ui/Skeleton'
import { RiskBadge } from '../components/ui/RiskBadge'
import { Button } from '../components/ui/Button'
import ChatPage from './ChatPage'

export default function DocumentDetail() {
  const { id } = useParams<{ id: string }>()
  const { analyses, fetchAnalysis } = useAnalysisStore()
  const { t } = useLanguage()
  const navigate = useNavigate()
  const [chatOpen, setChatOpen] = useState(false)

  useEffect(() => {
    if (id && !analyses[id]) {
      fetchAnalysis(id).catch(() => navigate('/documents'))
    }
  }, [id, fetchAnalysis, analyses, navigate])

  const analysis = id ? analyses[id] : null

  if (!analysis) return <Skeleton variant="card" count={3} />

  const renderItems = (severity: string) => {
    const items = analysis.items.filter(i => i.severity === severity)
    if (items.length === 0) return null

    return (
      <div className="mb-6">
        <h4 className="text-lg font-semibold mb-3 capitalize">{severity} Risk Issues</h4>
        <div className="space-y-3">
          {items.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white dark:bg-gray-800 p-4 rounded border-l-4 shadow-sm"
              style={{ borderColor: severity === 'high' ? '#ef4444' : severity === 'medium' ? '#eab308' : '#22c55e' }}
            >
              <div className="flex justify-between items-start mb-2">
                <span className="font-medium">{item.category}</span>
                <span className="text-sm text-gray-500">{t('analysis.page')} {item.page_number}</span>
              </div>
              <p className="text-gray-700 dark:text-gray-300">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-full gap-6">
      <div className={`flex-1 transition-all ${chatOpen ? 'w-2/3' : 'w-full'}`}>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow mb-6 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold mb-2">{t('analysis.overall_score')}: {analysis.overall_risk_score}/100</h2>
            <p className="text-gray-600 dark:text-gray-400">{analysis.summary}</p>
          </div>
          <Button onClick={() => setChatOpen(!chatOpen)}>{t('documents.chat')}</Button>
        </div>

        {renderItems('high')}
        {renderItems('medium')}
        {renderItems('low')}
      </div>

      {chatOpen && (
        <div className="w-1/3 border-l rtl:border-r rtl:border-l-0 border-gray-200 dark:border-gray-700 h-[calc(100vh-8rem)] sticky top-0 overflow-hidden">
           <ChatPage documentId={id!} onClose={() => setChatOpen(false)} />
        </div>
      )}
    </div>
  )
}
