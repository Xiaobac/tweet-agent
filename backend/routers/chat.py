"""
Chat router - Conversational Q&A endpoint
"""
from fastapi import APIRouter

from models.schemas import ChatRequest, ChatResponse
from services.tavily import tavily
from services.dashscope import llm

router = APIRouter(prefix="/api", tags=["chat"])

SYSTEM_PROMPT = (
    "你是一个 AI 资讯专家，专注于 Twitter/X 上的 AI 行业动态。\n"
    "你有 Tavily 搜索工具可以查找最新推文资讯。\n"
    "回答要专业、有深度、用中文。"
)


@router.post("/chat", response_model=ChatResponse)
def chat(req: ChatRequest):
    """
    Conversational Q&A about AI news.
    
    Args:
        message: User question
        history: Previous conversation (for context)
    """
    # Search for related news to enrich context
    news = tavily.search(req.message, count=5)
    
    news_ctx = ""
    if news:
        lines = ["【相关搜索结果】"]
        for i, r in enumerate(news, 1):
            lines.append(f"{i}. {r['title']}")
            if r.get("content"):
                lines.append(f"   {r['content'][:200]}")
        news_ctx = "\n" + "\n".join(lines) + "\n\n"
    
    prompt = (
        f"你是 AI 资讯分析助手。用户询问：「{req.message}」\n\n"
        f"{news_ctx}"
        f"请参考以上搜索结果，给出专业、有见地的分析回答。\n"
        f"用中文回答。"
    )
    
    content = llm.complete(prompt, SYSTEM_PROMPT)
    
    return ChatResponse(content=content)