import Link from "next/link";

export default function Home() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface border border-border text-sm text-muted mb-6">
            <span className="w-2 h-2 rounded-full bg-accent"></span>
            Demo 模式 — 当前使用模拟数据
          </div>

          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground leading-tight">
            AI 行业与产品
            <br />
            <span className="text-primary">情报研究 Agent</span>
          </h1>

          <p className="mt-6 text-lg text-muted leading-relaxed max-w-2xl">
            不是新闻摘要工具。它通过搜集、验证、分析和编辑四个阶段，将分散的行业动态、竞品变化和用户反馈，转化为可追溯、可比较的行业研究报告。
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Link
              href="/configure"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-base font-medium text-white bg-primary rounded-lg hover:bg-primary-light transition-colors"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 4.5v15m7.5-7.5h-15"
                />
              </svg>
              创建研究报告
            </Link>
            <Link
              href="/report/demo"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-base font-medium text-foreground bg-surface border border-border rounded-lg hover:bg-surface-hover transition-colors"
            >
              查看示例报告
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Logic Chain */}
      <section className="bg-surface border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="text-2xl font-semibold text-foreground mb-2">
            报告逻辑链
          </h2>
          <p className="text-muted mb-10">
            从行业变化到产品机会，五步完成结构化研究
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
            {[
              { step: "01", title: "行业变化", desc: "搜集并验证行业动态" },
              { step: "02", title: "竞品动作", desc: "分析竞品功能与策略" },
              { step: "03", title: "用户反馈", desc: "聚类主题与需求" },
              { step: "04", title: "市场缺口", desc: "对照需求与竞品能力" },
              { step: "05", title: "产品机会", desc: "识别可验证的机会" },
            ].map((item, i) => (
              <div key={i} className="relative">
                <div className="bg-white border border-border rounded-lg p-5 h-full">
                  <span className="text-xs font-mono text-primary font-semibold">
                    {item.step}
                  </span>
                  <h3 className="mt-2 text-base font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted">{item.desc}</p>
                </div>
                {i < 4 && (
                  <div className="hidden sm:block absolute top-1/2 -right-3 transform -translate-y-1/2 text-muted">
                    →
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Data Modes */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-2xl font-semibold text-foreground mb-2">
          三种数据模式
        </h2>
        <p className="text-muted mb-10">
          从 Demo 到真实数据，灵活选择研究深度
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Demo */}
          <div className="border border-border rounded-lg p-6">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-green-50 text-accent text-xs font-medium mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
              可用
            </div>
            <h3 className="text-lg font-semibold text-foreground">Demo 模式</h3>
            <p className="mt-2 text-sm text-muted leading-relaxed">
              使用高质量模拟数据展示完整流程。适合快速体验产品能力和作品集展示。
            </p>
            <div className="mt-4 text-xs text-muted">
              数据标注：所有结果明确标记为 Demo 数据
            </div>
          </div>

          {/* Import */}
          <div className="border border-border rounded-lg p-6">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-yellow-50 text-warning text-xs font-medium mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-warning"></span>
              开发中
            </div>
            <h3 className="text-lg font-semibold text-foreground">Import 模式</h3>
            <p className="mt-2 text-sm text-muted leading-relaxed">
              上传 CSV/JSON 格式的用户反馈或研究材料。系统完成清洗、聚类和趋势分析。
            </p>
            <div className="mt-4 text-xs text-muted">
              支持字段映射、数据预览和去重
            </div>
          </div>

          {/* Live */}
          <div className="border border-border rounded-lg p-6">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-gray-100 text-muted text-xs font-medium mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-gray-400"></span>
              后续版本
            </div>
            <h3 className="text-lg font-semibold text-foreground">Live 模式</h3>
            <p className="mt-2 text-sm text-muted leading-relaxed">
              实时调用搜索 API 和 LLM，自动搜集和分析最新行业信息。
            </p>
            <div className="mt-4 text-xs text-muted">
              需要配置 API Key（服务端环境变量）
            </div>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="bg-surface border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="text-2xl font-semibold text-foreground mb-10">
            核心原则
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: "🔍",
                title: "来源可追溯",
                desc: "每个事实都有来源链接，不做不可验证的结论",
              },
              {
                icon: "📊",
                title: "事实与分析分离",
                desc: "已确认事实和 Agent 判断使用不同视觉区块展示",
              },
              {
                icon: "⚖️",
                title: "未知优于猜测",
                desc: "无法确认的信息标记为 unknown，不做填充",
              },
              {
                icon: "📐",
                title: "统一口径",
                desc: "图表标注样本量、时间范围和数据来源",
              },
            ].map((item, i) => (
              <div key={i} className="flex gap-4">
                <span className="text-2xl shrink-0">{item.icon}</span>
                <div>
                  <h3 className="text-base font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Privacy Notice */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-surface border border-border rounded-lg p-6">
          <div className="flex items-start gap-3">
            <svg
              className="w-5 h-5 text-muted mt-0.5 shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z"
              />
            </svg>
            <div>
              <h3 className="text-sm font-semibold text-foreground">
                数据与隐私
              </h3>
              <p className="mt-1 text-sm text-muted">
                所有 API 密钥存储在服务端环境变量中，前端不接触任何敏感信息。导出的报告不包含密钥、系统提示词或用户隐私数据。Demo
                模式完全不依赖外部 API。
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
