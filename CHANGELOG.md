# Changelog

All notable changes to AI Pulse will be documented in this file.

---

## [v0.5] - 2026-07-13

### 新增
- Agent 执行进度页 `/report/[id]`
- 进度面板组件（进度条 + 7 步骤列表）
- 单步骤卡片组件（状态图标、耗时、输入/输出、警告）
- Demo 模拟执行流程（每阶段 1.5-2.5 秒）

---

## [v0.4] - 2026-07-13

### 新增
- 报告配置页 `/configure`
- 完整表单组件（研究问题、时间范围、领域、竞品、读者、深度、数据模式）
- 表单前端校验 + 错误提示

### 修复
- 关注领域「自定义」按钮：点击后展开可编辑输入框
- 目标读者「自定义」：选中后显示可编辑输入框

---

## [v0.3] - 2026-07-13

### 新增
- 根布局（中文 lang、metadata、Header + Footer 框架）
- Header 组件（Logo + 导航）
- Footer 组件（数据模式标记）
- 首页 `/`（Hero + 逻辑链 + 数据模式 + 核心原则 + 隐私声明）
- 全局样式（专业研究报告风格，无霓虹渐变）

---

## [v0.2] - 2026-07-13

### 新增
- 行业信号 Mock 数据（18 条，覆盖 6 个领域）
- 竞品 Mock 数据（ChatGPT/Claude/Gemini/Perplexity，各 10 项能力评估）
- 用户反馈 Mock 数据（65 条，含去重标记）
- 完整报告 Mock 数据（9 章节、5 图表、3 缺口、2 机会、7 阶段 Agent 运行记录）

---

## [v0.1] - 2026-07-13

### 新增
- 项目初始化（Next.js 16 + TypeScript + Tailwind v4 + App Router）
- 依赖安装（recharts, papaparse, uuid）
- 完整类型定义 `src/lib/types/index.ts`（对齐 data-schema.md）
- 产品文档（product-background, prd, product-boundary, research-methodology, data-schema, report-template）
- 安全配置（.env.local, .env.example, .gitignore）

---

## 版本规则

| 版本 | 阶段 | 说明 |
|---|---|---|
| v0.1 | 阶段 0 | 项目初始化 + 类型定义 |
| v0.2 | 阶段 1 | Mock 数据 |
| v0.3 | 阶段 2 | 布局 + 首页 |
| v0.4 | 阶段 3 | 报告配置页 |
| v0.5 | 阶段 4 | Agent 执行进度页 |
| v0.6 | 阶段 5 | 报告展示 9 章节 |
| v0.7 | 阶段 6 | Agent 逻辑 + API |
| v0.8 | 阶段 7 | 导出 + 报告列表 |
| v0.9 | 阶段 8 | 收尾验证 |
| **v1.0** | **正式发布** | **完整 MVP** |
