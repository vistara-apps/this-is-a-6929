import React, { useState } from 'react'
import { Bell, Plus, Trash2, Edit, TrendingUp, TrendingDown } from 'lucide-react'

interface Alert {
  id: string
  type: 'price' | 'indicator' | 'social'
  symbol: string
  condition: string
  value: number
  status: 'active' | 'triggered' | 'paused'
  createdAt: string
  triggeredAt?: string
}

const mockAlerts: Alert[] = [
  {
    id: '1',
    type: 'price',
    symbol: 'BONK',
    condition: 'above',
    value: 0.000015,
    status: 'active',
    createdAt: '2024-01-15T10:00:00Z'
  },
  {
    id: '2',
    type: 'indicator',
    symbol: 'WIF',
    condition: 'RSI below',
    value: 30,
    status: 'triggered',
    createdAt: '2024-01-14T15:30:00Z',
    triggeredAt: '2024-01-15T08:45:00Z'
  },
  {
    id: '3',
    type: 'social',
    symbol: 'PEPE',
    condition: 'sentiment above',
    value: 0.8,
    status: 'active',
    createdAt: '2024-01-13T12:15:00Z'
  }
]

export function Alerts() {
  const [alerts, setAlerts] = useState<Alert[]>(mockAlerts)
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [newAlert, setNewAlert] = useState({
    type: 'price' as Alert['type'],
    symbol: 'BONK',
    condition: 'above',
    value: 0,
  })

  const handleCreateAlert = () => {
    const alert: Alert = {
      id: Math.random().toString(36).substr(2, 9),
      type: newAlert.type,
      symbol: newAlert.symbol,
      condition: newAlert.condition,
      value: newAlert.value,
      status: 'active',
      createdAt: new Date().toISOString(),
    }
    
    setAlerts(prev => [alert, ...prev])
    setShowCreateForm(false)
    setNewAlert({
      type: 'price',
      symbol: 'BONK',
      condition: 'above',
      value: 0,
    })
  }

  const handleDeleteAlert = (id: string) => {
    setAlerts(prev => prev.filter(alert => alert.id !== id))
  }

  const getAlertIcon = (type: Alert['type']) => {
    switch (type) {
      case 'price':
        return <TrendingUp className="w-4 h-4" />
      case 'indicator':
        return <TrendingDown className="w-4 h-4" />
      case 'social':
        return <Bell className="w-4 h-4" />
    }
  }

  const getStatusColor = (status: Alert['status']) => {
    switch (status) {
      case 'active':
        return 'bg-success/10 text-success'
      case 'triggered':
        return 'bg-primary/10 text-primary'
      case 'paused':
        return 'bg-text/10 text-text/60'
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString()
  }

  const formatCondition = (alert: Alert) => {
    switch (alert.type) {
      case 'price':
        return `Price ${alert.condition} $${alert.value}`
      case 'indicator':
        return `${alert.condition} ${alert.value}`
      case 'social':
        return `${alert.condition} ${alert.value}`
      default:
        return alert.condition
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-2">Alerts</h1>
          <p className="text-text/60">Manage your trading alerts and notifications</p>
        </div>
        <button 
          className="btn-primary flex items-center gap-2"
          onClick={() => setShowCreateForm(true)}
        >
          <Plus className="w-4 h-4" />
          Create Alert
        </button>
      </div>

      {/* Alert Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-success/10 rounded-md">
              <Bell className="w-5 h-5 text-success" />
            </div>
            <div>
              <div className="text-2xl font-bold">{alerts.filter(a => a.status === 'active').length}</div>
              <div className="text-sm text-text/60">Active Alerts</div>
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-md">
              <TrendingUp className="w-5 h-5 text-primary" />
            </div>
            <div>
              <div className="text-2xl font-bold">{alerts.filter(a => a.status === 'triggered').length}</div>
              <div className="text-sm text-text/60">Triggered</div>
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-text/10 rounded-md">
              <TrendingDown className="w-5 h-5 text-text/60" />
            </div>
            <div>
              <div className="text-2xl font-bold">{alerts.length}</div>
              <div className="text-sm text-text/60">Total Alerts</div>
            </div>
          </div>
        </div>
      </div>

      {/* Create Alert Form */}
      {showCreateForm && (
        <div className="card">
          <h2 className="text-lg font-semibold mb-4">Create New Alert</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Alert Type</label>
              <select 
                className="select w-full"
                value={newAlert.type}
                onChange={(e) => setNewAlert(prev => ({ ...prev, type: e.target.value as Alert['type'] }))}
              >
                <option value="price">Price Alert</option>
                <option value="indicator">Technical Indicator</option>
                <option value="social">Social Sentiment</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Symbol</label>
              <select 
                className="select w-full"
                value={newAlert.symbol}
                onChange={(e) => setNewAlert(prev => ({ ...prev, symbol: e.target.value }))}
              >
                <option value="BONK">BONK</option>
                <option value="WIF">WIF</option>
                <option value="PEPE">PEPE</option>
                <option value="SOL">SOL</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Condition</label>
              <select 
                className="select w-full"
                value={newAlert.condition}
                onChange={(e) => setNewAlert(prev => ({ ...prev, condition: e.target.value }))}
              >
                {newAlert.type === 'price' && (
                  <>
                    <option value="above">Above</option>
                    <option value="below">Below</option>
                  </>
                )}
                {newAlert.type === 'indicator' && (
                  <>
                    <option value="RSI above">RSI Above</option>
                    <option value="RSI below">RSI Below</option>
                    <option value="VWAP cross">VWAP Cross</option>
                  </>
                )}
                {newAlert.type === 'social' && (
                  <>
                    <option value="sentiment above">Sentiment Above</option>
                    <option value="sentiment below">Sentiment Below</option>
                  </>
                )}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Value</label>
              <input
                type="number"
                step={newAlert.type === 'price' ? '0.000001' : newAlert.type === 'social' ? '0.1' : '1'}
                className="input w-full"
                placeholder="Enter value"
                value={newAlert.value}
                onChange={(e) => setNewAlert(prev => ({ ...prev, value: parseFloat(e.target.value) || 0 }))}
              />
            </div>
          </div>
          
          <div className="flex gap-3 mt-6">
            <button 
              className="btn-secondary"
              onClick={() => setShowCreateForm(false)}
            >
              Cancel
            </button>
            <button 
              className="btn-primary"
              onClick={handleCreateAlert}
            >
              Create Alert
            </button>
          </div>
        </div>
      )}

      {/* Alerts List */}
      <div className="card">
        <h2 className="text-lg font-semibold mb-4">Your Alerts</h2>
        
        {alerts.length === 0 ? (
          <div className="text-center py-8">
            <Bell className="w-12 h-12 text-text/40 mx-auto mb-4" />
            <p className="text-text/60">No alerts configured yet</p>
            <button 
              className="btn-primary mt-4"
              onClick={() => setShowCreateForm(true)}
            >
              Create your first alert
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {alerts.map((alert) => (
              <div key={alert.id} className="flex items-center justify-between p-4 bg-bg rounded-md border border-surface">
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-surface rounded-md">
                    {getAlertIcon(alert.type)}
                  </div>
                  
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium">{alert.symbol}</span>
                      <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(alert.status)}`}>
                        {alert.status}
                      </span>
                    </div>
                    <div className="text-sm text-text/80">{formatCondition(alert)}</div>
                    <div className="text-xs text-text/60 mt-1">
                      Created: {formatDate(alert.createdAt)}
                      {alert.triggeredAt && (
                        <span className="ml-2">• Triggered: {formatDate(alert.triggeredAt)}</span>
                      )}
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <button className="p-2 hover:bg-surface rounded-md">
                    <Edit className="w-4 h-4" />
                  </button>
                  <button 
                    className="p-2 hover:bg-surface rounded-md text-error"
                    onClick={() => handleDeleteAlert(alert.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}