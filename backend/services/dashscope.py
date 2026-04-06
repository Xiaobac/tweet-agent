"""
DashScope LLM service - Call Alibaba's qwen models via DashScope API
"""
import httpx
from typing import Optional

from services.env import DASHSCOPE_KEY
from utils.encoding import fix_llm_output


class DashScopeLLM:
    """DashScope API wrapper for qwen models"""
    
    BASE_URL = "https://dashscope.aliyuncs.com/compatible-mode/v1"
    DEFAULT_MODEL = "qwen-plus"
    
    def __init__(self, api_key: Optional[str] = None, model: Optional[str] = None):
        self.api_key = api_key or DASHSCOPE_KEY
        self.model = model or self.DEFAULT_MODEL
    
    def complete(self, prompt: str, system: str = "") -> str:
        """
        Call LLM with prompt.
        
        Args:
            prompt: User prompt
            system: System prompt (optional)
            
        Returns:
            LLM response text (UTF-8 cleaned)
        """
        if not self.api_key:
            return "错误：未配置 DASHSCOPE_API_KEY，请在 .env 中添加。"
        
        messages = []
        if system:
            messages.append({"role": "system", "content": system})
        messages.append({"role": "user", "content": prompt})
        
        payload = {
            "model": self.model,
            "messages": messages,
        }
        
        try:
            with httpx.Client(timeout=90.0) as client:
                resp = client.post(
                    f"{self.BASE_URL}/chat/completions",
                    json=payload,
                    headers={
                        "Authorization": f"Bearer {self.api_key}",
                        "Content-Type": "application/json",
                    },
                )
            
            data = resp.json()
            choices = data.get("choices", [])
            
            if choices:
                msg = choices[0].get("message", {})
                content = msg.get("content", "")
                
                # Handle list content (structured output)
                if isinstance(content, list):
                    content = "".join(
                        c.get("text", "") 
                        for c in content 
                        if isinstance(c, dict)
                    )
                
                # Fix encoding issues
                return fix_llm_output(content)
            
            return fix_llm_output(str(data))
            
        except Exception as e:
            return f"LLM 调用失败: {e}"


# Singleton instance
llm = DashScopeLLM()