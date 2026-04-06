import { useState } from 'react'
import { batchCollect } from '../api'
import { ACCOUNTS, type Account, type BatchProgress } from '../types'

const CATEGORY_LABELS: Record<string, string> = {
  infra: '模型与基础架构', devtool: '开发者工具',
  app: 'AI 应用', platform: '平台与生态'
}

export default function Batch() {
  const [selected, setSelected] = useState<Set<string>>(new Set(['OpenAI', 'AnthropicAI', 'deepseek_ai', 'huggingface']))
  const [progress, setProgress] = useState<BatchProgress[]>([])
  const [summary, setSummary] = useState('')
  const [running, setRunning] = useState(false)
  const [done, setDone] = useState(false)

  const toggle = (handle: string) => {
    setSelected(prev => {
      const next = new Set(prev)
      next.has(handle) ? next.delete(handle) : next.add(handle)
      return next
    })
  }

  const handleStart = async () => {
    if (selected.size === 0) return
    setRunning(true)
    setDone(false)
    setSummary('')

    const initial: BatchProgress[] = Array.from(selected).map(acc => ({
      account: acc, status: 'running', progress: 0
    }))
    setProgress(initial)

    // Simulate per-account progress
    const accounts = Array.from(selected)
    for (let i = 0; i < accounts.length; i++) {
      await new Promise(r => setTimeout(r, 300))
      setProgress(prev => prev.map(p =>
        p.account === accounts[i] ? { ...p, progress: 50 } : p
      ))
      await new Promise(r => setTimeout(r, 500))
      setProgress(prev => prev.map(p =>
        p.account === accounts[i] ? { ...p, progress: 100, status: 'done' } : p
      ))
    }

    try {
      const data = await batchCollect(accounts)
      setSummary(data.summary)
      setDone(true)
    } catch (e) {
      console.error(e)
    } finally {
      setRunning(false)
    }
  }

  const grouped = ACCOUNTS.reduce<Record<string, Account[]>>((acc, a) => {
    (acc[a.category] ??= []).push(a)
    return acc
  }, {})

  return (
    <div>
      <h1 className="page-title">批量采集</h1>
      <p className="page-desc">一次采集多个账号，生成综合 AI 资讯报告</p>

      <div className="batch-layout">
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-sec)' }}>
              已选 {selected.size} 个账号
            </span>
            <button
              className="btn btn-secondary"
              style={{ fontSize: 12, padding: '5px 12px' }}
              onClick={() => setSelected(new Set())}
            >
              清空
            </button>
          </div>

          {Object.entries(grouped).map(([cat, accounts]) => (
            <div key={cat} style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.6px', marginBottom: 8 }}>
                {CATEGORY_LABELS[cat] ?? cat}
              </div>
              <div className="account-checklist">
                {accounts.map(acc => (
                  <div
                    key={acc.handle}
                    className={`account-check-item ${selected.has(acc.handle) ? 'checked' : ''}`}
                    onClick={() => !running && toggle(acc.handle)}
                  >
                    <div className={`check-box ${selected.has(acc.handle) ? 'checked' : ''}`}>
                      {selected.has(acc.handle) && '✓'}
                    </div>
                    <div className="account-avatar" style={{ background: acc.color, width: 24, height: 24, fontSize: 10 }}>
                      {acc.name[0]}
                    </div>
                    <div className="account-info">
                      <div className="account-name" style={{ fontSize: 12 }}>{acc.name}</div>
                      <div className="account-handle" style={{ fontSize: 10 }}>@{acc.handle}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <button
            className="btn btn-primary"
            style={{ width: '100%', justifyContent: 'center' }}
            onClick={handleStart}
            disabled={running || selected.size === 0}
          >
            {running ? '采集中...' : `⊞ 开始采集 ${selected.size > 0 ? `(${selected.size})` : ''}`}
          </button>
        </div>

        <div>
          {progress.length > 0 && (
            <div className="section">
              <div className="section-header">
                <h2 className="section-title">采集进度</h2>
                {done && <span style={{ fontSize: 12, color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}>已完成</span>}
              </div>
              <div className="batch-progress-list">
                {progress.map(p => (
                  <div key={p.account} className="batch-progress-item">
                    <div className="batch-progress-info">
                      <div className="batch-progress-name">{p.account}</div>
                      <div className="batch-progress-bar-wrap">
                        <div className="batch-progress-bar" style={{ width: `${p.progress}%` }} />
                      </div>
                    </div>
                    <div className={`batch-progress-status ${p.status}`}>
                      {p.status === 'done' ? '✓' : p.status === 'running' ? '●●' : '○'}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {summary && (
            <div className="card" style={{ marginTop: 16 }}>
              <div className="summary-label">◆ 综合报告</div>
              <div className="summary-text" style={{ marginTop: 10 }}>{summary}</div>
            </div>
          )}

          {!done && progress.length === 0 && (
            <div className="empty-state" style={{ marginTop: 40 }}>
              <div className="empty-icon">⊞</div>
              <div className="empty-title">选择账号开始采集</div>
              <div className="empty-desc">在左侧选择要监控的账号，点击开始后将逐个采集最新推文并生成综合报告</div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
