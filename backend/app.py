"""
TweetAgent FastAPI Application
Entry point: python main.py
"""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from utils.encoding import setup_utf8_output
from services.env import DASHSCOPE_KEY, TAVILY_KEY

# Setup UTF-8 output first (fixes Windows GBK corruption)
setup_utf8_output()

# Import routers
from routers import search, batch, chat

# Create FastAPI app
app = FastAPI(
    title="TweetAgent API",
    description="Twitter/X AI 资讯采集与总结服务",
    version="1.0.0",
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register routers
app.include_router(search.router)
app.include_router(batch.router)
app.include_router(chat.router)


# ── Metadata ───────────────────────────────────────────

@app.get("/")
def root():
    return {"message": "TweetAgent API", "version": "1.0.0"}


@app.get("/api/accounts")
def list_accounts():
    """返回预设账号列表"""
    from services.env import load_env
    _, _ = load_env()  # ensure loaded
    
    from services.env import DASHSCOPE_KEY, TAVILY_KEY
    
    accounts = [
        "LangChainAI", "OpenAI", "AnthropicAI", "huggingface",
        "GoogleDeepMind", "cursor_ai", "runwayml", "midjourney",
    ]
    return {"accounts": accounts, "count": len(accounts)}


@app.get("/api/health")
def health():
    """健康检查"""
    return {
        "status": "ok",
        "has_tavily": bool(TAVILY_KEY),
        "has_dashscope": bool(DASHSCOPE_KEY),
    }