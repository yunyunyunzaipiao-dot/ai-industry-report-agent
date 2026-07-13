# AI Industry & Product Intelligence Agent — 项目指令

## 项目概述

AI 行业与产品情报研究 Agent。帮助 AI 产品从业者和求职者，在有限时间内理解行业变化、竞品动态、用户反馈，并发现产品机会。

报告逻辑链：**行业变化 → 竞品动作 → 用户反馈 → 市场缺口 → 产品机会**

最终输出：一份带来源、图表、对比表和结论的完整 HTML 研究报告。

## 技术栈

- **框架**: Next.js 16+ (App Router)
- **语言**: TypeScript
- **样式**: Tailwind CSS v4
- **图表**: Recharts
- **CSV 解析**: PapaParse
- **存储**: 本地 JSON 文件（MVP）

## 核心规则（不可违反）

1. **不得编造**：不编造新闻、数据、公司声明或来源
2. **来源可追溯**：所有事实必须带有可追溯来源链接
3. **事实与分析分离**：观点和分析必须与事实明确分开展示
4. **官方来源优先**：优先使用公司官方公告、论文、开源仓库
5. **不重复计数**：同一事件的转载报道不能被视为多个独立来源
6. **信息不足时明确提示**：搜索不到足够信息时必须明确告知
7. **图表必须有数据口径**：每个图表标注样本数量、时间范围、数据来源
8. **不推断人口属性**：不得根据少量公开评论推断用户年龄、收入、职业
9. **竞品功能不凭印象**：无法确认的信息标记为 unknown
10. **不擅自添加功能**：不允许登录、社区、付费、社交功能

## 文件打开偏好

- `.md` 格式文件用当前编辑器打开
- 其他格式文件用 VS Code（`code` 命令）打开

## 开发规范

- 分阶段实施，每阶段完成后运行验证
- Agent 工作流为串行执行（单 Agent 依次执行 7 个阶段）
- Mock 数据和真实 API 通过统一接口抽象，可切换
- 视觉风格参考咨询公司研究报告，不使用霓虹渐变

## 项目结构关键路径

```
src/lib/types/index.ts      # 所有类型定义
src/lib/agent/               # 7 阶段 Agent 流程
src/lib/search/              # 搜索接口（mock / 真实 API）
src/lib/llm/                 # LLM 接口（mock / 真实 API）
src/lib/storage/             # 存储接口（JSON 文件）
src/components/report-view/  # 报告展示组件（9 个章节）
src/components/report-config/# 报告配置组件
src/data/mock/               # Mock 数据
data/reports/                # 生成的报告存储
docs/                        # 产品文档
```

## 用户定义

主要用户：

### Persona 1：AI 产品经理

目标：快速了解行业变化、竞品策略和用户需求。

痛点：
- 信息来源分散
- 缺少结构化比较
- 难以判断哪些趋势值得关注

### Persona 2：AI 创业团队

目标：寻找市场机会。

痛点：
- 不知道竞品差异
- 不知道用户真实需求

### Persona 3：AI 领域求职者

目标：准备面试和行业认知。

痛点：
- 不知道近期热点
- 难以形成自己的行业判断

## Research Framework

每次生成报告必须经过：

### 1. Industry Scan

收集：
- 官方产品更新
- 论文
- GitHub 项目
- 融资信息
- 行业新闻

### 2. Competitor Analysis

分析：
- 产品定位
- 用户群体
- 核心功能
- 商业模式
- 技术路线
- 最近更新

### 3. User Research

来源：
- GitHub Issues
- Reddit
- Product Hunt
- 用户上传访谈
- 问卷 CSV

输出：
- 高频问题
- 用户需求
- 情绪趋势
- 痛点优先级

### 4. Opportunity Analysis

结合：行业趋势 + 竞品差距 + 用户痛点 → 生成产品机会。

## Data Analysis Rules

所有数据分析必须包含：

1. 数据来源
2. 样本数量
3. 时间范围
4. 分析方法
5. 局限性说明

允许分析：
- 功能覆盖率
- 竞品能力矩阵
- 用户反馈主题频率
- 情绪变化趋势
- 需求优先级

