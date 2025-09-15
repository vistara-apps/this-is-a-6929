import React, { useState } from 'react'
import { Wallet, TrendingUp, TrendingDown, RefreshCw, ExternalLink } from 'lucide-react'
import { MetricCard } from '../components/MetricCard'

interface Holding {
  symbol: string
  name: string
  amount: number
  value: number
  change24h: number
  allocation: number
}

interface Transaction {
  id: string
  type: 'buy' | 'sell'
  symbol: string
  amount: number
  price: number
  timestamp: string
  txHash: string
}

const mockHoldings: Holding[] = [
  { symbol: 'BONK', name: 'Bonk', amount: 1500000, value: 456.78, change24h: 12.3, allocation: 34.6 },
  { symbol: 'WIF', name: 'Dogwifhat', amount: 89.5, value: 209.53, change24h: -5.2, allocation: 15.9 },
  { symbol: 'PEPE', name: 'Pepe', amount: 50000000, value: 400.00, change24h: 8.7, allocation: 30.3 },
  { symbol: 'SOL', name: 'Solana', amount: 2.3, value: 253.90, change24h: 3.1, allocation: 19.2 },
]

const mockTransactions: Transaction[] = [
  {
    id: '1',
    type: 'buy',
    symbol: 'BONK',
    amount: 500000,
    price: 0.000012,
    timestamp: '2024-01-15T10:30:00Z',
    txHash: '5j7K9m3P8qR2sT4uV6wX7yZ9a1B2c3D4e5F6g7H8i9J0k1L2m3N4o5P6q7R8s9T0'
  },
  {
    id: '2',
    type: 'sell',
    symbol: 'WIF',
    amount: 10.5,
    price: 2.34,
    timestamp: '2024-01-15T09:15:00Z',
    txHash: '8i9J0k1L2m3N4o5P6q7R8s9T0u1V2w3X4y5Z6a7B8c9D0e1F2g3H4i5J6k7L8m9N0'
  },
  {
    id: '3',
    type: 'buy',
    symbol: 'PEPE',
    amount: 25000000,
    price: 0.000008,
    timestamp: '2024-01-14T16:45:00Z',
    txHash: '3N4o5P6q7R8s9T0u1V2w3X4y5Z6a7B8c9D0e1F2g3H4i5J6k7L8m9N0o1P2q3R4s5'
  },
]

