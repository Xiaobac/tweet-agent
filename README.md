# TweetAgent - Twitter/X AI 资讯采集

> 基于 FastAPI + React 的智能推文采集与总结系统

## 项目概述

一个 Web 端的 AI 资讯采集工具，能够：
- 可视化浏览多个 AI 头部账号的最新动态
- 智能搜索 Twitter/X 推文
- AI 批量采集多个账号并生成综合报告
- 对话式深度分析与追问

## 技术栈

| 层次 | 技术 |
|------|------|
| 前端 | React + TypeScript + Vite |
| 后端 | FastAPI + httpx |
| LLM | 通义千问 (DashScope) |
| 搜索 | Tavily API |
| 部署 | Docker |

## 快速开始

### 本地运行

```bash
# 1. 克隆项目
git clone https://github.com/Xiaobac/tweet-agent.git
cd tweet-agent

# 2. 配置环境变量
cp .env.example .env
# 编辑 .env 填入 DASHSCOPE_API_KEY 和 TAVILY_API_KEY

# 3. 启动后端
cd backend
pip install -r requirements.txt
python main.py

# 4. 启动前端（新开终端）
cd frontend
npm install
npm run dev
```

访问 http://localhost:3000

### Docker 部署

```bash
docker-compose up -d
```

访问 http://localhost:3000（后端 http://localhost:8000）

## 功能演示

1. **仪表盘** - 概览所有监控账号
2. **搜索** - 单账号搜索 + AI 摘要
3. **批量采集** - 多账号一键汇总
4. **对话** - 自然语言问答

## 项目结构

```
tweet-agent/
├── frontend/          # React 前端
│   └── src/
│       ├── pages/    # 4个页面
│       ├── api.ts    # API 调用
│       └── App.tsx   # 主组件
│
├── backend/          # FastAPI 后端
│   ├── routers/      # API 路由
│   ├── services/    # 业务逻辑
│   ├── models/      # 数据模型
│   └── utils/       # 工具函数
│
├── Dockerfile        # Docker 镜像构建
├── docker-compose.yml # 一键部署
└── DEPLOY.md        # 详细部署文档
```

## API 接口

| 接口 | 方法 | 说明 |
|------|------|------|
| `/api/search` | POST | 单账号搜索 |
| `/api/batch` | POST | 批量采集 |
| `/api/chat` | POST | 对话问答 |
| `/api/accounts` | GET | 账号列表 |
| `/api/health` | GET | 健康检查 |

## 扩展方向

- [ ] 定时任务，自动推送日报/周报
- [ ] 接入更多数据源
- [ ] 移动端适配