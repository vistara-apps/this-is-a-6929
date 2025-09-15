import React, { useState } from 'react'
import { 
  BarChart3, 
  Settings, 
  Target, 
  Wallet, 
  Bell, 
  MessageSquare, 
  Menu, 
  X,
  Bot,
  TrendingUp
} from 'lucide-react'
import type { Page } from '../App'

interface AppShellProps {
  children: React.ReactNode
  currentPage: Page
  onPageChange: (page: Page) => void
}

const navigation = [
  { id: 'dashboard' as Page, label: 'Dashboard', icon: BarChart3 },
  { id: 'strategy' as Page, label: 'Strategy Builder', icon: Bot },
  { id: 'portfolio' as Page, label: 'Portfolio', icon: Wallet },
  { id: 'alerts' as Page, label: 'Alerts', icon: Bell },
  { id: 'sentiment' as Page, label: 'Social Sentiment', icon: MessageSquare },
  { id: 'settings' as Page, label: 'Settings', icon: Settings },
]

export function AppShell({ children, currentPage, onPageChange }: AppShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-bg text-text">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="fixed inset-0 bg-black/50" onClick={() => setSidebarOpen(false)} />
          <div className="fixed inset-y-0 left-0 w-64 bg-surface border-r border-surface">
            <SidebarContent 
              currentPage={currentPage} 
              onPageChange={onPageChange}
              onClose={() => setSidebarOpen(false)}
            />
          </div>
        </div>
      )}

      {/* Desktop sidebar */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:w-64 lg:block">
        <div className="bg-surface border-r border-surface h-full">
          <SidebarContent currentPage={currentPage} onPageChange={onPageChange} />
        </div>
      </div>

      {/* Main content */}
      <div className="lg:pl-64">
        {/* Header */}
        <header className="bg-surface border-b border-surface px-4 py-3 lg:px-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 -m-2 hover:bg-bg rounded-md"
              >
                <Menu className="w-6 h-6" />
              </button>
              <div className="flex items-center gap-2">
                <TrendingUp className="w-6 h-6 text-accent" />
                <h1 className="text-xl font-semibold hidden sm:block">Solana Memecoin Mastermind</h1>
                <h1 className="text-xl font-semibold sm:hidden">SMM</h1>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="hidden sm:flex items-center gap-2 bg-success/10 px-3 py-1 rounded-full">
                <div className="w-2 h-2 bg-success rounded-full"></div>
                <span className="text-sm font-medium text-success">Premium</span>
              </div>
              <button className="btn-primary text-sm px-3 py-1">
                Connect Wallet
              </button>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="p-4 lg:p-6">
          {children}
        </main>
      </div>
    </div>
  )
}

function SidebarContent({ 
  currentPage, 
  onPageChange, 
  onClose 
}: { 
  currentPage: Page
  onPageChange: (page: Page) => void
  onClose?: () => void
}) {
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between p-6">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-8 h-8 text-accent" />
          <span className="text-lg font-bold">SMM</span>
        </div>
        {onClose && (
          <button onClick={onClose} className="lg:hidden p-1 -m-1">
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      <nav className="flex-1 px-4 space-y-1">
        {navigation.map((item) => {
          const Icon = item.icon
          const isActive = currentPage === item.id
          
          return (
            <button
              key={item.id}
              onClick={() => {
                onPageChange(item.id)
                onClose?.()
              }}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-left transition-colors ${
                isActive 
                  ? 'bg-primary text-white' 
                  : 'text-text/80 hover:bg-bg hover:text-text'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          )
        })}
      </nav>

      <div className="p-4 border-t border-surface">
        <div className="text-sm text-text/60">
          <div>Premium Plan</div>
          <div className="text-accent font-medium">$75/month</div>
        </div>
      </div>
    </div>
  )
}