禁止：
- 小样本推断整体用户
- 无依据预测市场份额
- 将评论数量等同于用户数量

## Agent Workflow

Agent 按照以下顺序执行：

### 1. Industry Scout
职责：发现行业变化。

### 2. Competitor Researcher
职责：分析竞品功能、定位和策略。

### 3. User Research Analyst
职责：分析用户反馈。

### 4. Data Analyst
职责：生成统计结果和图表。

### 5. Product Strategist
职责：发现市场机会。

### 6. Report Editor
职责：生成 HTML 报告。

### 7. Evidence Auditor
职责：检查来源、数据、推论合理性。

## Report Structure

HTML 报告必须包含：

| 章节 | 名称 |
|---|---|
| 01 | Executive Summary — 执行摘要 |
| 02 | Industry Trend — 行业趋势 |
| 03 | Competitor Landscape — 竞品分析 |
| 04 | Feature Comparison — 功能矩阵 |
| 05 | User Voice — 用户反馈 |
| 06 | Data Analysis — 数据分析 |
| 07 | Market Gap — 市场缺口 |
| 08 | Product Opportunity — 产品机会 |
| 09 | Methodology — 研究方法和数据来源 |

## Security & Privacy Rules（安全与隐私规范）

### 1. 敏感信息禁止提交

以下内容属于敏感信息，严禁直接写入前端代码、GitHub 仓库、公开文档、截图展示页面或 HTML 静态报告文件：

- API Key / Secret Key / Access Token
- 第三方服务认证信息
- 数据库连接字符串
- 用户隐私数据
- 内部配置文件
- 私有业务数据

### 2. API Key 管理规范

所有第三方 API 密钥必须存储在安全环境变量中。

**禁止：**
- ❌ 直接写入代码：`const API_KEY = "sk-xxxxxx"`
- ❌ 提交到 GitHub：`.env`、`.env.local`、`config.json`、`secret.json`
- ❌ 在前端直接调用需要身份认证的 API

**正确方式：**
```
Frontend → Backend API Route → Environment Variables → Third-party API
```

### 3. 环境变量规范

本地开发使用 `.env.local` 保存敏感配置：

```env
ANTHROPIC_API_KEY=your_secret_key
OPENAI_API_KEY=your_secret_key
SEARCH_API_KEY=your_secret_key
DATABASE_URL=your_private_database_url
```

`.env.local` 必须加入 `.gitignore`，禁止提交到版本控制。

公开模板使用 `.env.example`（只留变量名，不填真实值）。

### 4. Git 提交安全检查

每次提交代码前必须检查：
- 是否包含 `.env` 文件
- 是否包含 API Key
- 是否包含用户数据
- 是否包含内部测试数据
- 是否包含私有链接或 Token

如果发现敏感信息：立即停止提交，并提醒用户处理。

### 5. 前后端数据边界

**前端只能访问：**
- 已处理后的公开数据
- 报告结果
- 可展示的图表数据
- 脱敏后的分析结果

**前端禁止访问：**
- API Key / 数据库密码
- 原始用户数据
- 内部 Agent 配置
- 系统 Prompt

### 6. Agent 安全规范

Agent 执行任务时：
- 不读取无关的敏感文件
- 不输出环境变量内容
- 不将 Secret 信息写入日志
- 不将用户私有数据加入训练或公开展示
- 生成报告时隐藏内部认证信息

### 7. Demo 与作品集展示规范

**允许：** Mock 数据、脱敏后的分析结果、示例报告、公共来源链接
**禁止：** 真实 API Key、个人账号 Token、用户真实数据、未公开商业数据

展示真实数据流程时使用 `Demo Mode` 或 `Mock Data Mode` 替代。

### 8. 安全优先原则

如果功能实现需要暴露敏感信息，优先选择：
1. 后端代理调用
2. 环境变量管理
3. 权限隔离
4. Mock 数据替代

## Docs 阅读顺序

不得为了快速实现功能降低安全标准。
Claude Code 每次开始新任务时，应按以下顺序阅读：

1. `../CLAUDE.md`
2. `product-background.md`
3. `prd.md`
4. `product-boundary.md`
5. `research-methodology.md`
6. `data-schema.md`
7. `report-template.md`

