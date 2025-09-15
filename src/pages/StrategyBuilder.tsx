import React, { useState } from 'react'
import { Bot, TrendingUp, Settings, Play, Pause, Save } from 'lucide-react'

interface Strategy {
  id: string
  name: string
  indicators: string[]
  riskLevel: 'low' | 'medium' | 'high'
  status: 'active' | 'paused' | 'draft'
  backtestResults?: {
    totalReturn: number
    winRate: number
    maxDrawdown: number
    trades: number
  }
}

const mockStrategies: Strategy[] = [
  {
    id: '1',
    name: 'RSI Momentum',
    indicators: ['RSI', 'VWAP'],
    riskLevel: 'medium',
    status: 'active',
    backtestResults: {
      totalReturn: 23.5,
      winRate: 68.4,
      maxDrawdown: -12.3,
      trades: 156
    }
  },
  {
    id: '2',
    name: 'Social Sentiment Bot',
    indicators: ['Social Volume', 'Price Action'],
    riskLevel: 'high',
    status: 'paused',
    backtestResults: {
      totalReturn: 45.2,
      winRate: 54.2,
      maxDrawdown: -28.7,
      trades: 89
    }
  }
]

export function StrategyBuilder() {
  const [strategies, setStrategies] = useState<Strategy[]>(mockStrategies)
  const [selectedStrategy, setSelectedStrategy] = useState<string | null>(null)
  const [newStrategy, setNewStrategy] = useState({
    name: '',
    token: 'BONK',
    indicators: {
      rsi: { enabled: false, buyThreshold: 30, sellThreshold: 70 },
      vwap: { enabled: false, crossover: true },
      socialSentiment: { enabled: false, threshold: 0.6 }
    },
    riskManagement: {
      stopLoss: 5,
      takeProfit: 15,
      positionSize: 10
    }
  })

  const handleIndicatorChange = (indicator: string, field: string, value: any) => {
    setNewStrategy(prev => ({
      ...prev,
      indicators: {
        ...prev.indicators,
        [indicator]: {
          ...prev.indicators[indicator as keyof typeof prev.indicators],
          [field]: value
        }
      }
    }))
  }

  const handleRiskChange = (field: string, value: number) => {
    setNewStrategy(prev => ({
      ...prev,
      riskManagement: {
        ...prev.riskManagement,
        [field]: value
      }
    }))
  }

  const runBacktest = () => {
    // Mock backtest results
    const mockResults = {
      totalReturn: Math.random() * 50 - 10,
      winRate: Math.random() * 40 + 50,
      maxDrawdown: -(Math.random() * 30 + 5),
      trades: Math.floor(Math.random() * 200 + 50)
    }
    
    alert(`Backtest Results:
Total Return: ${mockResults.totalReturn.toFixed(1)}%
Win Rate: ${mockResults.winRate.toFixed(1)}%
Max Drawdown: ${mockResults.maxDrawdown.toFixed(1)}%
Total Trades: ${mockResults.trades}`)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-2">Strategy Builder</h1>
          <p className="text-text/60">Create and manage your automated trading strategies</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <Bot className="w-4 h-4" />
          New Strategy
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Strategy Form */}
        <div className="space-y-6">
          <div className="card">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Settings className="w-5 h-5" />
              Strategy Configuration
            </h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Strategy Name</label>
                <input
                  type="text"
                  className="input w-full"
                  placeholder="Enter strategy name"
                  value={newStrategy.name}
                  onChange={(e) => setNewStrategy(prev => ({ ...prev, name: e.target.value }))}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Target Token</label>
                <select 
                  className="select w-full"
                  value={newStrategy.token}
                  onChange={(e) => setNewStrategy(prev => ({ ...prev, token: e.target.value }))}
                >
                  <option value="BONK">BONK</option>
                  <option value="WIF">WIF</option>
                  <option value="PEPE">PEPE</option>
                  <option value="DOGE">DOGE</option>
                </select>
              </div>
            </div>
          </div>

          {/* Technical Indicators */}
          <div className="card">
            <h3 className="text-lg font-semibold mb-4">Technical Indicators</h3>
            
            <div className="space-y-4">
              {/* RSI */}
              <div className="p-4 bg-bg rounded-md">
                <div className="flex items-center justify-between mb-3">
                  <label className="font-medium">RSI (Relative Strength Index)</label>
                  <input
                    type="checkbox"
                    className="w-4 h-4"
                    checked={newStrategy.indicators.rsi.enabled}
                    onChange={(e) => handleIndicatorChange('rsi', 'enabled', e.target.checked)}
                  />
                </div>
                {newStrategy.indicators.rsi.enabled && (
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm text-text/80 mb-1">Buy Threshold</label>
                      <input
                        type="number"
                        className="input w-full text-sm"
                        value={newStrategy.indicators.rsi.buyThreshold}
                        onChange={(e) => handleIndicatorChange('rsi', 'buyThreshold', parseInt(e.target.value))}
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-text/80 mb-1">Sell Threshold</label>
                      <input
                        type="number"
                        className="input w-full text-sm"
                        value={newStrategy.indicators.rsi.sellThreshold}
                        onChange={(e) => handleIndicatorChange('rsi', 'sellThreshold', parseInt(e.target.value))}
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* VWAP */}
              <div className="p-4 bg-bg rounded-md">
                <div className="flex items-center justify-between mb-3">
                  <label className="font-medium">VWAP (Volume Weighted Average Price)</label>
                  <input
                    type="checkbox"
                    className="w-4 h-4"
                    checked={newStrategy.indicators.vwap.enabled}
                    onChange={(e) => handleIndicatorChange('vwap', 'enabled', e.target.checked)}
                  />
                </div>
                {newStrategy.indicators.vwap.enabled && (
                  <div>
                    <label className="flex items-center gap-2 text-sm">
                      <input
                        type="checkbox"
                        checked={newStrategy.indicators.vwap.crossover}
                        onChange={(e) => handleIndicatorChange('vwap', 'crossover', e.target.checked)}
                      />
                      Trade on VWAP crossover
                    </label>
                  </div>
                )}
              </div>

              {/* Social Sentiment */}
              <div className="p-4 bg-bg rounded-md">
                <div className="flex items-center justify-between mb-3">
                  <label className="font-medium">Social Sentiment</label>
                  <input
                    type="checkbox"
                    className="w-4 h-4"
                    checked={newStrategy.indicators.socialSentiment.enabled}
                    onChange={(e) => handleIndicatorChange('socialSentiment', 'enabled', e.target.checked)}
                  />
                </div>
                {newStrategy.indicators.socialSentiment.enabled && (
                  <div>
                    <label className="block text-sm text-text/80 mb-1">Sentiment Threshold</label>
                    <input
                      type="number"
                      step="0.1"
                      min="0"
                      max="1"
                      className="input w-full text-sm"
                      value={newStrategy.indicators.socialSentiment.threshold}
                      onChange={(e) => handleIndicatorChange('socialSentiment', 'threshold', parseFloat(e.target.value))}
                    />
                    <p className="text-xs text-text/60 mt-1">0 = Very Negative, 1 = Very Positive</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Risk Management */}
          <div className="card">
            <h3 className="text-lg font-semibold mb-4">Risk Management</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Stop Loss (%)</label>
                <input
                  type="number"
                  className="input w-full"
                  value={newStrategy.riskManagement.stopLoss}
                  onChange={(e) => handleRiskChange('stopLoss', parseFloat(e.target.value))}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Take Profit (%)</label>
                <input
                  type="number"
                  className="input w-full"
                  value={newStrategy.riskManagement.takeProfit}
                  onChange={(e) => handleRiskChange('takeProfit', parseFloat(e.target.value))}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Position Size (% of portfolio)</label>
                <input
                  type="number"
                  className="input w-full"
                  value={newStrategy.riskManagement.positionSize}
                  onChange={(e) => handleRiskChange('positionSize', parseFloat(e.target.value))}
                />
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button className="btn-secondary flex-1" onClick={runBacktest}>
                Run Backtest
              </button>
              <button className="btn-primary flex-1 flex items-center justify-center gap-2">
                <Save className="w-4 h-4" />
                Save Strategy
              </button>
            </div>
          </div>
        </div>

        {/* Existing Strategies */}
        <div className="card">
          <h2 className="text-lg font-semibold mb-4">Your Strategies</h2>
          
          <div className="space-y-4">
            {strategies.map((strategy) => (
              <div key={strategy.id} className="p-4 bg-bg rounded-md border border-surface">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-medium">{strategy.name}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      {strategy.indicators.map((indicator, idx) => (
                        <span key={idx} className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
                          {indicator}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      strategy.status === 'active' 
                        ? 'bg-success/10 text-success' 
                        : strategy.status === 'paused'
                        ? 'bg-text/10 text-text/60'
                        : 'bg-primary/10 text-primary'
                    }`}>
                      {strategy.status}
                    </span>
                    <button className="p-1 hover:bg-surface rounded">
                      {strategy.status === 'active' ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {strategy.backtestResults && (
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <span className="text-text/60">Total Return:</span>
                      <span className={`ml-2 font-medium ${
                        strategy.backtestResults.totalReturn >= 0 ? 'text-success' : 'text-error'
                      }`}>
                        {strategy.backtestResults.totalReturn >= 0 ? '+' : ''}{strategy.backtestResults.totalReturn}%
                      </span>
                    </div>
                    <div>
                      <span className="text-text/60">Win Rate:</span>
                      <span className="ml-2 font-medium">{strategy.backtestResults.winRate}%</span>
                    </div>
                    <div>
                      <span className="text-text/60">Max Drawdown:</span>
                      <span className="ml-2 font-medium text-error">{strategy.backtestResults.maxDrawdown}%</span>
                    </div>
                    <div>
                      <span className="text-text/60">Trades:</span>
                      <span className="ml-2 font-medium">{strategy.backtestResults.trades}</span>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}