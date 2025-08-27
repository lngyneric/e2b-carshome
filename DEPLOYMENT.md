# 部署指南 | Deployment Guide

本文档提供了Car Home Riyadh项目的详细部署指南，包括多种部署平台的配置和最佳实践。

This document provides detailed deployment instructions for the Car Home Riyadh project, including configurations for multiple deployment platforms and best practices.

## 📋 目录 | Table of Contents

- [构建准备](#构建准备--build-preparation)
- [Vercel部署](#vercel部署--vercel-deployment)
- [Netlify部署](#netlify部署--netlify-deployment)
- [GitHub Pages部署](#github-pages部署--github-pages-deployment)
- [自定义服务器部署](#自定义服务器部署--custom-server-deployment)
- [Docker部署](#docker部署--docker-deployment)
- [环境变量配置](#环境变量配置--environment-variables)
- [性能优化](#性能优化--performance-optimization)
- [监控和维护](#监控和维护--monitoring-and-maintenance)

## 构建准备 | Build Preparation

### 预构建检查清单 | Pre-build Checklist

在部署之前，请确保完成以下检查：

- [ ] 所有功能正常工作
- [ ] 国际化功能测试通过
- [ ] 响应式设计在各设备上正常显示
- [ ] 所有依赖项已正确安装
- [ ] 代码已通过linting检查
- [ ] 构建过程无错误

### 本地构建测试 | Local Build Testing

```bash
# 安装依赖
npm install

# 运行构建
npm run build

# 预览构建结果
npm run preview

# 访问 http://localhost:4173 测试构建版本
```

### 构建优化 | Build Optimization

```bash
# 分析构建包大小
npm run build -- --analyze

# 检查构建产物
ls -la dist/
```

## Vercel部署 | Vercel Deployment

### 方法一：通过Vercel CLI

1. **安装Vercel CLI**
```bash
npm install -g vercel
```

2. **登录Vercel**
```bash
vercel login
```

3. **部署项目**
```bash
# 首次部署
vercel

# 生产环境部署
vercel --prod
```

### 方法二：通过GitHub集成

1. 将代码推送到GitHub仓库
2. 访问 [Vercel Dashboard](https://vercel.com/dashboard)
3. 点击"New Project"
4. 选择GitHub仓库
5. 配置构建设置：
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`

### Vercel配置文件 | Vercel Configuration

创建 `vercel.json` 文件：

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "devCommand": "npm run dev",
  "installCommand": "npm install",
  "framework": "vite",
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ],
  "headers": [
    {
      "source": "/assets/(.*)",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=31536000, immutable"
        }
      ]
    }
  ]
}
```

## Netlify部署 | Netlify Deployment

### 方法一：通过Netlify CLI

1. **安装Netlify CLI**
```bash
npm install -g netlify-cli
```

2. **登录Netlify**
```bash
netlify login
```

3. **构建和部署**
```bash
# 构建项目
npm run build

# 部署到Netlify
netlify deploy --dir=dist

# 生产环境部署
netlify deploy --prod --dir=dist
```

### 方法二：通过Git集成

1. 将代码推送到Git仓库
2. 访问 [Netlify Dashboard](https://app.netlify.com/)
3. 点击"New site from Git"
4. 选择Git提供商和仓库
5. 配置构建设置：
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`

### Netlify配置文件 | Netlify Configuration

创建 `netlify.toml` 文件：

```toml
[build]
  command = "npm run build"
  publish = "dist"

[build.environment]
  NODE_VERSION = "18"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[[headers]]
  for = "/assets/*"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"

[[headers]]
  for = "/*.js"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"

[[headers]]
  for = "/*.css"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"
```

## GitHub Pages部署 | GitHub Pages Deployment

### 使用GitHub Actions自动部署

创建 `.github/workflows/deploy.yml` 文件：

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    
    steps:
    - name: Checkout
      uses: actions/checkout@v3
      
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
        cache: 'npm'
        
    - name: Install dependencies
      run: npm ci
      
    - name: Build
      run: npm run build
      
    - name: Deploy to GitHub Pages
      uses: peaceiris/actions-gh-pages@v3
      if: github.ref == 'refs/heads/main'
      with:
        github_token: ${{ secrets.GITHUB_TOKEN }}
        publish_dir: ./dist
```

### 配置GitHub Pages

1. 在GitHub仓库设置中启用GitHub Pages
2. 选择"GitHub Actions"作为源
3. 推送代码到main分支触发自动部署

### Vite配置调整 | Vite Configuration for GitHub Pages

修改 `vite.config.js`：

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/repository-name/', // 替换为你的仓库名
  build: {
    outDir: 'dist',
    assetsDir: 'assets'
  }
})
```

## 自定义服务器部署 | Custom Server Deployment

### 使用Nginx

1. **构建项目**
```bash
npm run build
```

2. **上传构建文件到服务器**
```bash
scp -r dist/* user@server:/var/www/carhome/
```

3. **Nginx配置**
```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /var/www/carhome;
    index index.html;

    # 处理SPA路由
    location / {
        try_files $uri $uri/ /index.html;
    }

    # 静态资源缓存
    location /assets/ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # Gzip压缩
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
}
```

### 使用Apache

创建 `.htaccess` 文件：

```apache
RewriteEngine On
RewriteBase /

# 处理SPA路由
RewriteRule ^index\.html$ - [L]
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.html [L]

# 启用Gzip压缩
<IfModule mod_deflate.c>
    AddOutputFilterByType DEFLATE text/plain
    AddOutputFilterByType DEFLATE text/html
    AddOutputFilterByType DEFLATE text/xml
    AddOutputFilterByType DEFLATE text/css
    AddOutputFilterByType DEFLATE application/xml
    AddOutputFilterByType DEFLATE application/xhtml+xml
    AddOutputFilterByType DEFLATE application/rss+xml
    AddOutputFilterByType DEFLATE application/javascript
    AddOutputFilterByType DEFLATE application/x-javascript
</IfModule>

# 设置缓存
<IfModule mod_expires.c>
    ExpiresActive on
    ExpiresByType text/css "access plus 1 year"
    ExpiresByType application/javascript "access plus 1 year"
    ExpiresByType image/png "access plus 1 year"
    ExpiresByType image/jpg "access plus 1 year"
    ExpiresByType image/jpeg "access plus 1 year"
</IfModule>
```

## Docker部署 | Docker Deployment

### 创建Dockerfile

```dockerfile
# 构建阶段
FROM node:18-alpine as build

WORKDIR /app

# 复制package文件
COPY package*.json ./

# 安装依赖
RUN npm ci --only=production

# 复制源代码
COPY . .

# 构建应用
RUN npm run build

# 生产阶段
FROM nginx:alpine

# 复制构建产物
COPY --from=build /app/dist /usr/share/nginx/html

# 复制Nginx配置
COPY nginx.conf /etc/nginx/conf.d/default.conf

# 暴露端口
EXPOSE 80

# 启动Nginx
CMD ["nginx", "-g", "daemon off;"]
```

### 创建nginx.conf

```nginx
server {
    listen 80;
    server_name localhost;
    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /assets/ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
}
```

### 构建和运行Docker容器

```bash
# 构建镜像
docker build -t carhome-app .

# 运行容器
docker run -d -p 80:80 --name carhome carhome-app

# 查看运行状态
docker ps
```

### Docker Compose配置

创建 `docker-compose.yml`：

```yaml
version: '3.8'

services:
  app:
    build: .
    ports:
      - "80:80"
    restart: unless-stopped
    environment:
      - NODE_ENV=production
```

## 环境变量配置 | Environment Variables

### 生产环境变量

创建 `.env.production` 文件：

```env
# API配置
VITE_API_BASE_URL=https://api.carhomeriyadh.com
VITE_APP_VERSION=1.0.0

# 分析工具
VITE_GOOGLE_ANALYTICS_ID=GA_MEASUREMENT_ID
VITE_HOTJAR_ID=HOTJAR_ID

# 功能开关
VITE_ENABLE_ANALYTICS=true
VITE_ENABLE_CHAT=true
```

### 平台特定配置

**Vercel环境变量：**
- 在Vercel Dashboard中设置环境变量
- 支持不同环境（Development, Preview, Production）

**Netlify环境变量：**
- 在Netlify Dashboard的Site settings中配置
- 或在 `netlify.toml` 中设置

```toml
[build.environment]
  VITE_API_BASE_URL = "https://api.carhomeriyadh.com"
  VITE_APP_VERSION = "1.0.0"
```

## 性能优化 | Performance Optimization

### 构建优化

```javascript
// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],