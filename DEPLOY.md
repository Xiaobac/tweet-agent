# TweetAgent 部署指南

## 方式一：Docker 一键部署（推荐）

### 前置要求
- 安装 [Docker Desktop](https://www.docker.com/products/docker-desktop)
- Windows 用户：确保 WSL2 已启用

### 快速开始

```bash
# Windows (PowerShell)
.\build.ps1

# Linux/macOS
bash build.sh
```

### 手动部署

```bash
# 1. 构建镜像
docker build -t tweet-agent:latest .

# 2. 启动服务
docker-compose up -d

# 3. 访问
# 前端: http://localhost:3000
# 后端: http://localhost:8000
```

### 配置环境变量

编辑 `.env.docker`：
```env
DASHSCOPE_API_KEY=你的通义千问Key
TAVILY_API_KEY=你的Tavily Key
```

### 常用命令

| 命令 | 说明 |
|------|------|
| `docker-compose up -d` | 启动所有服务 |
| `docker-compose down` | 停止所有服务 |
| `docker-compose logs -f` | 查看日志 |
| `docker-compose restart` | 重启服务 |
| `docker-compose ps` | 查看状态 |

---

## 方式二：手动部署（不推荐）

### 后端
```bash
cd backend
pip install -r requirements.txt
python main.py
```

### 前端
```bash
cd frontend
npm install
npm run build
# 用 nginx 或任何静态服务器托管 dist 目录
```

---

## 生产环境注意事项

1. **安全密钥**：不要把 `.env` 提交到代码库
2. **域名**：配置 HTTPS（推荐 Let's Encrypt）
3. **监控**：添加日志收集和健康检查
4. **备份**：定期备份配置和数据
5. **更新**：使用 CI/CD 自动构建和部署