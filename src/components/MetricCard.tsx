import React from 'react'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

export interface MetricCardProps {
  title: string
  value: string | number
  change?: number
  changeType?: 'currency' | 'percentage'
  variant?: 'default' | 'trendUp' | 'trendDown'
  subtitle?: string
  className?: string
}

export function MetricCard({ 
  title, 
  value, 
  change, 
  changeType = 'percentage',
  variant = 'default',
  subtitle,
  className = ''
}: MetricCardProps) {
  const getTrendIcon = () => {
    if (change === undefined || change === 0) return <Minus className="w-4 h-4" />
    return change > 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />
  }

  const getTrendColor = () => {
    if (change === undefined || change === 0) return 'text-text/60'
    return change > 0 ? 'text-success' : 'text-error'
  }

  const formatChange = () => {
    if (change === undefined) return ''
    const prefix = change > 0 ? '+' : ''
    const suffix = changeType === 'percentage' ? '%' : ''
    return `${prefix}${change}${suffix}`
  }

  return (
    <div className={`card ${className}`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h3 className="text-sm font-medium text-text/80 mb-1">{title}</h3>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold">{value}</span>
            {change !== undefined && (
              <div className={`flex items-center gap-1 ${getTrendColor()}`}>
                {getTrendIcon()}
                <span className="text-sm font-medium">{formatChange()}</span>
              </div>
            )}
          </div>
          {subtitle && (
            <p className="text-sm text-text/60 mt-1">{subtitle}</p>
          )}
        </div>
      </div>
    </div>
  )
}