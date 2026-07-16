# AI Pulse — AI 行业与产品情报 Agent

> 面向 AI 产品从业者和求职者的行业研究工具。自动搜集行业动态、竞品变化和用户反馈，生成可追溯的 HTML 研究报告。

## 快速开始

```bash
# 1. 克隆仓库
git clone <你的仓库地址>
cd "AI Industry & Product  Agent"

# 2. 安装依赖
npm install

# 3. 配置环境变量
cp .env.example .env.local

# 4. 启动开发服务器
npm run dev
```

打开 http://localhost:3000 即可使用。

## 技术栈

- **框架**: Next.js 16+ (App Router)
- **语言**: TypeScript
- **样式**: Tailwind CSS v4
- **图表**: Recharts
- **CSV 解析**: PapaParse
- **存储**: 本地 JSON 文件

## 项目结构

```
├── CLAUDE.md              # Claude Code 项目指令
── CHANGELOG.md           # 版本更新日志
├── docs/                  # 产品文档（6 份）
├── src/
│   ├── app/               # 页面和 API 路由
│   │   ├── page.tsx               # 首页
│   │   ├── configure/page.tsx     # 报告配置页
│   │   ├── report/[id]/page.tsx   # 报告展示页
│   │   ├── reports/page.tsx       # 历史报告列表
│   │   └── api/                   # API 路由
│   ├── components/        # UI 组件
│   │   ├── layout/                # 布局组件
│   │   ├── report-config/         # 配置表单
│   │   ├── agent-progress/        # Agent 进度
│   │   └── report-view/           # 报告展示
│   ├── lib/               # 业务逻辑
│   │   ├── types/index.ts         # 全局类型定义
│   │   ├── agent/                 # Agent 流程
│   │   ├── search/                # 搜索接口
│   │   ├── llm/                   # LLM 接口
│   │   ├── storage/               # 存储接口
│   │   └── export/                # 导出工具
│   └── data/mock/         # Mock 数据
└── data/reports/          # 生成的报告存储
```

## 版本历史

| 版本 | 说明 |
|---|---|
| v1.0 | MVP 正式发布 |
| v0.8 | 导出 + 报告列表 + Agent API |
| v0.6 | 报告展示 9 章节 + 图表 |
| v0.5 | Agent 执行进度页 |
| v0.4 | 项目初始化 + 首页 + 配置页 |

详见 [CHANGELOG.md](CHANGELOG.md)

## 开发

```bash
npm run dev     # 启动开发服务器
npm run build   # 生产构建
npm run lint    # ESLint 检查
```

## 安全

- `.env.local` 不提交到 Git
- 所有 API 调用通过服务端 Route Handler

## 当前模式

MVP 使用 **Demo 模式**（模拟数据）。后续可接入真实 API。
