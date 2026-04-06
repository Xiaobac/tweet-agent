import { useState, useCallback } from 'react'
import { searchTweets } from '../api'
import type { TweetResult } from '../types'

const HINTS = [
  'from:OpenAI', 'from:AnthropicAI', 'from:deepseek_ai',
  'from:huggingface', 'GPT-5', 'Claude 4', 'LangChain',
  'from:cursor_ai', 'from:runwayml', 'AI Agent'
]

function TweetCard({ tweet }: { tweet: TweetResult }) {
  return (
    <div className="tweet-card">
      <div className="tweet-card-header">
        <div className="cat-badge infra" style={{ fontSize: 12, padding: '2px 8px' }}>{tweet.source}</div>
        <span className="tweet-time">{new Date(tweet.timestamp).toLocaleString('zh-CN', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
      </div>
      <div className="tweet-title">{tweet.title}</div>
      <div className="tweet-content">{tweet.content}</div>
      <a className="tweet-link" href={tweet.url} target="_blank" rel="noreferrer">
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path d="M2 10L10 2M10 2H4M10 2v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
        查看原推
      </a>
    </div>
  )
}

export default function Search() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<TweetResult[] | null>(null)
  const [summary, setSummary] = useState('')
  const [loading, setLoading] = useState(false)
  const [searched, setSearched] = useState(false)

  const handleSearch = useCallback(async (q: string) => {
    if (!q.trim()) return
    setLoading(true)
    setSearched(true)
    setResults(null)
    setSummary('')
    try {
      const data = await searchTweets(q, 8)
      setResults(data.results)
      setSummary(data.summary)
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }, [])

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleSearch(query)
  }

  return (
    <div>
      <h1 className="page-title">搜索推文</h1>
      <p className="page-desc">精确搜索 Twitter/X 账号动态 · 支持 from:账号名 和自由关键词语法</p>

      <div className="search-hero">
        <div className="search-box">
          <span className="search-icon">◎</span>
          <input
            className="search-input"
            type="text"
            placeholder='搜索推文，如 "from:OpenAI" 或 "GPT-5 agent"'
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
          />
        </div>

        <div className="search-hints">
          {HINTS.map(h => (
            <button
              key={h}
              className="hint-chip"
              onClick={() => { setQuery(h); handleSearch(h) }}
            >
              {h}
            </button>
          ))}
        </div>

        <div className="search-actions">
          <button
            className="btn btn-primary"
            onClick={() => handleSearch(query)}
            disabled={loading || !query.trim()}
          >
            {loading ? '搜索中...' : '◎ 搜索'}
          </button>
          {searched && results && (
            <span className="result-count">找到 {results.length} 条结果</span>
          )}
        </div>
      </div>

      {loading && (
        <div className="results-list">
          {[1,2,3].map(i => (
            <div key={i} className="tweet-card" style={{ padding: 20 }}>
              <div className="skeleton skeleton-title" />
              <div className="skeleton skeleton-text medium" />
              <div className="skeleton skeleton-text short" />
            </div>
          ))}
        </div>
      )}

      {results && results.length > 0 && (
        <div>
          {summary && (
            <div className="summary-box">
              <div className="summary-label">◆ AI 摘要</div>
              <div className="summary-text">{summary}</div>
            </div>
          )}
          <div className="results-list">
            {results.map(tweet => (
              <TweetCard key={tweet.id} tweet={tweet} />
            ))}
          </div>
        </div>
      )}

      {searched && results && results.length === 0 && !loading && (
        <div className="empty-state">
          <div className="empty-icon">◎</div>
          <div className="empty-title">未找到相关推文</div>
          <div className="empty-desc">试试其他关键词，或检查网络连接</div>
        </div>
      )}

      {!searched && (
        <div className="empty-state">
          <div className="empty-icon">⬡</div>
          <div className="empty-title">开始搜索</div>
          <div className="empty-desc">输入关键词或使用快捷提示，如 from:OpenAI</div>
        </div>
      )}
    </div>
  )
}
