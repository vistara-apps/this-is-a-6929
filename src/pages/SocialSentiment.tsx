import React, { useState } from 'react'
import { MessageSquare, TrendingUp, Heart, Share, ExternalLink } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

// Mock data for demonstration
const sentimentData = [
  { time: '00:00', sentiment: 0.6, volume: 45 },
  { time: '04:00', sentiment: 0.7, volume: 32 },
  { time: '08:00', sentiment: 0.5, volume: 68 },
  { time: '12:00', sentiment: 0.8, volume: 92 },
  { time: '16:00', sentiment: 0.75, volume: 75 },
  { time: '20:00', sentiment: 0.65, volume: 58 },
  { time: '24:00', sentiment: 0.85, volume: 84 },
]

const trendingTopics = [
  { topic: '#BONK', mentions: 1520, sentiment: 0.82, change: 15.2 },
  { topic: '#ToTheMoon', mentions: 987, sentiment: 0.91, change: 23.4 },
  { topic: '#SolanaMemecoin', mentions: 654, sentiment: 0.76, change: -5.1 },
  { topic: '#WIF', mentions: 432, sentiment: 0.68, change: 8.7 },
]

const newsItems = [
  {
    id: '1',
    title: 'BONK Surges 34% Following Major DEX Listing',
    source: 'CryptoNews',
    timestamp: '2 hours ago',
    sentiment: 'positive',
    url: '#'
  },
  {
    id: '2',
    title: 'Solana Memecoin Market Sees Record Trading Volume',
    source: 'DeFi Pulse',
    timestamp: '4 hours ago',
    sentiment: 'positive',
    url: '#'
  },
  {
    id: '3',
    title: 'Market Analysis: Memecoin Volatility Concerns Raised',
    source: 'Blockchain Today',
    timestamp: '6 hours ago',
    sentiment: 'neutral',
    url: '#'
  },
]

const socialPosts = [
  {
    id: '1',
    platform: 'twitter',
    author: '@cryptowhale',
    content: 'BONK is absolutely going parabolic! This memecoin season is insane 🚀 #BONK #Solana',
    sentiment: 0.95,
    engagement: { likes: 234, shares: 89, replies: 45 },
    timestamp: '1h ago'
  },
  {
    id: '2',
    platform: 'twitter',
    author: '@solanadev',
    content: 'Remember to DYOR and manage risk when trading memecoins. Volatility is extreme.',
    sentiment: 0.3,
    engagement: { likes: 156, shares: 67, replies: 23 },
    timestamp: '3h ago'
  },
  {
    id: '3',
    platform: 'twitter',
    author: '@memecointrader',
    content: 'WIF looking strong on the daily chart. Might be setting up for a breakout 📈',
    sentiment: 0.78,
    engagement: { likes: 89, shares: 34, replies: 12 },
    timestamp: '5h ago'
  },
]

const sentimentDistribution = [
  { name: 'Positive', value: 65, color: '#22c55e' },
  { name: 'Neutral', value: 25, color: '#6b7280' },
  { name: 'Negative', value: 10, color: '#ef4444' },
]

