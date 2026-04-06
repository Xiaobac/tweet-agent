import { useState } from 'react'
import type { Page, Account } from '../types'
import { ACCOUNTS } from '../types'

const CATEGORIES = [
  { id: 'infra',    label: '模型与基础架构', color: 'var(--accent)' },
  { id: 'devtool', label: '开发者工具',     color: 'var(--amber)' },
  { id: 'app',     label: 'AI 应用',        color: 'var(--sky)' },
  { id: 'platform',label: '平台与生态',     color: 'var(--violet)' },
]

interface Props { onNavigate: (p: Page) => void }

export default function Dashboard({ onNavigate }: Props) {
  const [activeCat, setActiveCat] = useState<string | null>(null)
  const filtered = activeCat ? ACCOUNTS.filter(a => a.category === activeCat) : ACCOUNTS

  return (
    <div>
      <h1 className="page-title">仪表盘</h1>
      <p className="page-desc">AI 资讯实时采集与智能分析中心 · 连接你的 Twitter/X 情报网络</p>

      <div className="stats-grid">
        <div className="stat-card teal">
          <div className="stat-label">监控账号</div>
          <div className="stat-value">{ACCOUNTS.length}</div>
          <div className="stat-change up">活跃监控中</div>
        </div>
        <div className="stat-card amber">
          <div className="stat-label">今日采集</div>
          <div className="stat-value">42</div>
          <div className="stat-change up">+12 vs 昨日</div>
        </div>
        <div className="stat-card rose">
          <div className="stat-label">报告生成</div>
          <div className="stat-value">7</div>
          <div className="stat-change">本周总计</div>
        </div>
        <div className="stat-card sky">
          <div className="stat-label">最后扫描</div>
          <div className="stat-value" style={{ fontSize: 20, lineHeight: 1.4 }}>14:32</div>
          <div className="stat-change">今天 14:32</div>
        </div>
      </div>

      <div className="section">
        <div className="section-header">
          <h2 className="section-title">按分类浏览</h2>
          <button className="section-action" onClick={() => setActiveCat(null)}>
            {activeCat ? '显示全部' : '全部'}
          </button>
        </div>
        <div style={{ display: 'flex', gap: 8, marginBottom: 14, flexWrap: 'wrap' }}>
          {CATEGORIES.map(c => (
            <button
              key={c.id}
              className={`cat-badge ${activeCat === c.id ? c.id : ''}`}
              style={activeCat === c.id ? { boxShadow: `0 0 12px ${c.color}33` } : { cursor: 'pointer', background: 'var(--bg-card)', color: 'var(--text-muted)', border: '1px solid var(--border)' }}
              onClick={() => setActiveCat(activeCat === c.id ? null : c.id)}
            >
              {c.label}
            </button>
          ))}
        </div>
        <div className="accounts-grid">
          {filtered.map(acc => (
            <button
              key={acc.handle}
              className="account-chip"
              onClick={() => onNavigate('search')}
            >
              <div className="account-avatar" style={{ background: acc.color }}>
                {acc.name[0]}
              </div>
              <div className="account-info">
                <div className="account-name">{acc.name}</div>
                <div className="account-handle">@{acc.handle}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="section">
        <div className="section-header">
          <h2 className="section-title">快捷操作</h2>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button className="btn btn-primary" onClick={() => onNavigate('search')}>
            ◎ 搜索推文
          </button>
          <button className="btn btn-secondary" onClick={() => onNavigate('batch')}>
            ⊞ 批量采集
          </button>
          <button className="btn btn-ghost" onClick={() => onNavigate('chat')}>
            ◆ 智能对话
          </button>
        </div>
      </div>
    </div>
  )
}
