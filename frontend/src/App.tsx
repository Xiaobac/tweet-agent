import { useState, type ReactNode } from 'react'
import type { Page } from './types'
import Dashboard from './pages/Dashboard'
import Search from './pages/Search'
import Batch from './pages/Batch'
import Chat from './pages/Chat'

const NAV: { id: Page; label: string; icon: string }[] = [
  { id: 'dashboard', label: '仪表盘', icon: '⬡' },
  { id: 'search',    label: '搜索',   icon: '◎' },
  { id: 'batch',     label: '批量采集', icon: '⊞' },
  { id: 'chat',      label: '对话',   icon: '◆' },
]

export default function App() {
  const [page, setPage] = useState<Page>('dashboard')
  const [fade, setFade] = useState(true)

  const navigate = (p: Page) => {
    setFade(false)
    setTimeout(() => { setPage(p); setFade(true) }, 180)
  }

  const renderPage = (): ReactNode => {
    switch (page) {
      case 'dashboard': return <Dashboard onNavigate={navigate} />
      case 'search':    return <Search />
      case 'batch':     return <Batch />
      case 'chat':      return <Chat />
    }
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="logo-mark">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <path d="M14 2L26 8v12l-12 6L2 20V8l12-6z" stroke="currentColor" strokeWidth="1.5" fill="none"/>
              <path d="M14 8l6 3v6l-6 3-6-3v-6l6-3z" fill="currentColor" opacity="0.3"/>
            </svg>
          </div>
          <div className="logo-text">
            <span className="logo-name">TweetAgent</span>
            <span className="logo-sub">AI Intelligence Hub</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          {NAV.map(item => (
            <button
              key={item.id}
              className={`nav-btn ${page === item.id ? 'active' : ''}`}
              onClick={() => navigate(item.id)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
              <span className="nav-active-bar" />
            </button>
          ))}
        </nav>

        <div className="sidebar-meta">
          <div className="meta-status">
            <span className="status-indicator online" />
            <span>Agent 就绪</span>
          </div>
          <div className="meta-version">v1.0.0 · Mock Mode</div>
        </div>
      </aside>

      <main className="main-area">
        <div className="bg-glow" />
        <div className={`page-container ${fade ? 'visible' : ''}`}>
          {renderPage()}
        </div>
      </main>
    </div>
  )
}
