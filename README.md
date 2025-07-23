# 清迈国际学校社区论坛

一个专为清迈国际学校师生家长设计的社区交流平台。

## 项目概述

- **目标用户**: 清迈国际学校的教师、学生、家长、管理人员
- **核心功能**: 论坛交流、学校信息、用户管理、意见反馈
- **技术栈**: Next.js 14 + TypeScript + Tailwind CSS + SQLite

## 当前开发阶段

### ✅ 已完成
- 项目基础配置
- Next.js 14 框架搭建
- TypeScript 配置
- Tailwind CSS 配置
- 基础首页布局
- 数据库设计 (Prisma + SQLite)
- 清迈国际学校数据集成 (12所学校)
- 学校列表页面

### 🚧 下一步计划
1. **初始化数据库**
   ```bash
   npx prisma db push
   npm run db:seed
   ```

2. **用户认证系统**
   - 注册/登录页面
   - JWT 认证
   - 用户权限管理

3. **论坛基础功能**
   - 发帖功能
   - 回复功能
   - 分类管理

4. **意见反馈系统**
   - 向学校发送意见表单
   - 意见管理后台

## 项目结构

```
website/
├── app/                    # Next.js App Router
│   ├── globals.css        # 全局样式
│   ├── layout.tsx         # 根布局
│   └── page.tsx           # 首页
├── components/            # 可复用组件
├── lib/                   # 工具函数和配置
├── prisma/               # 数据库配置
├── public/               # 静态资源
└── types/                # TypeScript 类型定义
```

## 开发环境要求

- Node.js 18+
- npm 或 yarn
- Git

## 快速开始

1. 克隆项目
2. 安装依赖: `npm install`
3. 启动开发服务器: `npm run dev`
4. 访问 http://localhost:3000

## 技术栈详情

- **前端框架**: Next.js 14 (React 18)
- **样式**: Tailwind CSS
- **数据库**: SQLite + Prisma
- **认证**: JWT + bcrypt
- **UI组件**: Ant Design
- **状态管理**: Zustand
- **表单处理**: React H
ook Form + Zod 