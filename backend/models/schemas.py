"""
Pydantic schemas for request/response models
"""
from pydantic import BaseModel, Field
from typing import Optional


class SearchRequest(BaseModel):
    """Search request payload"""
    query: str = Field(..., description="Search query, supports 'from:username' syntax")
    count: int = Field(default=10, description="Number of results to fetch", ge=1, le=20)


class BatchRequest(BaseModel):
    """Batch collection request payload"""
    accounts: list[str] = Field(..., description="List of account names to collect")


class ChatRequest(BaseModel):
    """Chat request payload"""
    message: str = Field(..., description="User message")
    history: list[dict] = Field(default_factory=list, description="Conversation history")


class SearchResponse(BaseModel):
    """Search response"""
    query: str
    summary: str
    timestamp: str


class BatchResponse(BaseModel):
    """Batch collection response"""
    summary: str
    accounts_processed: int
    timestamp: str


class ChatResponse(BaseModel):
    """Chat response"""
    content: str


class HealthResponse(BaseModel):
    """Health check response"""
    status: str
    timestamp: str
    has_tavily: bool
    has_dashscope: bool


class AccountsResponse(BaseModel):
    """List accounts response"""
    accounts: list[str]
    count: int