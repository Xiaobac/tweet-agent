export interface Account {
  name: string
  handle: string
  category: 'infra' | 'devtool' | 'app' | 'platform'
  color: string
}

export interface TweetResult {
  id: string
  title: string
  url: string
  content: string
  source: string
  timestamp: string
}

export interface SearchResponse {
  query: string
  results: TweetResult[]
  summary: string
  timestamp: string
}

export interface BatchProgress {
  account: string
  status: 'pending' | 'running' | 'done' | 'error'
  progress: number
  results?: TweetResult[]
  error?: string
}

export interface ChatMessage {
  id: string
  role: 'user' | 'agent'
  content: string
  timestamp: number
}

export type Page = 'dashboard' | 'search' | 'batch' | 'chat'

export const ACCOUNTS: Account[] = [
  { name: 'OpenAI', handle: 'OpenAI', category: 'infra', color: '#10a37f' },
  { name: 'Anthropic', handle: 'AnthropicAI', category: 'infra', color: '#d4a574' },
  { name: 'Google DeepMind', handle: 'GoogleDeepMind', category: 'infra', color: '#4285f4' },
  { name: 'Meta AI', handle: 'AIatMeta', category: 'infra', color: '#0668E1' },
  { name: 'DeepSeek', handle: 'deepseek_ai', category: 'infra', color: '#536DFE' },
  { name: 'Alibaba Qwen', handle: 'Alibaba_Qwen', category: 'infra', color: '#ff6a00' },
  { name: 'NVIDIA AI', handle: 'NVIDIAAIDeV', category: 'infra', color: '#76b900' },
  { name: 'Hugging Face', handle: 'huggingface', category: 'devtool', color: '#ffbd45' },
  { name: 'LangChain', handle: 'LangChainAI', category: 'devtool', color: '#1c3c3c' },
  { name: 'Cursor AI', handle: 'cursor_ai', category: 'devtool', color: '#7c3aed' },
  { name: 'Runway ML', handle: 'runwayml', category: 'app', color: '#00d4aa' },
  { name: 'Midjourney', handle: 'midjourney', category: 'app', color: '#ffffff' },
  { name: 'Apple', handle: 'Apple', category: 'app', color: '#a2aaad' },
  { name: 'Adobe', handle: 'Adobe', category: 'app', color: '#ff0000' },
  { name: 'OpenClaw', handle: 'openclaw', category: 'platform', color: '#00dfa2' },
  { name: 'Kimi AI', handle: 'Kimi_Moonshot', category: 'platform', color: '#6c5ce7' },
]