export function Portfolio() {
  const [selectedTab, setSelectedTab] = useState<'holdings' | 'transactions'>('holdings')
  
  const totalValue = mockHoldings.reduce((sum, holding) => sum + holding.value, 0)
  const totalChange = mockHoldings.reduce((sum, holding) => sum + (holding.value * holding.change24h / 100), 0)
  const totalChangePercent = (totalChange / totalValue) * 100

  const formatNumber = (num: number, decimals = 2) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(decimals) + 'M'
    } else if (num >= 1000) {
      return (num / 1000).toFixed(decimals) + 'K'
    }
    return num.toFixed(decimals)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString()
  }

  const shortenHash = (hash: string) => {
    return `${hash.substring(0, 6)}...${hash.substring(hash.length - 6)}`
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-2">Portfolio</h1>
          <p className="text-text/60">Track your Solana memecoin holdings and performance</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="btn-secondary flex items-center gap-2">
            <RefreshCw className="w-4 h-4" />
            Refresh
          </button>
          <button className="btn-primary">
            Connect Wallet
          </button>
        </div>
      </div>

      {/* Portfolio Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Total Portfolio Value"
          value={`$${totalValue.toFixed(2)}`}
          change={totalChangePercent}
          changeType="percentage"
          variant={totalChangePercent >= 0 ? 'trendUp' : 'trendDown'}
        />
        <MetricCard
          title="24h Change"
          value={`$${totalChange.toFixed(2)}`}
          change={totalChangePercent}
          changeType="percentage"
          variant={totalChangePercent >= 0 ? 'trendUp' : 'trendDown'}
        />
        <MetricCard
          title="Holdings"
          value={mockHoldings.length}
          subtitle="Active positions"
        />
        <MetricCard
          title="Best Performer"
          value="BONK"
          change={12.3}
          changeType="percentage"
          variant="trendUp"
        />
      </div>

      {/* Tabs */}
      <div className="border-b border-surface">
        <nav className="flex space-x-8">
          <button
            onClick={() => setSelectedTab('holdings')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              selectedTab === 'holdings'
                ? 'border-primary text-primary'
                : 'border-transparent text-text/60 hover:text-text'
            }`}
          >
            Holdings
          </button>
          <button
            onClick={() => setSelectedTab('transactions')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              selectedTab === 'transactions'
                ? 'border-primary text-primary'
                : 'border-transparent text-text/60 hover:text-text'
            }`}
          >
            Transactions
          </button>
        </nav>
      </div>

      {/* Content */}
      {selectedTab === 'holdings' ? (
        <div className="card">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-surface">
                  <th className="text-left py-3 px-4 font-medium text-text/80">Asset</th>
                  <th className="text-left py-3 px-4 font-medium text-text/80">Amount</th>
                  <th className="text-left py-3 px-4 font-medium text-text/80">Value</th>
                  <th className="text-left py-3 px-4 font-medium text-text/80">24h Change</th>
                  <th className="text-left py-3 px-4 font-medium text-text/80">Allocation</th>
                </tr>
              </thead>
              <tbody>
                {mockHoldings.map((holding, index) => (
                  <tr key={index} className="border-b border-surface/50 hover:bg-bg/50">
                    <td className="py-4 px-4">
                      <div>
                        <div className="font-medium">{holding.symbol}</div>
                        <div className="text-sm text-text/60">{holding.name}</div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="font-medium">{formatNumber(holding.amount)}</div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="font-medium">${holding.value.toFixed(2)}</div>
                    </td>
                    <td className="py-4 px-4">
                      <div className={`flex items-center gap-1 ${
                        holding.change24h >= 0 ? 'text-success' : 'text-error'
                      }`}>
                        {holding.change24h >= 0 ? (
                          <TrendingUp className="w-4 h-4" />
                        ) : (
                          <TrendingDown className="w-4 h-4" />
                        )}
                        <span className="font-medium">
                          {holding.change24h >= 0 ? '+' : ''}{holding.change24h.toFixed(1)}%
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-bg rounded-full h-2 overflow-hidden">
                          <div 
                            className="h-full bg-primary rounded-full"
                            style={{ width: `${holding.allocation}%` }}
                          />
                        </div>
                        <span className="text-sm font-medium w-12">{holding.allocation}%</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="card">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-surface">
                  <th className="text-left py-3 px-4 font-medium text-text/80">Type</th>
                  <th className="text-left py-3 px-4 font-medium text-text/80">Asset</th>
                  <th className="text-left py-3 px-4 font-medium text-text/80">Amount</th>
                  <th className="text-left py-3 px-4 font-medium text-text/80">Price</th>
                  <th className="text-left py-3 px-4 font-medium text-text/80">Date</th>
                  <th className="text-left py-3 px-4 font-medium text-text/80">Transaction</th>
                </tr>
              </thead>
              <tbody>
                {mockTransactions.map((tx) => (
                  <tr key={tx.id} className="border-b border-surface/50 hover:bg-bg/50">
                    <td className="py-4 px-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        tx.type === 'buy' 
                          ? 'bg-success/10 text-success' 
                          : 'bg-error/10 text-error'
                      }`}>
                        {tx.type.toUpperCase()}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="font-medium">{tx.symbol}</div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="font-medium">{formatNumber(tx.amount)}</div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="font-medium">${tx.price.toFixed(6)}</div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="text-sm">{formatDate(tx.timestamp)}</div>
                    </td>
                    <td className="py-4 px-4">
                      <button className="flex items-center gap-1 text-primary hover:text-primary/80 text-sm">
                        {shortenHash(tx.txHash)}
                        <ExternalLink className="w-3 h-3" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}