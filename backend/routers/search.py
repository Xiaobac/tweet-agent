"""
Search router - Single account search endpoint
"""
from fastapi import APIRouter, HTTPException
from datetime import datetime

from models.schemas import SearchRequest, SearchResponse
from services.tavily import tavily
from services.dashscope import llm

router = APIRouter(prefix="/api", tags=["search"])

SYSTEM_PROMPT = (
    "你是一个专业的 Twitter/X AI 资讯采集助手。\n"
    "核心任务：1) 搜索指定账号最新推文 2) 分析关键信息 3) 输出结构化报告\n"
    "输出要求：每条包含来源账号、核心内容、相关链接；按重要性排序；给出趋势判断。\n"
    "用中文回答，简洁有条理。"
)


@router.post("/search", response_model=SearchResponse)
def search(req: SearchRequest):
    """
    Search a single Twitter/X account and summarize.
    
    Query supports:
    - Simple: "OpenAI"
    - Username: "from:OpenAI"
    """
    # Clean query (strip 'from:' prefix)
    query = req.query.strip()
    if query.lower().startswith("from:"):
        query = query[5:].strip()
    
    # Search via Tavily
    results = tavily.search(query, count=req.count)
    
    if not results:
        return SearchResponse(
            query=req.query,
            summary=f"未能在 Tavily 搜索到关于「{query}」的推文，请尝试其他关键词。",
            timestamp=datetime.now().isoformat(),
        )
    
    # Build context for LLM
    context_lines = []
    for i, r in enumerate(results, 1):
        context_lines.append(f"{i}. {r['title']}")
        if r.get("url"):
            context_lines.append(f"   链接: {r['url']}")
        if r.get("content"):
            context_lines.append(f"   内容: {r['content']}")
        context_lines.append("")
    
    context = "\n".join(context_lines)
    
    prompt = (
        f"请分析以下从 Twitter/X 搜索到的关于「{query}」的推文内容，并总结核心信息。\n\n"
        f"搜索结果：\n{context}\n\n"
        f"请按以下格式输出：\n"
        f"1. 【账号概况】简述该账号最近的主要动态\n"
        f"2. 【重点内容】列出2-4条最重要的资讯（包含链接）\n"
        f"3. 【趋势判断】该领域的整体趋势\n\n"
        f"用中文回答，简洁有条理。"
    )
    
    summary = llm.complete(prompt, SYSTEM_PROMPT)
    
    return SearchResponse(
        query=req.query,
        summary=summary,
        timestamp=datetime.now().isoformat(),
    )