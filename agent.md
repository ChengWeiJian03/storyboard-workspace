# Agent Guide

本文件用于指导后续 AI Agent 在本项目中进行代码阅读、修改、调试与扩展。请先阅读现有代码，再动手实现；优先延续项目已有结构和交互风格。

## 项目概览

这是一个影视/广告分镜协作工作台，当前包含项目列表、分镜表格、故事板、拍摄计划、通告、成员、导出等页面。前端已有较完整的本地交互原型，后端是 NestJS + Prisma + Redis + Yjs 的接入骨架。

技术栈：

- 前端：Vue 3 + Vite + TypeScript
- 路由/状态：Vue Router + Pinia
- UI：Naive UI + Tailwind CSS + lucide-vue-next
- 表格/拖拽/浮层：@tanstack/vue-table + SortableJS + Floating UI
- 工具/请求/校验：VueUse + ofetch/Axios + Zod
- 后端：NestJS + Prisma + PostgreSQL
- 协作与缓存：Redis + Yjs

## 重要目录

- `src/main.ts`：前端入口，注册 Pinia、Vue Router、Naive UI。
- `src/router.ts`：路由定义，使用 hash history；工作台详情页为 `/detail/:id`。
- `src/views/`：页面级视图。`ShellLayout.vue` 是主应用框架，`ProjectWorkspace.vue` 是项目详情工作区。
- `src/components/`：可复用组件。`ShotTable.vue` 是分镜表格核心组件。
- `src/stores/workspace.ts`：当前主要业务状态，包含项目、镜头、日程、联系人、列设置等本地数据和操作。
- `src/lib/api.ts`：前端 API 客户端。普通 JSON 请求用 `ofetch`，上传等场景用 `axios`。
- `src/lib/schemas.ts`：Zod 表单/数据校验。
- `src/lib/collab.ts`：Yjs 文档创建与本地持久化。
- `server/main.ts`：NestJS 入口，启用 CORS、`api` 全局前缀和全局 `ValidationPipe`。
- `server/src/projects/`：项目与分镜 API 骨架。
- `server/src/collab.gateway.ts`：Yjs WebSocket 协作网关骨架。
- `server/src/prisma.service.ts`：Prisma 生命周期封装。
- `server/src/redis.service.ts`：Redis 客户端封装。
- `prisma/schema.prisma`：PostgreSQL 数据模型。

生成或依赖目录：

- 不要手动修改 `node_modules/`。
- 不要把业务改动写到 `dist/`；构建产物由 `npm run build` 生成。
- `tsconfig.tsbuildinfo` 是 TypeScript 增量构建产物，通常不需要关注。

## 常用命令

```bash
npm run dev
npm run build
npm run preview
npm run server:dev
npm run prisma:generate
npm run prisma:migrate
```

环境变量参考 `.env.example`：

- `DATABASE_URL`：PostgreSQL 连接串。
- `REDIS_URL`：Redis 连接串。
- `VITE_API_URL`：前端请求后端的 API base URL，默认示例为 `http://localhost:3000/api`。

当前没有单独的测试脚本。修改后至少运行 `npm run build` 做 TypeScript 与 Vite 构建校验；涉及后端、数据库或协作能力时，再按需运行 `npm run server:dev`、`npm run prisma:generate`、`npm run prisma:migrate`。

## 前端约定

- Vue 组件使用 `<script setup lang="ts">`。
- 路径别名使用 `@/` 指向 `src/`。
- 保持 TypeScript `strict` 通过，不引入隐式 `any`。
- 页面级状态优先放在 Pinia store；组件内部只保留局部 UI 状态。
- 复用现有 Tailwind utility 和全局类：`tool-button`、`primary-button`、`surface`、`muted`、`table-input`。
- Naive UI 用于表单、弹窗、抽屉、通知、下拉、选择器等通用控件。
- 图标优先使用 `lucide-vue-next`，不要手写重复 SVG 图标。
- 交互式表格继续使用 `@tanstack/vue-table` 管理列和行模型，拖拽排序继续使用 SortableJS。
- 文件上传、图片预览等需要区分本地 `blob:` URL 与真实后端资源 URL；组件卸载时要释放本地对象 URL。
- 响应式布局需要兼顾移动端和桌面端。已有页面大量使用 `flex-wrap`、`overflow-x-auto`、`min-w-0`、`lg:` 断点，新增界面应保持同类策略。

