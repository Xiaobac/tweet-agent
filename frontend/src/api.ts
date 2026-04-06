import type { TweetResult, BatchProgress, ChatMessage } from './types'

// Set to true to use demo data without running backend
const MOCK_MODE = false

const MOCK_SEARCH_RESULTS: TweetResult[] = [
  {
    id: '1', title: 'Introducing GPT-5', url: 'https://x.com/OpenAI',
    content: 'We are excited to announce GPT-5, our most capable model yet. It achieves new state-of-the-art results on reasoning, coding, and multimodal tasks.',
    source: 'OpenAI', timestamp: '2026-04-05T14:00:00Z'
  },
  {
    id: '2', title: 'Claude 4 Launch', url: 'https://x.com/AnthropicAI',
    content: 'Claude 4 is here — faster, smarter, and with breakthrough capabilities in long-context understanding and agentic workflows.',
    source: 'Anthropic', timestamp: '2026-04-05T12:30:00Z'
  },
  {
    id: '3', title: 'Gemini 2.5 Pro Update', url: 'https://x.com/GoogleDeepMind',
    content: 'Gemini 2.5 Pro now supports 2M token context with improved code generation and mathematical reasoning across 100+ languages.',
    source: 'Google DeepMind', timestamp: '2026-04-05T10:00:00Z'
  },
]

const delay = (ms: number) => new Promise(r => setTimeout(r, ms))

export async function searchTweets(query: string, count: number = 10) {
  if (MOCK_MODE) {
    await delay(800 + Math.random() * 600)
    return {
      results: MOCK_SEARCH_RESULTS.slice(0, Math.min(count, MOCK_SEARCH_RESULTS.length)),
      summary: `从搜索 "${query}" 中发现 ${Math.min(count, MOCK_SEARCH_RESULTS.length)} 条相关推文。主要动态集中在 OpenAI 发布 GPT-5、Anthropic 推出 Claude 4。整体趋势显示大模型能力持续突破，开源生态加速发展。`
    }
  }
  const res = await fetch('/api/search', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, count }),
  })
  if (!res.ok) throw new Error(`搜索失败: ${res.statusText}`)
  const data = await res.json()
  return {
    results: (data.results || []),
    summary: data.summary || '',
  }
}

export async function batchCollect(accounts: string[]) {
  if (MOCK_MODE) {
    await delay(1500)
    return {
      progress: accounts.map((acc, i) => ({
        account: acc, status: 'done' as const, progress: 100,
        results: MOCK_SEARCH_RESULTS.slice(0, 2).map(r => ({ ...r, source: acc, id: `${acc}-${i}` })),
      })),
      summary: `已完成 ${accounts.length} 个账号的批量采集。核心动态：大模型竞赛白热化，开源与闭源路线各有突破，Agent 生态快速成熟。`
    }
  }
  const res = await fetch('/api/batch', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ accounts }),
  })
  if (!res.ok) throw new Error(`批量采集失败: ${res.statusText}`)
  const data = await res.json()
  return {
    progress: accounts.map(acc => ({ account: acc, status: 'done' as const, progress: 100 })),
    summary: data.summary || '',
  }
}

export async function chatSend(message: string, _history: ChatMessage[]) {
  if (MOCK_MODE) {
    await delay(600 + Math.random() * 800)
    return {
      content: `根据我对最新推文的分析：\n\n1. **OpenAI** 刚刚发布了 GPT-5，在推理和代码生成方面达到新的 SOTA\n2. **Anthropic** 的 Claude 4 在长上下文理解上有重大突破\n3. **DeepSeek V3** 完全开源，以更低成本实现竞争性性能\n\n整体来看，AI 行业正处于快速迭代期，模型能力每 3-4 个月就有显著提升。建议持续关注这几个头部玩家的动态。`
    }
  }
  const res = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, history: _history }),
  })
  if (!res.ok) throw new Error(`对话失败: ${res.statusText}`)
  const data = await res.json()
  return { content: data.content || '' }
}
