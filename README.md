# Car Home Riyadh - 汽车租赁服务平台

一个现代化的汽车租赁服务网站，提供多语言支持（中文/英文）和响应式设计。

A modern car rental service website with multilingual support (Chinese/English) and responsive design.

## 🚗 项目简介 | Project Overview

**中文：**
Car Home Riyadh 是一个专业的汽车租赁服务平台，为用户提供便捷的在线汽车预订服务。网站采用现代化的设计风格，支持中英文双语切换，提供多种车型选择和灵活的租赁方案。

**English:**
Car Home Riyadh is a professional car rental service platform that provides users with convenient online car booking services. The website features a modern design style, supports bilingual switching between Chinese and English, and offers various vehicle types and flexible rental plans.

## ✨ 功能特性 | Features

### 核心功能 | Core Features
- 🌐 **多语言支持** | Multilingual Support (中文/English)
- 📱 **响应式设计** | Responsive Design
- 🚙 **多种车型** | Multiple Vehicle Types
- 💰 **灵活定价** | Flexible Pricing Plans
- ⭐ **客户评价** | Customer Reviews
- 📞 **24/7客服** | 24/7 Customer Support

### 页面功能 | Page Features
- **首页** | Homepage - 品牌展示和服务介绍
- **功能特色** | Features - 服务优势展示
- **客户评价** | Testimonials - 真实用户反馈
- **价格方案** | Pricing - 详细的租赁价格
- **联系我们** | Contact - 联系方式和行动号召

## 🛠️ 技术栈 | Tech Stack

- **前端框架** | Frontend: React 18
- **构建工具** | Build Tool: Vite
- **样式框架** | Styling: Tailwind CSS
- **国际化** | i18n: react-i18next
- **图标库** | Icons: Lucide React
- **开发语言** | Language: JavaScript/JSX

## 📦 安装指南 | Installation Guide

### 环境要求 | Prerequisites
- Node.js >= 16.0.0
- npm 或 pnpm

### 安装步骤 | Installation Steps

```bash
# 克隆项目 | Clone the repository
git clone <repository-url>
cd e2b-carshome

# 安装依赖 | Install dependencies
npm install
# 或者 | or
pnpm install

# 启动开发服务器 | Start development server
npm run dev
# 或者 | or
pnpm dev
```

### 访问应用 | Access Application
打开浏览器访问：http://localhost:5173

Open your browser and visit: http://localhost:5173

## 🏗️ 项目结构 | Project Structure

```
e2b-carshome/
├── public/                 # 静态资源 | Static assets
├── src/                   # 源代码 | Source code
│   ├── components/        # React组件 | React components
│   │   ├── Header.jsx     # 头部导航 | Header navigation
│   │   ├── Hero.jsx       # 首页横幅 | Hero section
│   │   ├── Features.jsx   # 功能特色 | Features section
│   │   ├── Testimonials.jsx # 客户评价 | Testimonials
│   │   ├── Pricing.jsx    # 价格方案 | Pricing plans
│   │   ├── CTA.jsx        # 行动号召 | Call to action
│   │   └── Footer.jsx     # 页脚 | Footer
│   ├── i18n/             # 国际化配置 | i18n configuration
│   │   ├── index.js      # i18n初始化 | i18n initialization
│   │   └── locales/      # 语言包 | Language files
│   │       ├── en.json   # 英文翻译 | English translations
│   │       └── zh.json   # 中文翻译 | Chinese translations
│   ├── App.jsx           # 主应用组件 | Main app component
│   ├── main.jsx          # 应用入口 | Application entry
│   └── index.css         # 全局样式 | Global styles
├── package.json          # 项目配置 | Project configuration
├── vite.config.js        # Vite配置 | Vite configuration
├── tailwind.config.js    # Tailwind配置 | Tailwind configuration
└── README.md             # 项目文档 | Project documentation
```

## 🌐 国际化使用 | i18n Usage

### 语言切换 | Language Switching
网站支持中英文双语切换，用户可以通过页面右上角的语言切换按钮进行切换。

The website supports bilingual switching between Chinese and English. Users can switch languages using the language toggle button in the top right corner.

### 添加新翻译 | Adding New Translations

1. 在 `src/i18n/locales/` 目录下编辑对应的语言文件
2. 在组件中使用 `useTranslation` hook

```jsx
import { useTranslation } from 'react-i18next';

function MyComponent() {
  const { t } = useTranslation();
  return <h1>{t('key')}</h1>;
}
```

## 🚀 部署指南 | Deployment Guide

### 构建生产版本 | Build for Production

```bash
# 构建项目 | Build the project
npm run build
# 或者 | or
pnpm build

# 预览构建结果 | Preview build
npm run preview
# 或者 | or
pnpm preview
```

### 部署选项 | Deployment Options

- **Vercel**: 推荐用于快速部署
- **Netlify**: 适合静态网站托管
- **GitHub Pages**: 免费的静态网站托管
- **自定义服务器**: 部署到自己的服务器

## 📝 开发指南 | Development Guide

### 代码规范 | Code Standards
- 使用 ESLint 进行代码检查
- 遵循 React 最佳实践
- 组件采用函数式组件和 Hooks
- 使用 Tailwind CSS 进行样式开发

### 组件开发 | Component Development
- 每个组件都应该是独立和可复用的
- 使用 PropTypes 或 TypeScript 进行类型检查
- 遵循单一职责原则
- 保持组件的简洁性

## 🤝 贡献指南 | Contributing

1. Fork 项目 | Fork the project
2. 创建功能分支 | Create a feature branch
3. 提交更改 | Commit your changes
4. 推送到分支 | Push to the branch
5. 创建 Pull Request | Create a Pull Request

## 📄 许可证 | License

MIT License - 详见 LICENSE 文件

## 📞 联系我们 | Contact

- **项目维护者** | Project Maintainer: Car Home Riyadh Team
- **邮箱** | Email: contact@carhomeriyadh.com
- **网站** | Website: https://carhomeriyadh.com

---

**感谢使用 Car Home Riyadh！| Thank you for using Car Home Riyadh!** 🚗✨