export function SocialSentiment() {
  const [selectedToken, setSelectedToken] = useState('BONK')
  const [selectedTab, setSelectedTab] = useState<'sentiment' | 'news' | 'social'>('sentiment')

  const getSentimentColor = (sentiment: number) => {
    if (sentiment >= 0.7) return 'text-success'
    if (sentiment >= 0.4) return 'text-text'
    return 'text-error'
  }

  const getSentimentLabel = (sentiment: number) => {
    if (sentiment >= 0.7) return 'Positive'
    if (sentiment >= 0.4) return 'Neutral'
    return 'Negative'
  }

  const formatSentiment = (sentiment: number) => {
    return (sentiment * 100).toFixed(0) + '%'
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-2">Social Sentiment</h1>
          <p className="text-text/60">Track social media sentiment and news for Solana memecoins</p>
        </div>
        <div className="flex items-center gap-3">
          <select 
            className="select"
            value={selectedToken}
            onChange={(e) => setSelectedToken(e.target.value)}
          >
            <option value="BONK">BONK</option>
            <option value="WIF">WIF</option>
            <option value="PEPE">PEPE</option>
            <option value="SOL">SOL</option>
          </select>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-success/10 rounded-md">
              <MessageSquare className="w-5 h-5 text-success" />
            </div>
            <div>
              <div className="text-2xl font-bold">85%</div>
              <div className="text-sm text-text/60">Current Sentiment</div>
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-md">
              <TrendingUp className="w-5 h-5 text-primary" />
            </div>
            <div>
              <div className="text-2xl font-bold">3.2K</div>
              <div className="text-sm text-text/60">Mentions (24h)</div>
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-accent/10 rounded-md">
              <Heart className="w-5 h-5 text-accent" />
            </div>
            <div>
              <div className="text-2xl font-bold">12.5K</div>
              <div className="text-sm text-text/60">Engagement</div>
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-text/10 rounded-md">
              <Share className="w-5 h-5 text-text/60" />
            </div>
            <div>
              <div className="text-2xl font-bold">+18%</div>
              <div className="text-sm text-text/60">vs Yesterday</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-surface">
        <nav className="flex space-x-8">
          {[
            { id: 'sentiment', label: 'Sentiment Analysis' },
            { id: 'news', label: 'News Feed' },
            { id: 'social', label: 'Social Posts' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedTab(tab.id as any)}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                selectedTab === tab.id
                  ? 'border-primary text-primary'
                  : 'border-transparent text-text/60 hover:text-text'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Content */}
      {selectedTab === 'sentiment' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Sentiment Chart */}
          <div className="card">
            <h2 className="text-lg font-semibold mb-4">Sentiment Trend (24h)</h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={sentimentData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 20%, 25%)" />
                  <XAxis 
                    dataKey="time" 
                    stroke="hsl(220, 10%, 60%)" 
                    fontSize={12}
                  />
                  <YAxis 
                    stroke="hsl(220, 10%, 60%)" 
                    fontSize={12}
                    domain={[0, 1]}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="sentiment" 
                    stroke="hsl(170, 70%, 45%)" 
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Sentiment Distribution */}
          <div className="card">
            <h2 className="text-lg font-semibold mb-4">Sentiment Distribution</h2>
            <div className="flex items-center gap-6">
              <div className="h-32 w-32">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={sentimentDistribution}
                      cx="50%"
                      cy="50%"
                      innerRadius={30}
                      outerRadius={60}
                      dataKey="value"
                    >
                      {sentimentDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-2">
                {sentimentDistribution.map((item, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-sm">{item.name}: {item.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Trending Topics */}
          <div className="card lg:col-span-2">
            <h2 className="text-lg font-semibold mb-4">Trending Topics</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {trendingTopics.map((topic, index) => (
                <div key={index} className="p-4 bg-bg rounded-md">
                  <div className="font-medium mb-2">{topic.topic}</div>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span className="text-text/60">Mentions:</span>
                      <span>{topic.mentions}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-text/60">Sentiment:</span>
                      <span className={getSentimentColor(topic.sentiment)}>
                        {formatSentiment(topic.sentiment)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-text/60">Change:</span>
                      <span className={topic.change >= 0 ? 'text-success' : 'text-error'}>
                        {topic.change >= 0 ? '+' : ''}{topic.change}%
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {selectedTab === 'news' && (
        <div className="card">
          <h2 className="text-lg font-semibold mb-4">Latest News</h2>
          <div className="space-y-4">
            {newsItems.map((item) => (
              <div key={item.id} className="p-4 bg-bg rounded-md border border-surface">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="font-medium mb-2">{item.title}</h3>
                    <div className="flex items-center gap-4 text-sm text-text/60">
                      <span>{item.source}</span>
                      <span>{item.timestamp}</span>
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        item.sentiment === 'positive' 
                          ? 'bg-success/10 text-success'
                          : item.sentiment === 'negative'
                          ? 'bg-error/10 text-error'
                          : 'bg-text/10 text-text/60'
                      }`}>
                        {item.sentiment}
                      </span>
                    </div>
                  </div>
                  <button className="p-2 hover:bg-surface rounded-md">
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {selectedTab === 'social' && (
        <div className="card">
          <h2 className="text-lg font-semibold mb-4">Social Media Posts</h2>
          <div className="space-y-4">
            {socialPosts.map((post) => (
              <div key={post.id} className="p-4 bg-bg rounded-md border border-surface">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-xs font-bold">
                    {post.platform === 'twitter' ? 'T' : 'F'}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-medium">{post.author}</span>
                      <span className="text-sm text-text/60">{post.timestamp}</span>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        post.sentiment >= 0.7 
                          ? 'bg-success/10 text-success'
                          : post.sentiment >= 0.4
                          ? 'bg-text/10 text-text/60'
                          : 'bg-error/10 text-error'
                      }`}>
                        {getSentimentLabel(post.sentiment)}
                      </span>
                    </div>
                    <p className="mb-3">{post.content}</p>
                    <div className="flex items-center gap-6 text-sm text-text/60">
                      <div className="flex items-center gap-1">
                        <Heart className="w-4 h-4" />
                        <span>{post.engagement.likes}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Share className="w-4 h-4" />
                        <span>{post.engagement.shares}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MessageSquare className="w-4 h-4" />
                        <span>{post.engagement.replies}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}