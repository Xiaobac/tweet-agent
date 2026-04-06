"""
Environment loader service - Loads .env with multiple fallback paths
"""
import os
from pathlib import Path
from typing import Optional
from dotenv import load_dotenv


def load_env() -> tuple[str, str]:
    """
    Load .env from multiple fallback paths.
    
    Priority:
    1. backend/.env (same as this file)
    2. agent-tweet-chain/.env (project root)
    3. workspace root (parent of parent)
    
    Returns:
        tuple: (DASHSCOPE_API_KEY, TAVILY_API_KEY)
    """
    backend_dir = Path(__file__).resolve().parent.parent
    project_dir = backend_dir.parent
    workspace_dir = project_dir.parent
    
    # Try all fallback paths
    env_paths = [
        backend_dir / '.env',
        project_dir / '.env',
        workspace_dir / '.env',
    ]
    
    for env_path in env_paths:
        if env_path.exists():
            load_dotenv(str(env_path), override=True)
    
    # Direct file read fallback if env vars still empty
    dashscope_key = os.getenv('DASHSCOPE_API_KEY', '')
    tavily_key = os.getenv('TAVILY_API_KEY', '')
    
    if not dashscope_key or not tavily_key:
        for env_path in env_paths:
            if env_path.exists():
                content = env_path.read_text(encoding='utf-8')
                for line in content.splitlines():
                    if '=' in line:
                        k, v = line.split('=', 1)
                        key, val = k.strip(), v.strip()
                        if key == 'DASHSCOPE_API_KEY' and not dashscope_key:
                            dashscope_key = val
                        elif key == 'TAVILY_API_KEY' and not tavily_key:
                            tavily_key = val
    
    return dashscope_key, tavily_key


# Load on import
DASHSCOPE_KEY, TAVILY_KEY = load_env()