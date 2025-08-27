# 开发者指南 | Developer Guide

## 📋 目录 | Table of Contents

- [项目概述](#项目概述--project-overview)
- [开发环境设置](#开发环境设置--development-setup)
- [项目架构](#项目架构--project-architecture)
- [编码规范](#编码规范--coding-standards)
- [组件开发](#组件开发--component-development)
- [国际化开发](#国际化开发--i18n-development)
- [样式指南](#样式指南--styling-guide)
- [测试指南](#测试指南--testing-guide)
- [性能优化](#性能优化--performance-optimization)
- [部署流程](#部署流程--deployment-process)

## 项目概述 | Project Overview

### 技术选型 | Technology Stack

- **React 18**: 现代化的前端框架，使用函数组件和Hooks
- **Vite**: 快速的构建工具和开发服务器
- **Tailwind CSS**: 实用优先的CSS框架
- **react-i18next**: 国际化解决方案
- **Lucide React**: 现代化的图标库

### 项目特点 | Project Features

- 🌐 多语言支持（中文/英文）
- 📱 完全响应式设计
- ⚡ 快速的开发和构建体验
- 🎨 现代化的UI设计
- 🔧 模块化的组件架构

## 开发环境设置 | Development Setup

### 必要条件 | Prerequisites

```bash
# 检查Node.js版本 | Check Node.js version
node --version  # 需要 >= 16.0.0

# 检查包管理器 | Check package manager
npm --version   # 或 pnpm --version
```

### 环境配置 | Environment Configuration

1. **克隆项目** | Clone Repository
```bash
git clone <repository-url>
cd e2b-carshome
```

2. **安装依赖** | Install Dependencies
```bash
npm install
# 或者使用 pnpm (推荐)
pnpm install
```

3. **启动开发服务器** | Start Development Server
```bash
npm run dev
# 或者
pnpm dev
```

4. **访问应用** | Access Application
```
http://localhost:5173
```

## 项目架构 | Project Architecture

### 目录结构详解 | Directory Structure Details

```
src/
├── components/           # 可复用组件
│   ├── Header.jsx       # 导航头部
│   ├── Hero.jsx         # 首页横幅
│   ├── Features.jsx     # 功能特色展示
│   ├── Testimonials.jsx # 客户评价
│   ├── Pricing.jsx      # 价格方案
│   ├── CTA.jsx          # 行动号召
│   └── Footer.jsx       # 页脚
├── i18n/                # 国际化配置
│   ├── index.js         # i18n初始化配置
│   └── locales/         # 语言包
│       ├── en.json      # 英文翻译
│       └── zh.json      # 中文翻译
├── App.jsx              # 主应用组件
├── main.jsx             # 应用入口点
└── index.css            # 全局样式
```

### 组件层次结构 | Component Hierarchy

```
App
├── Header (导航 + 语言切换)
├── Hero (主横幅)
├── Features (功能特色)
├── Testimonials (客户评价)
├── Pricing (价格方案)
├── CTA (行动号召)
└── Footer (页脚信息)
```

## 编码规范 | Coding Standards

### JavaScript/JSX 规范

1. **组件命名**: 使用PascalCase
```jsx
// ✅ 正确
function CarCard() {}

// ❌ 错误
function carCard() {}
function car_card() {}
```

2. **文件命名**: 组件文件使用PascalCase.jsx
```
✅ Header.jsx
✅ CarCard.jsx
❌ header.jsx
❌ car-card.jsx
```

3. **变量命名**: 使用camelCase
```jsx
// ✅ 正确
const carPrice = 100;
const isAvailable = true;

// ❌ 错误
const car_price = 100;
const IsAvailable = true;
```

4. **常量命名**: 使用UPPER_SNAKE_CASE
```jsx
// ✅ 正确
const MAX_RENTAL_DAYS = 30;
const API_BASE_URL = 'https://api.example.com';
```

### React 最佳实践

1. **使用函数组件和Hooks**
```jsx
// ✅ 推荐
import { useState, useEffect } from 'react';

function CarList() {
  const [cars, setCars] = useState([]);
  
  useEffect(() => {
    // 获取数据逻辑
  }, []);
  
  return <div>{/* 组件内容 */}</div>;
}
```

2. **Props解构**
```jsx
// ✅ 推荐
function CarCard({ title, price, image, onBook }) {
  return (
    <div>
      <h3>{title}</h3>
      <p>{price}</p>
      <img src={image} alt={title} />
      <button onClick={onBook}>预订</button>
    </div>
  );
}

// ❌ 不推荐
function CarCard(props) {
  return (
    <div>
      <h3>{props.title}</h3>
      <p>{props.price}</p>
      {/* ... */}
    </div>
  );
}
```

3. **条件渲染**
```jsx
// ✅ 简单条件
{isLoading && <LoadingSpinner />}

// ✅ 复杂条件
{status === 'loading' ? (
  <LoadingSpinner />
) : status === 'error' ? (
  <ErrorMessage />
) : (
  <CarList cars={cars} />
)}
```

## 组件开发 | Component Development

### 组件结构模板

```jsx
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { SomeIcon } from 'lucide-react';

/**
 * 组件描述
 * @param {Object} props - 组件属性
 * @param {string} props.title - 标题
 * @param {Function} props.onClick - 点击处理函数
 */
function ComponentName({ title, onClick }) {
  const { t } = useTranslation();
  const [state, setState] = useState(initialValue);

  const handleSomething = () => {
    // 处理逻辑
  };

  return (
    <div className="component-container">
      {/* 组件内容 */}
    </div>
  );
}

export default ComponentName;
```

### 组件设计原则

1. **单一职责**: 每个组件只负责一个功能
2. **可复用性**: 设计时考虑复用场景
3. **可测试性**: 便于单元测试
4. **性能优化**: 避免不必要的重渲染

### 状态管理

```jsx
// ✅ 本地状态
const [isOpen, setIsOpen] = useState(false);

// ✅ 复杂状态使用useReducer
const [state, dispatch] = useReducer(reducer, initialState);

// ✅ 副作用处理
useEffect(() => {
  // 副作用逻辑
  return () => {
    // 清理逻辑
  };
}, [dependencies]);
```

## 国际化开发 | i18n Development

### 添加新的翻译键

1. **在语言文件中添加翻译**
```json
// src/i18n/locales/zh.json
{
  "newFeature": {
    "title": "新功能标题",
    "description": "新功能描述"
  }
}

// src/i18n/locales/en.json
{
  "newFeature": {
    "title": "New Feature Title",
    "description": "New feature description"
  }
}
```

2. **在组件中使用翻译**
```jsx
import { useTranslation } from 'react-i18next';

function NewFeature() {
  const { t } = useTranslation();
  
  return (
    <div>
      <h2>{t('newFeature.title')}</h2>
      <p>{t('newFeature.description')}</p>
    </div>
  );
}
```

### 翻译最佳实践

1. **使用命名空间组织翻译键**
```json
{
  "header": {
    "navigation": {
      "home": "首页",
      "about": "关于我们"
    }
  },
  "pricing": {
    "plans": {
      "basic": "基础版",
      "premium": "高级版"
    }
  }
}
```

2. **处理复数形式**
```json
{
  "car": "汽车",
  "car_plural": "汽车",
  "carCount": "{{count}} 辆汽车"
}
```

## 样式指南 | Styling Guide

### Tailwind CSS 使用规范

1. **响应式设计**
```jsx
<div className="w-full md:w-1/2 lg:w-1/3">
  {/* 移动端全宽，平板半宽，桌面端1/3宽 */}
</div>
```

2. **状态样式**
```jsx
<button className="bg-blue-500 hover:bg-blue-600 focus:ring-2 focus:ring-blue-300 disabled:opacity-50">
  按钮
</button>
```

3. **组件样式组织**
```jsx
// ✅ 推荐：将样式分组
const buttonStyles = "px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors";

<button className={buttonStyles}>
  点击我
</button>
```

### 自定义样式

```css
/* src/index.css */
@tailwind base;
@tailwind components;
@tailwind utilities;

/* 自定义组件样式 */
@layer components {
  .btn-primary {
    @apply px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors;
  }
}
```

## 测试指南 | Testing Guide

### 单元测试示例

```jsx
// __tests__/Header.test.jsx
import { render, screen } from '@testing-library/react';
import { I18nextProvider } from 'react-i18next';
import Header from '../src/components/Header';
import i18n from '../src/i18n';

test('renders header with navigation', () => {
  render(
    <I18nextProvider i18n={i18n}>
      <Header />
    </I18nextProvider>
  );
  
  expect(screen.getByText('Car Home Riyadh')).toBeInTheDocument();
});
```

### 测试最佳实践

1. **测试用户行为而非实现细节**
2. **使用语义化的查询方法**
3. **模拟外部依赖**
4. **保持测试简单和专注**

## 性能优化 | Performance Optimization

### React 性能优化

1. **使用React.memo防止不必要的重渲染**
```jsx
import { memo } from 'react';

const CarCard = memo(function CarCard({ car }) {
  return (
    <div>
      {/* 组件内容 */}
    </div>
  );
});
```

2. **使用useMemo和useCallback**
```jsx
const expensiveValue = useMemo(() => {
  return computeExpensiveValue(data);
}, [data]);

const handleClick = useCallback(() => {
  // 处理点击
}, [dependency]);
```

### 构建优化

1. **代码分割**
```jsx
import { lazy, Suspense } from 'react';

const LazyComponent = lazy(() => import('./LazyComponent'));

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <LazyComponent />
    </Suspense>
  );
}
```

2. **图片优化**
```jsx
// 使用适当的图片格式和尺寸
<img 
  src="car-image.webp" 
  alt="汽车图片" 
  loading="lazy"
  className="w-full h-auto"
/>
```

## 部署流程 | Deployment Process

### 构建检查清单

- [ ] 运行 `npm run build` 确保构建成功
- [ ] 检查构建产物大小
- [ ] 测试生产环境功能
- [ ] 验证国际化功能
- [ ] 检查响应式设计
- [ ] 性能测试

### 部署步骤

1. **本地构建测试**
```bash
npm run build
npm run preview
```

2. **提交代码**
```bash
git add .
git commit -m "feat: add new feature"
git push origin main
```

3. **部署到生产环境**
```bash
# 根据部署平台选择相应命令
vercel --prod
# 或
netlify deploy --prod
```

## 故障排除 | Troubleshooting

### 常见问题

1. **构建失败**
   - 检查依赖版本兼容性
   - 清理node_modules重新安装
   - 检查语法错误

2. **国际化不工作**
   - 确认语言文件路径正确
   - 检查i18n配置
   - 验证翻译键是否存在

3. **样式问题**
   - 检查Tailwind配置
   - 确认CSS导入顺序
   - 验证响应式断点

### 调试技巧

```jsx
// 开发环境调试
if (process.env.NODE_ENV === 'development') {
  console.log('Debug info:', data);
}

// React DevTools
// 安装React Developer Tools浏览器扩展
```

---

## 📞 获取帮助 | Getting Help

- **项目文档**: 查看README.md
- **技术问题**: 创建GitHub Issue
- **代码审查**: 提交Pull Request
- **团队沟通**: 联系项目维护者

**祝你开发愉快！| Happy Coding!** 🚀