# 学生学籍管理系统使用指南

## 系统简介

本系统是一个基于Next.js和Prisma的学生学籍管理平台，实现了学生信息管理、课程管理、学籍状态跟踪等功能，采用现代化的Web技术栈和数据库设计。

## 技术架构

### 前端技术
- Next.js 16.0.0 (React 19.2.0)
- TypeScript 5
- Tailwind CSS 4
- 响应式设计

### 后端技术
- Node.js (运行时环境)
- Next.js API Routes
- Prisma ORM 6.18.0
- MySQL数据库
- TypeScript

### 数据库设计
- MySQL 5.7+
- Prisma Schema
- 关系型数据模型

## 环境要求

### 基础环境
- Node.js (v18.0.0或更高版本)
- MySQL (v5.7或更高版本)
- npm (v8.0.0或更高版本)或pnpm

### 浏览器支持
- Chrome (最新版)
- Firefox (最新版)
- Edge (最新版)
- Safari (最新版)

## 下载后配置步骤

### 1. 数据库配置

1. 创建MySQL数据库:
   ```sql
   CREATE DATABASE `student-status-management-system` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   ```

2. 配置数据库连接:
   - 在项目根目录创建`.env`文件
   - 添加数据库连接字符串:
   ```
   DATABASE_URL="mysql://root:your_password@localhost:3306/student-status-management-system"
   ```
   - 将`your_password`替换为你的MySQL密码

### 2. 项目配置

1. 安装依赖:
   ```bash
   npm install
   # 或使用pnpm
   pnpm install
   ```

2. 生成Prisma客户端:
   ```bash
   npm run db:generate
   ```

3. 推送数据库模式:
   ```bash
   npm run db:push
   ```

4. 初始化测试数据:
   ```bash
   npm run db:seed
   ```

5. 启动开发服务器:
   ```bash
   npm run dev
   ```
   成功启动后，系统将运行在 http://localhost:3000

### 3. 系统访问

- 系统访问地址: http://localhost:3000
- 默认管理员账号: admin / admin123
- 默认学生账号: 2021001 / student123

## 功能模块

### 1. 用户认证模块
- **学生登录**: 支持学号和密码登录
- **管理员登录**: 支持管理员ID和密码登录
- **学生注册**: 新学生可以注册账号
- **权限控制**: 基于角色的访问控制

### 2. 学生管理模块
- **个人信息查看**: 查看学籍基本信息
- **学业状态管理**: 管理学业情况、学绩点、智育分数等
- **课程记录**: 查看选修课程记录
- **学分统计**: 统计各类学分情况

### 3. 管理员功能模块
- **学生信息管理**: 添加、编辑、删除学生信息
- **课程管理**: 管理课程信息和选课记录
- **统计报表**: 查看学生统计数据和学业分析
- **数据导出**: 支持学生数据导出功能

### 4. 数据库模型

#### 管理员账户表 (adminaccount)
- id: 管理员ID
- password: 密码
- role: 角色(默认admin)
- createdAt: 创建时间

#### 学生账户表 (studentaccount)
- id: 学号
- password: 密码
- role: 角色(默认student)
- createdAt: 创建时间

#### 学生个人信息表 (studentpersonal)
- id: 学号(外键)
- academicStatus: 学业情况
- gpa: 学绩点
- intellectualScore: 智育分数
- totalCredits: 总学分
- retakeStatus: 补考重读情况

#### 学生选课表 (studentselectedcourse)
- id: 选课记录ID
- studentId: 学号(外键)
- courseName: 课程名称
- courseType: 课程类型
- courseCategory: 课程性质
- credits: 学分

## 生产环境部署

### 1. 构建项目

1. 构建生产版本:
   ```bash
   npm run build
   ```

2. 启动生产服务器:
   ```bash
   npm start
   ```

### 2. 数据库配置

1. 配置生产环境数据库连接:
   - 修改`.env`文件中的`DATABASE_URL`
   - 确保生产数据库已创建并配置正确

2. 推送生产数据库模式:
   ```bash
   npm run db:push
   ```

3. 初始化生产数据:
   ```bash
   npm run db:seed
   ```

### 3. 服务器部署

1. 使用PM2进行进程管理:
   ```bash
   npm install pm2 -g
   pm2 start npm --name "student-management" -- start
   ```

2. 配置Nginx反向代理:
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;
       
       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

## 常用命令

### 开发命令
```bash
npm run dev          # 启动开发服务器
npm run build        # 构建生产版本
npm run start        # 启动生产服务器
npm run lint         # 代码检查
npm run lint:fix     # 自动修复代码问题
```

### 数据库命令
```bash
npm run db:generate  # 生成Prisma客户端
npm run db:push      # 推送数据库模式
npm run db:studio    # 打开Prisma Studio
npm run db:seed      # 初始化测试数据
npm run db:reset     # 重置数据库并重新初始化
```

## 常见问题解决

### 数据库连接失败

- 检查MySQL服务是否正常运行
- 验证数据库用户名和密码是否正确
- 确认数据库名称是否存在
- 检查MySQL用户是否有足够权限
- 确认`.env`文件中的`DATABASE_URL`配置正确

### 前端页面无法访问

- 确认Next.js开发服务器是否正常启动
- 检查端口3000是否被占用
- 验证防火墙设置是否阻止了端口访问

### API请求失败

- 检查API路由是否正确配置
- 确认数据库连接是否正常
- 查看浏览器控制台和服务器日志
- 验证请求参数格式是否正确

### Prisma相关错误

- 运行`npm run db:generate`重新生成客户端
- 检查`schema.prisma`文件语法是否正确
- 确认数据库模式是否与Prisma schema同步

## 系统定制

### 修改系统名称

编辑`app/layout.tsx`文件中的metadata:
```typescript
export const metadata: Metadata = {
  title: "你的系统名称",
  description: "系统描述",
};
```

### 修改数据库配置

1. 修改`prisma/schema.prisma`文件:
```prisma
datasource db {
  provider = "mysql"
  url      = env("DATABASE_URL")
}
```

2. 更新`.env`文件中的数据库连接字符串

### 添加新的数据字段

1. 修改`prisma/schema.prisma`文件添加新字段
2. 运行`npm run db:push`推送更改
3. 更新相关的API路由和前端组件

### 自定义样式

系统使用Tailwind CSS，可以通过修改`app/globals.css`文件或组件内的className来自定义样式。

## 项目结构

```
student-status-management-system/
├── app/                    # Next.js应用目录
│   ├── admin/             # 管理员页面
│   ├── api/               # API路由
│   ├── student/           # 学生页面
│   ├── globals.css        # 全局样式
│   ├── layout.tsx         # 根布局
│   └── page.tsx           # 首页
├── prisma/                # 数据库相关
│   ├── migrations/        # 数据库迁移
│   ├── schema.prisma      # 数据库模式
│   └── seed.ts            # 种子数据
├── src/generated/         # Prisma生成的文件
├── public/               # 静态资源
├── middleware.ts         # 中间件
├── package.json          # 项目配置
├── tsconfig.json         # TypeScript配置
└── README.md            # 项目文档
```

## 技术支持

如有任何问题，请参考项目文档或提交Issue到项目仓库。

## 许可证

MIT