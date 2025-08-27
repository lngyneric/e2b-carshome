# GitHub项目创建和上传指南 | GitHub Project Setup Guide

本文档提供了将Car Home Riyadh项目上传到GitHub的完整步骤指南。

This document provides complete step-by-step instructions for uploading the Car Home Riyadh project to GitHub.

## 📋 目录 | Table of Contents

- [前置准备](#前置准备--prerequisites)
- [创建GitHub仓库](#创建github仓库--create-github-repository)
- [上传项目代码](#上传项目代码--upload-project-code)
- [配置仓库设置](#配置仓库设置--configure-repository-settings)
- [设置GitHub Pages](#设置github-pages--setup-github-pages)
- [配置自动部署](#配置自动部署--setup-automatic-deployment)
- [团队协作设置](#团队协作设置--team-collaboration-setup)
- [最佳实践](#最佳实践--best-practices)

## 前置准备 | Prerequisites

### 1. 创建GitHub账户

如果还没有GitHub账户，请访问 [github.com](https://github.com) 注册。

If you don't have a GitHub account yet, visit [github.com](https://github.com) to sign up.

### 2. 安装Git

确保本地已安装Git：

```bash
# 检查Git版本
git --version

# 如果未安装，请访问 https://git-scm.com/ 下载安装
```

### 3. 配置Git用户信息

```bash
# 设置用户名
git config --global user.name "Your Name"

# 设置邮箱
git config --global user.email "your.email@example.com"

# 验证配置
git config --list
```

### 4. 设置SSH密钥（推荐）

```bash
# 生成SSH密钥
ssh-keygen -t ed25519 -C "your.email@example.com"

# 启动ssh-agent
eval "$(ssh-agent -s)"

# 添加SSH密钥到ssh-agent
ssh-add ~/.ssh/id_ed25519

# 复制公钥到剪贴板
cat ~/.ssh/id_ed25519.pub
```

然后在GitHub设置中添加SSH密钥：
1. 访问 GitHub Settings → SSH and GPG keys
2. 点击 "New SSH key"
3. 粘贴公钥内容
4. 保存

## 创建GitHub仓库 | Create GitHub Repository

### 方法一：通过GitHub网站创建

1. **登录GitHub**
   - 访问 [github.com](https://github.com)
   - 使用您的账户登录

2. **创建新仓库**
   - 点击右上角的 "+" 按钮
   - 选择 "New repository"

3. **配置仓库信息**
   ```
   Repository name: car-home-riyadh
   Description: 🚗 Car Home Riyadh - Modern car rental service website with multilingual support (React + Vite + Tailwind CSS + i18n)
   
   ✅ Public (推荐，便于展示)
   ❌ Add a README file (我们已经有了)
   ❌ Add .gitignore (我们已经有了)
   ❌ Choose a license (可以后续添加)
   ```

4. **点击 "Create repository"**

### 方法二：通过GitHub CLI创建

```bash
# 安装GitHub CLI
# Windows: winget install --id GitHub.cli
# macOS: brew install gh
# Linux: 参考 https://cli.github.com/manual/installation

# 登录GitHub CLI
gh auth login

# 创建仓库
gh repo create car-home-riyadh --public --description "🚗 Car Home Riyadh - Modern car rental service website with multilingual support"
```

## 上传项目代码 | Upload Project Code

### 步骤1：连接本地仓库到GitHub

```bash
# 进入项目目录
cd e2b-carshome

# 添加远程仓库（替换为您的GitHub用户名）
git remote add origin https://github.com/YOUR_USERNAME/car-home-riyadh.git

# 或者使用SSH（如果已配置SSH密钥）
git remote add origin git@github.com:YOUR_USERNAME/car-home-riyadh.git

# 验证远程仓库
git remote -v
```

### 步骤2：推送代码到GitHub

```bash
# 推送到main分支
git branch -M main
git push -u origin main
```

### 步骤3：验证上传成功

访问您的GitHub仓库页面，确认所有文件都已成功上传。

## 配置仓库设置 | Configure Repository Settings

### 1. 仓库描述和标签

在仓库页面点击 "Settings"：

- **Description**: 🚗 Car Home Riyadh - Modern car rental service website with multilingual support
- **Website**: 添加部署后的网站链接
- **Topics**: 添加标签
  ```
  react, vite, tailwindcss, i18n, car-rental, responsive-design, 
  multilingual, javascript, frontend, website
  ```

### 2. 仓库可见性

- **Public**: 推荐，便于展示和分享
- **Private**: 如果需要保密

### 3. 功能设置

在 Settings → General 中配置：

- ✅ Issues (启用问题跟踪)
- ✅ Projects (启用项目管理)
- ✅ Wiki (启用文档)
- ✅ Discussions (启用讨论)

### 4. 分支保护规则

在 Settings → Branches 中设置：

```
Branch name pattern: main

保护规则：
✅ Require a pull request before merging
✅ Require status checks to pass before merging
✅ Require branches to be up to date before merging
✅ Include administrators
```

## 设置GitHub Pages | Setup GitHub Pages

### 1. 启用GitHub Pages

在仓库 Settings → Pages 中：

- **Source**: Deploy from a branch
- **Branch**: gh-pages (如果使用GitHub Actions)
- **Folder**: / (root)

### 2. 配置自定义域名（可选）

如果有自定义域名：

```
Custom domain: www.carhomeriyadh.com
✅ Enforce HTTPS
```

### 3. 创建CNAME文件（如果使用自定义域名）

```bash
echo "www.carhomeriyadh.com" > public/CNAME
git add public/CNAME
git commit -m "feat: add custom domain for GitHub Pages"
git push
```

## 配置自动部署 | Setup Automatic Deployment

### GitHub Actions工作流

创建 `.github/workflows/deploy.yml`：

```yaml
name: Build and Deploy to GitHub Pages

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

# 设置权限
permissions:
  contents: read
  pages: write
  id-token: write

# 只允许一个并发部署
concurrency:
  group: "pages"
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    
    steps:
    - name: Checkout
      uses: actions/checkout@v4
      
    - name: Setup Node.js
      uses: actions/setup-node@v4
      with:
        node-version: '18'
        cache: 'npm'
        
    - name: Install dependencies
      run: npm ci
      
    - name: Build
      run: npm run build
      
    - name: Setup Pages
      uses: actions/configure-pages@v4
      
    - name: Upload artifact
      uses: actions/upload-pages-artifact@v3
      with:
        path: './dist'

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    if: github.ref == 'refs/heads/main'
    
    steps:
    - name: Deploy to GitHub Pages
      id: deployment
      uses: actions/deploy-pages@v4
```

### 提交工作流文件

```bash
# 创建工作流目录
mkdir -p .github/workflows

# 添加并提交工作流文件
git add .github/workflows/deploy.yml
git commit -m "feat: add GitHub Actions workflow for automatic deployment"
git push
```

## 团队协作设置 | Team Collaboration Setup

### 1. 添加协作者

在 Settings → Manage access 中：

- 点击 "Invite a collaborator"
- 输入GitHub用户名或邮箱
- 选择权限级别：
  - **Read**: 只读权限
  - **Triage**: 可以管理issues和PR
  - **Write**: 可以推送代码
  - **Maintain**: 可以管理仓库设置
  - **Admin**: 完全管理权限

### 2. 创建团队

如果是组织仓库：

- 在组织设置中创建团队
- 将团队添加到仓库
- 设置团队权限

### 3. 设置代码审查规则

在 Settings → Branches 中：

```
✅ Require a pull request before merging
  ✅ Require approvals (1-2个审查者)
  ✅ Dismiss stale PR approvals when new commits are pushed
  ✅ Require review from code owners
```

### 4. 创建CODEOWNERS文件

```bash
# 创建CODEOWNERS文件
echo "# Global owners" > .github/CODEOWNERS
echo "* @your-username @team-lead" >> .github/CODEOWNERS
echo "" >> .github/CODEOWNERS
echo "# Frontend specific" >> .github/CODEOWNERS
echo "src/ @frontend-team" >> .github/CODEOWNERS
echo "*.css @design-team" >> .github/CODEOWNERS

git add .github/CODEOWNERS
git commit -m "feat: add code owners file"
git push
```

## 最佳实践 | Best Practices

### 1. 提交信息规范

使用约定式提交（Conventional Commits）：

```bash
# 功能添加
git commit -m "feat: add new car booking feature"

# 错误修复
git commit -m "fix: resolve pricing calculation issue"

# 文档更新
git commit -m "docs: update installation guide"

# 样式调整
git commit -m "style: improve responsive design for mobile"

# 重构代码
git commit -m "refactor: optimize component structure"

# 性能优化
git commit -m "perf: improve image loading performance"

# 测试相关
git commit -m "test: add unit tests for pricing component"
```

### 2. 分支管理策略

```bash
# 主分支
main - 生产环境代码

# 开发分支
develop - 开发环境代码

# 功能分支
feature/user-authentication
feature/payment-integration
feature/admin-dashboard

# 修复分支
hotfix/critical-bug-fix
fix/pricing-calculation

# 发布分支
release/v1.0.0
release/v1.1.0
```

### 3. 标签管理

```bash
# 创建版本标签
git tag -a v1.0.0 -m "Release version 1.0.0"
git push origin v1.0.0

# 查看所有标签
git tag -l

# 删除标签
git tag -d v1.0.0
git push origin --delete v1.0.0
```

### 4. Issue和PR模板

创建 `.github/ISSUE_TEMPLATE/bug_report.md`：

```markdown
---
name: Bug Report
about: Create a report to help us improve
title: '[BUG] '
labels: bug
assignees: ''
---

**Describe the bug**
A clear and concise description of what the bug is.

**To Reproduce**
Steps to reproduce the behavior:
1. Go to '...'
2. Click on '....'
3. Scroll down to '....'
4. See error

**Expected behavior**
A clear and concise description of what you expected to happen.

**Screenshots**
If applicable, add screenshots to help explain your problem.

**Environment:**
 - OS: [e.g. iOS]
 - Browser [e.g. chrome, safari]
 - Version [e.g. 22]

**Additional context**
Add any other context about the problem here.
```

### 5. 安全设置

在 Settings → Security 中：

- ✅ Enable vulnerability alerts
- ✅ Enable security updates
- ✅ Enable secret scanning
- ✅ Enable code scanning

### 6. 备份策略

```bash
# 克隆完整仓库（包括历史）
git clone --mirror https://github.com/username/car-home-riyadh.git

# 定期备份到其他平台
git remote add backup https://gitlab.com/username/car-home-riyadh.git
git push backup --all
git push backup --tags
```

## 🎉 完成检查清单 | Completion Checklist

完成以下检查确保项目设置正确：

- [ ] ✅ GitHub仓库已创建
- [ ] ✅ 本地代码已推送到GitHub
- [ ] ✅ 仓库描述和标签已设置
- [ ] ✅ README.md显示正常
- [ ] ✅ GitHub Pages已配置（如需要）
- [ ] ✅ 自动部署工作流已设置
- [ ] ✅ 分支保护规则已配置
- [ ] ✅ 协作者已添加（如需要）
- [ ] ✅ Issue和PR模板已创建
- [ ] ✅ 安全设置已启用
- [ ] ✅ 项目可以正常访问和使用

## 📞 获取帮助 | Getting Help

如果在设置过程中遇到问题：

- **GitHub文档**: [docs.github.com](https://docs.github.com)
- **GitHub支持**: [support.github.com](https://support.github.com)
- **Git文档**: [git-scm.com/doc](https://git-scm.com/doc)
- **社区论坛**: [github.community](https://github.community)

---

**恭喜！您的Car Home Riyadh项目现在已经成功托管在GitHub上了！🎉**

**Congratulations! Your Car Home Riyadh project is now successfully hosted on GitHub! 🎉**