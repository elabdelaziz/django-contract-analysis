import React, { useEffect } from 'react'
import { useAnalysisStore } from '../store/analysisStore'
import { motion } from 'framer-motion'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { useLanguage } from '../context/LanguageContext'
import { Skeleton } from '../components/ui/Skeleton'

export default function Dashboard() {
  const { stats, fetchStats } = useAnalysisStore()
  const { t } = useLanguage()

  useEffect(() => {
    fetchStats()
  }, [fetchStats])

  if (!stats) return <Skeleton variant="card" count={4} className="mb-4" />

  const pieData = [
    { name: t('analysis.high_risks'), value: stats.high_risk_count, color: '#ef4444' },
    { name: t('analysis.medium_risks'), value: stats.medium_risk_count, color: '#eab308' },
    { name: t('analysis.low_risks'), value: stats.low_risk_count, color: '#22c55e' }
  ]

  const StatCard = ({ title, value, delay }: { title: string, value: number | string, delay: number }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow"
    >
      <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">{title}</h3>
      <div className="text-3xl font-bold">{value}</div>
    </motion.div>
  )

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title={t('dashboard.total_docs')} value={stats.total_documents} delay={0.1} />
        <StatCard title={t('dashboard.high_risk')} value={stats.high_risk_count} delay={0.2} />
        <StatCard title={t('dashboard.medium_risk')} value={stats.medium_risk_count} delay={0.3} />
        <StatCard title={t('dashboard.low_risk')} value={stats.low_risk_count} delay={0.4} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <h3 className="text-lg font-bold mb-4">{t('dashboard.risk_trend')}</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={stats.recent_trend.slice().reverse()}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Line type="monotone" dataKey="score" stroke="#3b82f6" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <h3 className="text-lg font-bold mb-4">{t('dashboard.risk_distribution')}</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  )
}
