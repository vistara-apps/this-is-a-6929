import React from 'react'
import { MetricCard } from '../components/MetricCard'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, BarChart, Bar } from 'recharts'

// Mock data for demonstration
const portfolioData = [
  { time: '00:00', value: 1000 },
  { time: '04:00', value: 1050 },
  { time: '08:00', value: 980 },
  { time: '12:00', value: 1120 },
  { time: '16:00', value: 1250 },
  { time: '20:00', value: 1180 },
  { time: '24:00', value: 1320 },
]

const volumeData = [
  { time: '00:00', volume: 450 },
  { time: '04:00', volume: 320 },
  { time: '08:00', volume: 680 },
  { time: '12:00', volume: 920 },
  { time: '16:00', volume: 750 },
  { time: '20:00', volume: 580 },
  { time: '24:00', volume: 840 },
]

const topPerformers = [
  { symbol: 'BONK', change: 34.5, price: '$0.000012' },
  { symbol: 'WIF', change: 28.2, price: '$2.34' },
  { symbol: 'PEPE', change: 19.7, price: '$0.000008' },
  { symbol: 'DOGE', change: 15.3, price: '$0.12' },
]

const activeStrategies = [
  { name: 'RSI Momentum', status: 'active', pnl: 156.78, trades: 23 },
  { name: 'VWAP Breakout', status: 'active', pnl: 89.45, trades: 12 },
  { name: 'Social Sentiment', status: 'paused', pnl: -23.12, trades: 8 },
]

export function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
        <p className="text-text/60">Monitor your automated Solana memecoin strategies</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Portfolio Value"
          value="$1,320.45"
          change={8.2}
          changeType="percentage"
          variant="trendUp"
        />
        <MetricCard
          title="24h P&L"
          value="$103.67"
          change={12.5}
          changeType="percentage"
          variant="trendUp"
        />
        <MetricCard
          title="Active Strategies"
          value="3"
          subtitle="2 profitable, 1 paused"
        />
        <MetricCard
          title="Win Rate"
          value="68.4%"
          change={2.1}
          changeType="percentage"
          variant="trendUp"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Portfolio Performance */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Portfolio Performance</h2>
            <select className="select text-sm">
              <option>24H</option>
              <option>7D</option>
              <option>30D</option>
            </select>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={portfolioData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 20%, 25%)" />
                <XAxis 
                  dataKey="time" 
                  stroke="hsl(220, 10%, 60%)" 
                  fontSize={12}
                />
                <YAxis 
                  stroke="hsl(220, 10%, 60%)" 
                  fontSize={12}
                />
                <Line 
                  type="monotone" 
                  dataKey="value" 
                  stroke="hsl(170, 70%, 45%)" 
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Trading Volume */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Trading Volume</h2>
            <select className="select text-sm">
              <option>24H</option>
              <option>7D</option>
              <option>30D</option>
            </select>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={volumeData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 20%, 25%)" />
                <XAxis 
                  dataKey="time" 
                  stroke="hsl(220, 10%, 60%)" 
                  fontSize={12}
                />
                <YAxis 
                  stroke="hsl(220, 10%, 60%)" 
                  fontSize={12}
                />
                <Bar 
                  dataKey="volume" 
                  fill="hsl(220, 90%, 50%)" 
                  radius={[2, 2, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Strategies */}
        <div className="card">
          <h2 className="text-lg font-semibold mb-4">Active Strategies</h2>
          <div className="space-y-3">
            {activeStrategies.map((strategy, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-bg rounded-md">
                <div>
                  <div className="font-medium">{strategy.name}</div>
                  <div className="text-sm text-text/60">{strategy.trades} trades today</div>
                </div>
                <div className="text-right">
                  <div className={`font-medium ${strategy.pnl >= 0 ? 'text-success' : 'text-error'}`}>
                    {strategy.pnl >= 0 ? '+' : ''}${strategy.pnl}
                  </div>
                  <div className={`text-xs px-2 py-1 rounded-full ${
                    strategy.status === 'active' 
                      ? 'bg-success/10 text-success' 
                      : 'bg-text/10 text-text/60'
                  }`}>
                    {strategy.status}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <button className="btn-primary w-full mt-4">
            View All Strategies
          </button>
        </div>

        {/* Top Performers */}
        <div className="card">
          <h2 className="text-lg font-semibold mb-4">Top Performers (24h)</h2>
          <div className="space-y-3">
            {topPerformers.map((coin, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-bg rounded-md">
                <div>
                  <div className="font-medium">{coin.symbol}</div>
                  <div className="text-sm text-text/60">{coin.price}</div>
                </div>
                <div className="text-success font-medium">
                  +{coin.change}%
                </div>
              </div>
            ))}
          </div>
          <button className="btn-secondary w-full mt-4">
            View Market
          </button>
        </div>
      </div>
    </div>
  )
}