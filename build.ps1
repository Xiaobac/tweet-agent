# TweetAgent Docker Build Script for Windows PowerShell

Write-Host "==========================================" -ForegroundColor Cyan
Write-Host "TweetAgent Docker 构建脚本" -ForegroundColor Cyan
Write-Host "==========================================" -ForegroundColor Cyan

# 1. 构建 Docker 镜像
Write-Host "[1/4] 构建 Docker 镜像..." -ForegroundColor Yellow
docker build -t tweet-agent:latest .

# 2. 启动服务（后台运行）
Write-Host "[2/4] 启动服务..." -ForegroundColor Yellow
docker-compose up -d

# 3. 等待服务启动
Write-Host "[3/4] 等待服务就绪..." -ForegroundColor Yellow
Start-Sleep -Seconds 10

# 4. 检查状态
Write-Host "[4/4] 检查服务状态..." -ForegroundColor Yellow
docker-compose ps

Write-Host ""
Write-Host "==========================================" -ForegroundColor Green
Write-Host "服务已启动!" -ForegroundColor Green
Write-Host "  后端: http://localhost:8000" -ForegroundColor Green
Write-Host "  前端: http://localhost:3000" -ForegroundColor Green
Write-Host "==========================================" -ForegroundColor Green
Write-Host ""
Write-Host "常用命令:" -ForegroundColor Cyan
Write-Host "  查看日志: docker-compose logs -f" -ForegroundColor White
Write-Host "  停止服务: docker-compose down" -ForegroundColor White
Write-Host "  重启服务: docker-compose restart" -ForegroundColor White