## UI 与产品风格

- 应用是创作生产工具，不是营销落地页；首屏应直接服务项目管理、分镜编辑、计划编排等工作流。
- 视觉基调为浅色、克制、专业，主色来自 Tailwind 扩展：`ink`、`line`、`butter`、`mint`、`coral`。
- 卡片圆角以 8px 为主，避免过度圆润和装饰性渐变。
- 工具按钮应使用图标 + 简短文字或纯图标，并提供 `title`。
- 表格、列表和工作区要优先保证信息密度、可扫描性和稳定尺寸，避免内容编辑时布局跳动。
- 不要在应用内部加入解释“如何使用本功能”的大段营销文案；必要帮助应放入抽屉、提示或空状态。

## 状态与数据流

- 当前前端业务数据主要在 `useWorkspaceStore()` 中模拟，后端 `ProjectsService` 也还是内存数组。接入真实数据库时，要让前端 store 通过 `src/lib/api.ts` 调用 Nest API，并把本地 mock 数据逐步替换为服务端返回数据。
- `Shot`、`Project`、`Schedule`、`ContactGroup` 类型定义在 `src/types.ts`。新增业务字段时，先更新类型，再更新 store、组件列定义、API schema 和 Prisma schema。
- 表单和接口输入校验优先使用 Zod。后端 DTO 目前尚未拆出 class-validator DTO；如要加强后端校验，应与 Nest `ValidationPipe` 配合。
- 分镜排序后需要保持镜号连续。现有 `reorderShots()` 和 `removeShot()` 都会重排镜号，修改时不要破坏这个行为。
- 列设置包含隐藏、删除、重命名。`drag` 和 `actions` 是不可删除列。

## 后端约定

- 所有 HTTP API 当前带 `/api` 前缀。
- 控制器保持薄层，业务逻辑放 service。
- 引入真实持久化时，优先在 service 中使用 `PrismaService`，不要在 controller 里直接访问 Prisma。
- Prisma model 更新后要运行 `npm run prisma:generate`；涉及数据库结构变更时使用 `npm run prisma:migrate`。
- Redis 客户端目前是 lazy connect。新增 Redis 使用方时，应显式处理连接失败、重试和降级路径。
- Yjs 协作网关当前把文档存在内存 `Map`。生产化时应考虑 Redis/PostgreSQL 持久化、房间权限、广播同步和断线恢复。

## API 与校验

- 普通 JSON 请求使用 `api`：

```ts
import { api } from '@/lib/api';
```

- 上传或需要进度/超时配置的请求使用 `uploadClient`。
- 服务端返回的数据进入 UI 前应尽量经过类型或 schema 校验，尤其是分镜字段、项目字段和协作状态。
- 不要把后端内部错误、数据库错误或 Redis 错误原样展示给用户。

## 编码注意事项

- 项目中已有中文内容，但部分文件当前显示为乱码。修改相关文案时，使用 UTF-8 保存，并尽量只改本次需求涉及的文案；如果要系统性修复乱码，应单独处理。
- 保持现有分号、单引号和 2 空格缩进风格。
- 避免无关重构。改动应围绕当前任务，减少对工作流页面的连锁影响。
- 新增依赖前先确认现有依赖是否已经能解决问题。
- 不要把密钥、数据库连接串或用户私有信息写入源码；使用 `.env`，并同步 `.env.example`。
- 修改共享类型、Prisma schema、store 行为、路由或全局样式时，要检查相关页面是否受影响。

## 建议工作流

1. 阅读任务相关文件，确认数据从哪里来、状态在哪里更新、UI 在哪里渲染。
2. 如果涉及前端交互，先定位 Pinia action、视图组件和复用组件。
3. 如果涉及 API，先定位 `src/lib/api.ts`、`server/src/projects/` 和 Prisma schema。
4. 小步修改，保持类型完整。
5. 运行 `npm run build`。
6. 对 UI 改动，启动 `npm run dev` 并在浏览器检查桌面与移动端关键视图。
7. 对后端改动，启动 `npm run server:dev` 并验证对应 API。

## 交付要求

- 说明改了哪些文件和为什么。
- 说明运行过哪些验证命令，以及结果。
- 如果未能验证，明确原因。
- 如果留下后续工作，例如真实数据库接入、协作广播、权限控制或乱码清理，要清楚标注。
