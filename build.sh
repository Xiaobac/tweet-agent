# TweetAgent 一键构建和运行脚本
# 适用于 Linux/macOS/Windows (PowerShell)

# ============================================
# 使用方法:
#   Linux/macOS:   bash build.sh
#   Windows PowerShell: .\build.ps1
# ============================================

echo "=========================================="
echo "TweetAgent Docker 构建脚本"
echo "=========================================="

# 1. 构建 Docker 镜像
echo "[1/4] 构建 Docker 镜像..."
docker build -t tweet-agent:latest .

# 2. 启动服务（后台运行）
echo "[2/4] 启动服务..."
docker-compose up -d

# 3. 等待服务启动
echo "[3/4] 等待服务就绪..."
sleep 10

# 4. 检查状态
echo "[4/4] 检查服务状态..."
docker-compose ps

echo ""
echo "=========================================="
echo "服务已启动!"
echo "  后端: http://localhost:8000"
echo "  前端: http://localhost:3000"
echo "=========================================="
echo ""
echo "常用命令:"
echo "  查看日志: docker-compose logs -f"
echo "  停止服务: docker-compose down"
echo "  重启服务: docker-compose restart"