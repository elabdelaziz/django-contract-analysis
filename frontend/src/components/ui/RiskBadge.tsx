import React from 'react'
import { RiskSeverity } from '../../types'

export interface RiskBadgeProps {
  severity: RiskSeverity
  animated?: boolean
}

export const RiskBadge: React.FC<RiskBadgeProps> = ({ severity, animated = false }) => {
  const colors = {
    high: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300',
    medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300',
    low: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
  }

  return (
    <span 
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium uppercase ${colors[severity]} ${animated && severity === 'high' ? 'animate-pulse' : ''}`}
      aria-label={`Severity: ${severity}`}
    >
      {severity}
    </span>
  )
}
