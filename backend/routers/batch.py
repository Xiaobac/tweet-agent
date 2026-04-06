"""
Batch router - Multi-account collection endpoint
"""
from fastapi import APIRouter
from datetime import datetime

from models.schemas import BatchRequest, BatchResponse
from services.tavily import tavily
from services.dashscope import llm

router = APIRouter(prefix="/api", tags=["batch"])

SYSTEM_PROMPT = (
    "你是一个专业的 Twitter/X AI 资讯采集助手。\n"
    "核心任务：1) 搜索指定账号最新推文 2) 分析关键信息 3) 输出结构化报告\n"
    "输出要求：每条包含来源账号、核心内容、相关链接；按重要性排序；给出趋势判断。\n"
    "用中文回答，简洁有条理。"
)


@router.post("/batch", response_model=BatchResponse)
def batch_collect(req: BatchRequest):
    """
    Search multiple accounts and generate consolidated report.
    
    Args:
        accounts: List of account names (e.g., ["OpenAI", "AnthropicAI"])
    """
    parts = []
    
    for acc in req.accounts:
        acc_clean = acc.strip()
        if acc_clean.lower().startswith("from:"):
            acc_clean = acc_clean[5:].strip()
        
        results = tavily.search(acc_clean, count=5)
        
        if not results:
            parts.append(f"## @{acc_clean}\n未找到相关推文。\n")
            continue
        
        lines = [f"## @{acc_clean}\n"]
        for i, r in enumerate(results, 1):
            lines.append(f"{i}. {r['title']}")
            if r.get("content"):
                lines.append(f"   {r['content'][:200]}")
        parts.append("\n".join(lines) + "\n")
    
    combined = "\n".join(parts)
    
    prompt = (
        f"请分析以下多账号推文汇总，按公司/项目分组整理并给出综合趋势。\n\n"
        f"{combined}\n\n"
        f"输出要求：\n"
        f"1. 按公司/项目分组，每组简述核心动态\n"
        f"2. 提炼最重要的3-5条跨领域趋势\n"
        f"3. 用中文回答，条理清晰\n\n"
        f"用中文回答。"
    )
    
    summary = llm.complete(prompt, SYSTEM_PROMPT)
    
    return BatchResponse(
        summary=summary,
        accounts_processed=len(req.accounts),
        timestamp=datetime.now().isoformat(),
    )