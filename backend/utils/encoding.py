"""
Encoding utilities - Fix UTF-8 double-encoding issues on Windows
"""
import os


def setup_utf8_output():
    """
    Force UTF-8 encoding for stdout/stderr on Windows.
    Windows console defaults to GBK which corrupts Chinese output from LLM.
    """
    if os.name == 'nt':
        import sys, io
        try:
            sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8', errors='replace')
            sys.stderr = io.TextIOWrapper(sys.stderr.buffer, encoding='utf-8', errors='replace')
        except Exception:
            pass
    os.environ['PYTHONIOENCODING'] = 'utf-8'
    os.environ['PYTHONUTF8'] = '1'


def fix_llm_output(text: str) -> str:
    """
    Fix: UTF-8 bytes mis-decoded as latin-1 -> back to proper UTF-8 Chinese.
    
    Chain: LLM text (UTF-8) → written via GBK stdout → read as latin-1 bytes → decoded as UTF-8
    
    Example: "中文" (U+4E2D U+6587)
             → UTF-8 bytes: E4 B8 AD E6 96 87
             → Mis-decode as GBK → garbled chars in latin-1 range (U+0080-U+00FF)
             → Encode back as latin-1 → same garbled bytes
             → Decode as UTF-8 → garbage
    
    Fix: re-encode as latin-1 to get raw bytes, then decode as UTF-8.
    """
    try:
        if any('\u0080' <= c <= '\u00ff' for c in text):
            fixed = text.encode('latin-1').decode('utf-8', errors='replace')
            # Verify it looks like real content (has Chinese chars)
            if any('\u4e00' <= c <= '\u9fff' for c in fixed):
                return fixed
    except (UnicodeDecodeError, UnicodeEncodeError):
        pass
    return text