import React, { useState } from 'react'
import { Settings as SettingsIcon, User, Bell, Shield, CreditCard, Trash2 } from 'lucide-react'

export function Settings() {
  const [activeTab, setActiveTab] = useState('profile')
  const [profile, setProfile] = useState({
    email: 'user@example.com',
    notifications: {
      email: true,
      push: true,
      trading: true,
      social: false,
    },
    trading: {
      riskLevel: 'medium',
      autoTrade: true,
      maxDailyLoss: 5,
      maxPositionSize: 10,
    }
  })

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'trading', label: 'Trading', icon: SettingsIcon },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'subscription', label: 'Subscription', icon: CreditCard },
  ]

  const handleProfileUpdate = (field: string, value: any) => {
    setProfile(prev => ({ ...prev, [field]: value }))
  }

  const handleNestedUpdate = (section: string, field: string, value: any) => {
    setProfile(prev => ({
      ...prev,
      [section]: { ...prev[section as keyof typeof prev], [field]: value }
    }))
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2">Settings</h1>
        <p className="text-text/60">Manage your account preferences and trading configuration</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <nav className="space-y-1">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-left transition-colors ${
                    activeTab === tab.id 
                      ? 'bg-primary text-white' 
                      : 'text-text/80 hover:bg-surface'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{tab.label}</span>
                </button>
              )
            })}
          </nav>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          {activeTab === 'profile' && (
            <div className="card">
              <h2 className="text-lg font-semibold mb-6">Profile Information</h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Email Address</label>
                  <input
                    type="email"
                    className="input w-full"
                    value={profile.email}
                    onChange={(e) => handleProfileUpdate('email', e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Solana Wallet Address</label>
                  <div className="flex gap-3">
                    <input
                      type="text"
                      className="input flex-1"
                      placeholder="Connect your Solana wallet"
                      disabled
                    />
                    <button className="btn-primary">
                      Connect Wallet
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Time Zone</label>
                  <select className="select w-full">
                    <option>UTC-8 (Pacific Time)</option>
                    <option>UTC-5 (Eastern Time)</option>
                    <option>UTC+0 (GMT)</option>
                    <option>UTC+1 (Central European Time)</option>
                  </select>
                </div>

                <button className="btn-primary">
                  Save Changes
                </button>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="card">
              <h2 className="text-lg font-semibold mb-6">Notification Preferences</h2>
              
              <div className="space-y-6">
                <div className="space-y-4">
                  <h3 className="font-medium">General Notifications</h3>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">Email Notifications</div>
                      <div className="text-sm text-text/60">Receive notifications via email</div>
                    </div>
                    <input
                      type="checkbox"
                      className="w-4 h-4"
                      checked={profile.notifications.email}
                      onChange={(e) => handleNestedUpdate('notifications', 'email', e.target.checked)}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">Push Notifications</div>
                      <div className="text-sm text-text/60">Receive browser push notifications</div>
                    </div>
                    <input
                      type="checkbox"
                      className="w-4 h-4"
                      checked={profile.notifications.push}
                      onChange={(e) => handleNestedUpdate('notifications', 'push', e.target.checked)}
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-medium">Trading Notifications</h3>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">Trading Alerts</div>
                      <div className="text-sm text-text/60">Get notified when alerts are triggered</div>
                    </div>
                    <input
                      type="checkbox"
                      className="w-4 h-4"
                      checked={profile.notifications.trading}
                      onChange={(e) => handleNestedUpdate('notifications', 'trading', e.target.checked)}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">Social Sentiment Alerts</div>
                      <div className="text-sm text-text/60">Notifications for significant sentiment changes</div>
                    </div>
                    <input
                      type="checkbox"
                      className="w-4 h-4"
                      checked={profile.notifications.social}
                      onChange={(e) => handleNestedUpdate('notifications', 'social', e.target.checked)}
                    />
                  </div>
                </div>

                <button className="btn-primary">
                  Save Preferences
                </button>
              </div>
            </div>
          )}

          {activeTab === 'trading' && (
            <div className="card">
              <h2 className="text-lg font-semibold mb-6">Trading Configuration</h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Risk Level</label>
                  <select 
                    className="select w-full"
                    value={profile.trading.riskLevel}
                    onChange={(e) => handleNestedUpdate('trading', 'riskLevel', e.target.value)}
                  >
                    <option value="conservative">Conservative</option>
                    <option value="medium">Medium</option>
                    <option value="aggressive">Aggressive</option>
                  </select>
                  <p className="text-sm text-text/60 mt-1">
                    Determines default position sizing and risk parameters
                  </p>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Auto-Trading</div>
                    <div className="text-sm text-text/60">Allow strategies to execute trades automatically</div>
                  </div>
                  <input
                    type="checkbox"
                    className="w-4 h-4"
                    checked={profile.trading.autoTrade}
                    onChange={(e) => handleNestedUpdate('trading', 'autoTrade', e.target.checked)}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Max Daily Loss (%)</label>
                  <input
                    type="number"
                    min="1"
                    max="20"
                    className="input w-full"
                    value={profile.trading.maxDailyLoss}
                    onChange={(e) => handleNestedUpdate('trading', 'maxDailyLoss', parseFloat(e.target.value))}
                  />
                  <p className="text-sm text-text/60 mt-1">
                    Halt all trading if daily losses exceed this percentage
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Max Position Size (%)</label>
                  <input
                    type="number"
                    min="1"
                    max="50"
                    className="input w-full"
                    value={profile.trading.maxPositionSize}
                    onChange={(e) => handleNestedUpdate('trading', 'maxPositionSize', parseFloat(e.target.value))}
                  />
                  <p className="text-sm text-text/60 mt-1">
                    Maximum percentage of portfolio to allocate to a single position
                  </p>
                </div>

                <button className="btn-primary">
                  Save Configuration
                </button>
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="space-y-6">
              <div className="card">
                <h2 className="text-lg font-semibold mb-6">Security Settings</h2>
                
                <div className="space-y-6">
                  <div>
                    <h3 className="font-medium mb-4">Change Password</h3>
                    <div className="space-y-4">
                      <input
                        type="password"
                        placeholder="Current password"
                        className="input w-full"
                      />
                      <input
                        type="password"
                        placeholder="New password"
                        className="input w-full"
                      />
                      <input
                        type="password"
                        placeholder="Confirm new password"
                        className="input w-full"
                      />
                    </div>
                    <button className="btn-primary mt-4">
                      Update Password
                    </button>
                  </div>

                  <div>
                    <h3 className="font-medium mb-4">Two-Factor Authentication</h3>
                    <div className="flex items-center justify-between p-4 bg-bg rounded-md">
                      <div>
                        <div className="font-medium">2FA Status</div>
                        <div className="text-sm text-text/60">Add an extra layer of security to your account</div>
                      </div>
                      <button className="btn-primary">
                        Enable 2FA
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card">
                <h2 className="text-lg font-semibold mb-6">API Keys</h2>
                
                <div className="space-y-4">
                  <p className="text-sm text-text/60">
                    Manage API keys for external integrations and trading platforms
                  </p>
                  
                  <div className="p-4 bg-bg rounded-md border border-surface">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">Trading API Key</div>
                        <div className="text-sm text-text/60">••••••••••••••••</div>
                      </div>
                      <div className="flex gap-2">
                        <button className="btn-secondary text-sm">Regenerate</button>
                        <button className="btn-secondary text-sm text-error">Revoke</button>
                      </div>
                    </div>
                  </div>

                  <button className="btn-primary">
                    Generate New API Key
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'subscription' && (
            <div className="space-y-6">
              <div className="card">
                <h2 className="text-lg font-semibold mb-6">Subscription Plan</h2>
                
                <div className="space-y-6">
                  <div className="p-4 bg-success/10 border border-success/20 rounded-md">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-success">Premium Plan</div>
                        <div className="text-sm text-text/60">$75/month • Next billing: Jan 15, 2024</div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-success">$75</div>
                        <div className="text-sm text-text/60">per month</div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-medium mb-4">Plan Features</h3>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-success rounded-full"></div>
                        Unlimited strategy backtesting
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-success rounded-full"></div>
                        Advanced social sentiment analysis
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-success rounded-full"></div>
                        Real-time trading execution
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-success rounded-full"></div>
                        Priority customer support
                      </li>
                    </ul>
                  </div>

                  <div className="flex gap-3">
                    <button className="btn-secondary">
                      Change Plan
                    </button>
                    <button className="btn-secondary text-error">
                      Cancel Subscription
                    </button>
                  </div>
                </div>
              </div>

              <div className="card">
                <h2 className="text-lg font-semibold mb-6">Billing History</h2>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-bg rounded-md">
                    <div>
                      <div className="font-medium">Premium Plan</div>
                      <div className="text-sm text-text/60">Dec 15, 2023</div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">$75.00</div>
                      <div className="text-sm text-success">Paid</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-bg rounded-md">
                    <div>
                      <div className="font-medium">Premium Plan</div>
                      <div className="text-sm text-text/60">Nov 15, 2023</div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">$75.00</div>
                      <div className="text-sm text-success">Paid</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card border-error/20">
                <h2 className="text-lg font-semibold mb-6 text-error">Danger Zone</h2>
                
                <div className="space-y-4">
                  <div className="p-4 bg-error/10 border border-error/20 rounded-md">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-error">Delete Account</div>
                        <div className="text-sm text-text/60">Permanently delete your account and all data</div>
                      </div>
                      <button className="btn-secondary text-error border-error/20 flex items-center gap-2">
                        <Trash2 className="w-4 h-4" />
                        Delete Account
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}