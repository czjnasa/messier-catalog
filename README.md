# Messier Catalog

一个展示 Charles Messier 编录的全部 110 个梅西叶天体的综合性 Web 应用。基于 Next.js 16、TypeScript 和 Tailwind CSS 构建。

## 功能特性

- **交互式画廊**：以精美的网格布局浏览所有梅西叶天体
- **实时搜索**：按名称、类型、星座或 NGC 编号搜索
- **高级过滤**：按天体类型、观测季节和难度等级筛选
- **详细信息**：每个天体页面包含：
  - 来自 NASA (APOD) 的高分辨率图像
  - 天文数据（赤经、赤纬、星等、距离、视大小）
  - 观测指南和难度评级
  - 历史发现信息
- **观测指南**：适合初学者的提示和最佳观测季节
- **响应式设计**：在桌面、平板和移动设备上完美运行
- **深色模式**：内置深色模式支持

## 快速开始

### 前置要求

- Node.js 18 或更高版本
- npm、yarn、pnpm 或 bun

### 安装

```bash
npm install
```

### 开发服务器

```bash
npm run dev
```

在浏览器中打开 [http://localhost:3000](http://localhost:3000) 查看效果。

## 生产环境构建

```bash
npm run build
npm start
```

## 部署到 Vercel

本项目已配置为可轻松部署到 Vercel：

1. 将代码推送到 GitHub
2. 访问 [Vercel](https://vercel.com/new)
3. 导入您的仓库
4. Vercel 将自动检测 Next.js 配置
5. 点击 "Deploy"

或使用 Vercel CLI 部署：

```bash
npm install -g vercel
vercel
```

## 项目结构

```
messier-catalog/
├── src/
│   ├── app/
│   │   ├── objects/[id]/    # 单个天体的动态路由
│   │   ├── layout.tsx       # 根布局
│   │   └── page.tsx        # 首页（画廊）
│   ├── data/
│   │   └── messier-objects.ts  # 梅西叶天体数据
│   └── types/
│       └── messier.ts       # TypeScript 类型定义
├── public/                 # 静态资源
├── package.json
└── tsconfig.json
```

## 添加更多天体

如需添加更多梅西叶天体，请编辑 `src/data/messier-objects.ts`。每个天体应包含：

```typescript
{
  id: number,              // 梅西叶编号 (1-110)
  ngc: string,             // NGC 编号
  name: string,            // 通用名称
  type: MessierType,       // 天体类型
  constellation: Constellation,
  rightAscension: string,   // 赤经坐标
  declination: string,      // 赤纬坐标
  magnitude: number,        // 视星等
  distance: string,        // 与地球的距离
  size: string,           // 视大小（角大小）
  season: Season,          // 最佳观测季节
  discoveryYear: number | string,
  description: string,
  bestObservationConditions: string,
  difficulty: number,      // 1-10 级难度
  imageUrl?: string        // NASA APOD 图像 URL
}
```

## 图像来源

图像来源于 NASA 的天文每日一图 (APOD) 档案库。所有图像均为公共领域，可自由使用。

## 技术栈

- **Next.js 16**：采用 App Router 的 React 框架
- **TypeScript**：类型安全开发
- **Tailwind CSS 4**：实用优先的 CSS 框架
- **React 19**：最新的 React 特性

## 浏览器支持

- Chrome（最新版本）
- Firefox（最新版本）
- Safari（最新版本）
- Edge（最新版本）

## 许可证

本项目是开源项目，采用 MIT 许可证。

## 贡献

欢迎贡献！请随时提交 Pull Request。
