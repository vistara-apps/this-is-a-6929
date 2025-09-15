import React, { useState } from 'react'
import { AppShell } from './components/AppShell'
import { Dashboard } from './pages/Dashboard'
import { StrategyBuilder } from './pages/StrategyBuilder'
import { Portfolio } from './pages/Portfolio'
import { Alerts } from './pages/Alerts'
import { SocialSentiment } from './pages/SocialSentiment'
import { Settings } from './pages/Settings'

export type Page = 'dashboard' | 'strategy' | 'portfolio' | 'alerts' | 'sentiment' | 'settings'

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard')

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />
      case 'strategy':
        return <StrategyBuilder />
      case 'portfolio':
        return <Portfolio />
      case 'alerts':
        return <Alerts />
      case 'sentiment':
        return <SocialSentiment />
      case 'settings':
        return <Settings />
      default:
        return <Dashboard />
    }
  }

  return (
    <AppShell currentPage={currentPage} onPageChange={setCurrentPage}>
      {renderPage()}
    </AppShell>
  )
}

export default App