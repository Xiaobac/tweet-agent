import { useState, useRef, useEffect, type KeyboardEvent } from 'react'
import { chatSend } from '../api'
import type { ChatMessage } from '../types'

const SUGGESTIONS = [
  '总结 OpenAI 最新动态',
  'DeepSeek 和 GPT-5 哪个更强？',
  '最近有哪些 AI Agent 进展？',
  '分析 AI 开源生态趋势',
  '推荐几个值得关注的 AI 账号'
]

function formatTime(ts: number) {
  return new Date(ts).toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
}

function TypingIndicator() {
  return (
    <div className="msg agent">
      <div className="msg-avatar">◆</div>
      <div className="typing-indicator">
        <div className="typing-dot" />
        <div className="typing-dot" />
        <div className="typing-dot" />
      </div>
    </div>
  )
}

export default function Chat() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'agent',
      content: '你好！我是 TweetAgent，你的 AI 资讯分析助手。我已接入 Twitter/X 上的 16+ 个 AI 头部账号动态，可以帮你快速了解行业最新进展。\n\n试试问我：「总结 OpenAI 最新动态」或「最近有哪些 AI Agent 进展」？',
      timestamp: Date.now()
    }
  ])
  const [input, setInput] = useState('')
  const [sending, setSending] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  const scrollBottom = () => {
    setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: 'smooth' }), 50)
  }

  useEffect(() => { scrollBottom() }, [messages])

  const handleSend = async (text: string) => {
    const trimmed = text.trim()
    if (!trimmed || sending) return

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: trimmed,
      timestamp: Date.now()
    }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setSending(true)
    scrollBottom()

    try {
      const { content } = await chatSend(trimmed, messages)
      const agentMsg: ChatMessage = {
        id: `agent-${Date.now()}`,
        role: 'agent',
        content,
        timestamp: Date.now()
      }
      setMessages(prev => [...prev, agentMsg])
    } catch (e) {
      const errMsg: ChatMessage = {
        id: `error-${Date.now()}`,
        role: 'agent',
        content: '抱歉，发生了错误。请检查后端连接后重试。',
        timestamp: Date.now()
      }
      setMessages(prev => [...prev, errMsg])
    } finally {
      setSending(false)
      scrollBottom()
    }
  }

  const handleKey = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend(input)
    }
  }

  return (
    <div className="chat-layout">
      <div className="chat-header">
        <h1 className="page-title">对话模式</h1>
        <p className="page-desc">连续对话，深入分析 AI 资讯 · 支持追问、多轮讨论和趋势判断</p>
      </div>

      <div className="suggested-prompts">
        {SUGGESTIONS.map(s => (
          <button
            key={s}
            className="suggest-prompt"
            onClick={() => handleSend(s)}
            disabled={sending}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="chat-messages">
        {messages.map(msg => (
          <div key={msg.id} className={`msg ${msg.role}`}>
            <div className="msg-avatar">{msg.role === 'user' ? '▶' : '◆'}</div>
            <div>
              <div className="msg-bubble">{msg.content}</div>
              <div style={{ fontSize: 10, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', marginTop: 4, paddingLeft: msg.role === 'user' ? 0 : 0, textAlign: msg.role === 'user' ? 'right' : 'left' }}>
                {formatTime(msg.timestamp)}
              </div>
            </div>
          </div>
        ))}
        {sending && <TypingIndicator />}
        <div ref={bottomRef} />
      </div>

      <div className="chat-input-area">
        <textarea
          className="chat-input"
          placeholder="输入消息，按 Enter 发送（Shift+Enter 换行）"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKey}
          rows={1}
          disabled={sending}
        />
        <button
          className="chat-send-btn"
          onClick={() => handleSend(input)}
          disabled={sending || !input.trim()}
        >
          ▶
        </button>
      </div>
    </div>
  )
}
