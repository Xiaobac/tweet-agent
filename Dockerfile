# TweetAgent Dockerfile
# 使用多阶段构建，减小镜像体积

# ─────────────────────────────────────────────
# Stage 1: 构建后端
# ─────────────────────────────────────────────
FROM python:3.10-slim AS backend-builder

WORKDIR /build

# 安装依赖
COPY backend/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# 复制后端代码
COPY backend/ .

# ─────────────────────────────────────────────
# Stage 2: 运行镜像
# ─────────────────────────────────────────────
FROM python:3.10-slim

# 设置中文环境（解决 Windows Docker 中文乱码）
ENV LANG=C.UTF-8
ENV PYTHONIOENCODING=utf-8
ENV PYTHONUNBUFFERED=1

WORKDIR /app

# 从 builder 复制已安装的依赖和代码
COPY --from=backend-builder /usr/local/lib/python3.10/site-packages /usr/local/lib/python3.10/site-packages
COPY --from=backend-builder /build /app

# 暴露端口
EXPOSE 8000

# 启动命令
CMD ["python", "main.py"]