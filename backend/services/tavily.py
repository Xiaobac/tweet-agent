"""
Tavily search service - Search Twitter/X via Tavily API
"""
import httpx
from typing import Optional

from services.env import TAVILY_KEY


class TavilySearch:
    """Tavily API wrapper for Twitter/X search"""
    
    BASE_URL = "https://api.tavily.com/search"
    
    def __init__(self, api_key: Optional[str] = None):
        self.api_key = api_key or TAVILY_KEY
    
    def search(self, query: str, count: int = 10) -> list[dict]:
        """
        Search via Tavily API.
        
        Args:
            query: Search query (e.g., "OpenAI" or "from:OpenAI")
            count: Max results (1-15)
            
        Returns:
            List of result dicts with 'title', 'url', 'content'
        """
        if not self.api_key:
            return []
        
        try:
            with httpx.Client(timeout=30.0) as client:
                resp = client.post(
                    self.BASE_URL,
                    json={
                        "query": f"site:x.com {query}",
                        "max_results": min(count, 15),
                        "search_depth": "basic",
                    },
                    headers={"Authorization": f"Bearer {self.api_key}"},
                )
            
            data = resp.json()
            results = []
            
            for r in data.get("results", [])[:count]:
                results.append({
                    "title": r.get("title", ""),
                    "url": r.get("url", ""),
                    "content": r.get("content", "")[:400],
                })
            
            return results
            
        except Exception:
            return []


# Singleton instance
tavily = TavilySearch()