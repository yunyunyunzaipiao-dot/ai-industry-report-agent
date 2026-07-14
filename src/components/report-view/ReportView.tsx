"use client";

import type { ResearchReport } from "@/lib/types";
import { BarChartView } from "./charts/BarChartView";
import { PieChartView } from "./charts/PieChartView";
import { ScatterPlotView } from "./charts/ScatterPlotView";
import { QuadrantScatterView } from "./charts/QuadrantScatterView";
import { ConfidenceBadge } from "./common/ConfidenceBadge";
import { SourceList } from "./common/SourceLink";
import { FactAnalysisSplit } from "./common/FactAnalysisSplit";
import { CompetitorTable } from "./tables/CompetitorTable";
import { FeatureMatrixTable } from "./tables/FeatureMatrixTable";
import { GapTable } from "./tables/GapTable";

interface ReportViewProps {
  report: ResearchReport;
}

const SECTIONS = [
  { id: "executive-summary", number: "01", title: "执行摘要" },
  { id: "industry-trends", number: "02", title: "行业趋势" },
  { id: "competitive-landscape", number: "03", title: "竞品格局" },
  { id: "feature-comparison", number: "04", title: "功能矩阵" },
  { id: "data-analysis", number: "05", title: "数据分析" },
  { id: "user-voice", number: "06", title: "用户反馈" },
  { id: "market-gaps", number: "07", title: "市场缺口" },
  { id: "opportunities", number: "08", title: "产品机会" },
  { id: "methodology", number: "09", title: "研究方法与局限性" },
];

export function ReportView({ report }: ReportViewProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* TOC Sidebar */}
      <nav className="fixed top-20 left-2 w-44 xl:left-4 xl:w-48 z-30">
        <div className="sticky top-24 space-y-1">
          {SECTIONS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="block text-xs text-muted hover:text-primary transition-colors py-1.5"
            >
              <span className="font-mono text-primary/60 mr-1.5">{s.number}</span>
              {s.title}
            </a>
          ))}
        </div>
      </nav>

      {/* Main content */}
      <div className="ml-48 xl:ml-56">
        {/* Report Header */}
        <ReportHeader report={report} />

        {/* 01 Executive Summary */}
        <section id="executive-summary" className="mt-12">
          <ChapterTitle number="01" title="执行摘要" />
          <div className="bg-surface border border-border rounded-lg p-6">
            <h2 className="text-xl font-semibold text-foreground mb-4">
              {report.executiveSummary.headline}
            </h2>
            <div>
              <h4 className="text-xs font-semibold text-muted uppercase tracking-wider mb-2">关键发现</h4>
              <ul className="space-y-2">
                {report.executiveSummary.keyFindings.map((f, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm">
                    <span className="shrink-0 w-5 h-5 rounded bg-primary/10 text-primary text-xs flex items-center justify-center font-mono">
                      {i + 1}
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            {report.executiveSummary.majorRisks.length > 0 && (
              <div className="mt-4 pt-4 border-t border-border">
                <h4 className="text-xs font-semibold text-warning uppercase tracking-wider mb-2">主要风险</h4>
                <ul className="space-y-1">
                  {report.executiveSummary.majorRisks.map((r, i) => (
                    <li key={i} className="text-sm text-muted flex items-start gap-2">
                      <span className="text-warning">⚠</span> {r}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>

        {/* 02 Industry Trends */}
        <section id="industry-trends" className="mt-12">
          <ChapterTitle number="02" title="行业趋势" />
          {report.industrySignals.length > 0 ? (
            <div className="space-y-4">
              {report.industrySignals.map((signal) => (
                <div key={signal.id} className="border border-border rounded-lg p-5">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <h3 className="text-base font-semibold text-foreground">{signal.title}</h3>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-xs font-mono text-muted">{signal.eventDate}</span>
                      <ConfidenceBadge level={signal.confidence} />
                    </div>
                  </div>
                  <FactAnalysisSplit facts={signal.confirmedFacts} analysis={signal.analysis} />
                  <div className="mt-3 flex items-center justify-between">
                    <SourceList sources={report.sources.filter((s) => signal.sourceIds.includes(s.id))} />
                    <span className="text-xs font-mono text-primary">
                      评分 {signal.importanceScore.total}/100
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-muted text-sm py-8 text-center">当前范围内未检索到足够的行业信号。</div>
          )}
        </section>

        {/* 03 Competitive Landscape */}
        <section id="competitive-landscape" className="mt-12">
          <ChapterTitle number="03" title="竞品格局" />
          {report.competitors.length > 0 ? (
            <CompetitorTable competitors={report.competitors} />
          ) : (
            <div className="text-muted text-sm py-8 text-center">本次未配置竞品。</div>
          )}
        </section>

        {/* 04 Feature Comparison */}
        <section id="feature-comparison" className="mt-12">
          <ChapterTitle number="04" title="功能矩阵" />
          {report.competitors.length > 0 ? (
            <FeatureMatrixTable competitors={report.competitors} />
          ) : (
            <div className="text-muted text-sm py-8 text-center">无竞品数据。</div>
          )}
        </section>

        {/* 05 Data Analysis */}
        <section id="data-analysis" className="mt-12">
          <ChapterTitle number="05" title="数据分析" />
          <div className="space-y-6">
            {report.charts
              .filter((c) => c.id === "chart_competitor_updates")
              .map((chart) => (
                <BarChartView key={chart.id} chart={chart} />
              ))}
            {report.charts
              .filter((c) => c.id === "chart_positioning")
              .map((chart) => (
                <div key={chart.id}>
                  <ScatterPlotView chart={chart} />
                  <div className="mt-3 bg-surface border border-border rounded-lg p-4 text-sm text-muted">
                    <h4 className="text-xs font-semibold text-foreground uppercase tracking-wider mb-2">如何阅读此图</h4>
                    <p>每个点代表一个竞品。点的位置由两个评分维度决定：</p>
                    <ul className="mt-2 space-y-1 text-xs">
                      <li>• 横轴 <strong className="text-foreground">自动化程度</strong>（Agent 自主执行任务的能力，越高越能独立完成多步工作）</li>
                      <li>• 纵轴 <strong className="text-foreground">使用门槛</strong>（用户上手难度，越低越容易使用）</li>
                    </ul>
                    <p className="mt-2">例如左下角的竞品 = 自动化程度低但使用门槛也低（适合初学者）。右上角 = 高度自动化但需要较高技术能力。</p>
                  </div>
                </div>
              ))}
          </div>
        </section>

        {/* 06 User Voice */}
        <section id="user-voice" className="mt-12">
          <ChapterTitle number="06" title="用户反馈" />
          {report.feedbackThemes.length > 0 ? (
            <div className="space-y-6">
              {report.charts
                .filter((c) => c.id === "chart_theme_freq")
                .map((chart) => (
                  <BarChartView key={chart.id} chart={chart} />
                ))}
              {report.charts
                .filter((c) => c.id === "chart_sentiment")
                .map((chart) => (
                  <PieChartView key={chart.id} chart={chart} />
                ))}
              <div className="space-y-3">
                {report.feedbackThemes.map((theme) => (
                  <div key={theme.id} className="border border-border rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-semibold text-foreground">{theme.name}</h4>
                      <span className="text-xs font-mono text-muted">
                        {theme.feedbackCount} 条 ({(theme.frequencyRate * 100).toFixed(1)}%)
                      </span>
                    </div>
                    <p className="text-xs text-muted mt-1">{theme.description}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-muted text-sm py-8 text-center">本次没有可用的用户反馈数据。</div>
          )}
        </section>

        {/* 07 Market Gaps */}
        <section id="market-gaps" className="mt-12">
          <ChapterTitle number="07" title="市场缺口" />
          {report.gaps.length > 0 ? (
            <div className="space-y-6">
              {report.charts
                .filter((c) => c.id === "chart_need_priority")
                .map((chart) => (
                  <div key={chart.id}>
                    <QuadrantScatterView chart={chart} />
                  </div>
                ))}
              <div className="bg-surface border border-border rounded-lg p-4 text-sm text-muted">
                <h4 className="text-xs font-semibold text-foreground uppercase tracking-wider mb-2">如何阅读此图</h4>
                <p>每个点代表一个用户需求，图表分为四个象限：</p>
                <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
                  <div className="flex items-start gap-2">
                    <span className="shrink-0 w-3 h-3 rounded-full bg-error/30 border border-error/40 mt-0.5" />
                    <span><strong className="text-foreground">第一象限（右上）高频 + 高严重</strong>：优先解决。大量用户反映且后果严重的问题。</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="shrink-0 w-3 h-3 rounded-full bg-warning/30 border border-warning/40 mt-0.5" />
                    <span><strong className="text-foreground">第二象限（左上）低频 + 高严重</strong>：重点监控。提到的人少但一旦发生后果严重。</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="shrink-0 w-3 h-3 rounded-full bg-surface border border-border mt-0.5" />
                    <span><strong className="text-foreground">第三象限（左下）低频 + 低严重</strong>：暂不处理。优先级最低。</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="shrink-0 w-3 h-3 rounded-full bg-primary/30 border border-primary/40 mt-0.5" />
                    <span><strong className="text-foreground">第四象限（右下）高频 + 低严重</strong>：体验优化。很多人提到但不影响核心使用。</span>
                  </div>
                </div>
              </div>
              <GapTable gaps={report.gaps} competitors={report.competitors} />
            </div>
          ) : (
            <div className="text-muted text-sm py-8 text-center">数据不足以识别市场缺口。</div>
          )}
        </section>

        {/* 08 Product Opportunities */}
        <section id="opportunities" className="mt-12">
          <ChapterTitle number="08" title="产品机会" />
          {report.opportunities.length > 0 ? (
            <div className="space-y-4">
              {report.opportunities.map((opp) => (
                <div key={opp.id} className="border border-border rounded-lg p-6">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <h3 className="text-base font-semibold text-foreground">{opp.title}</h3>
                    <div className="flex items-center gap-2 shrink-0">
                      <ConfidenceBadge level={opp.confidence} />
                      <span className="text-xs font-mono text-primary">{opp.score.total}/100</span>
                    </div>
                  </div>
                  <p className="text-sm text-foreground/80 mb-3">{opp.hypothesis}</p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                    <div className="bg-accent/5 border border-accent/20 rounded p-3">
                      <span className="font-semibold text-accent">用户证据</span>
                      <p className="mt-1 text-foreground/70">{opp.userProblem}</p>
                    </div>
                    <div className="bg-primary/5 border border-primary/20 rounded p-3">
                      <span className="font-semibold text-primary">产品设想</span>
                      <p className="mt-1 text-foreground/70">{opp.proposedConcept}</p>
                    </div>
                    <div className="bg-error/5 border border-error/20 rounded p-3">
                      <span className="font-semibold text-error">风险</span>
                      <ul className="mt-1 space-y-0.5">
                        {opp.risks.map((r, i) => (
                          <li key={i} className="text-foreground/70">• {r}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-muted text-sm py-8 text-center">当前证据不足以形成产品机会。</div>
          )}
        </section>

        {/* 09 Methodology */}
        <section id="methodology" className="mt-12">
          <ChapterTitle number="09" title="研究方法与局限性" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border border-border rounded-lg p-5">
              <h4 className="text-sm font-semibold text-foreground mb-3">研究方法</h4>
              <ul className="space-y-1.5">
                {report.methodologySummary.map((m, i) => (
                  <li key={i} className="text-sm text-muted flex items-start gap-2">
                    <span className="shrink-0 text-xs">—</span> {m}
                  </li>
                ))}
              </ul>
            </div>
            <div className="border border-warning/20 bg-warning/5 rounded-lg p-5">
              <h4 className="text-sm font-semibold text-warning mb-3">局限性</h4>
              <ul className="space-y-1.5">
                {report.limitations.map((l, i) => (
                  <li key={i} className="text-sm text-foreground/80 flex items-start gap-2">
                    <span className="shrink-0 text-warning text-xs">⚠</span> {l}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-6 border border-border rounded-lg p-5">
            <h4 className="text-sm font-semibold text-foreground mb-3">证据审计</h4>
            <div className="flex items-center gap-4 text-sm">
              <span className={report.audit.passed ? "text-accent" : "text-error"}>
                {report.audit.passed ? "✓ 审计通过" : "✕ 审计未通过"}
              </span>
              {report.audit.sourceCoverageRate !== undefined && (
                <span className="text-muted">来源覆盖率: {(report.audit.sourceCoverageRate * 100).toFixed(0)}%</span>
              )}
              <span className="text-muted">未解决 unknown: {report.audit.unresolvedUnknownCount}</span>
            </div>
            {report.audit.issues.length > 0 && (
              <div className="mt-3 space-y-1">
                {report.audit.issues.map((issue) => (
                  <div key={issue.id} className="text-xs text-muted">
                    {issue.severity === "info" ? "ℹ" : issue.severity === "warning" ? "" : "✕"} {issue.message}
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

function ReportHeader({ report }: { report: ResearchReport }) {
  return (
    <div className="border-b border-border pb-8">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-xs px-2 py-0.5 rounded bg-accent/10 text-accent font-medium">Demo 模式</span>
        <span className="text-xs text-muted font-mono">{report.config.dataMode.toUpperCase()}</span>
      </div>
      <h1 className="text-3xl font-bold text-foreground">{report.config.title}</h1>
      <p className="mt-2 text-muted text-sm max-w-2xl">{report.config.researchQuestion}</p>
      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs text-muted">
        <span>时间: {report.config.dateRange.start} — {report.config.dateRange.end}</span>
        <span>来源: {report.sources.length} 个</span>
        <span>信号: {report.industrySignals.length} 条</span>
        <span>竞品: {report.competitors.length} 个</span>
        <span>机会: {report.opportunities.length} 个</span>
        <span>生成: {report.generatedAt}</span>
      </div>
    </div>
  );
}

function ChapterTitle({ number, title }: { number: string; title: string }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <span className="text-xs font-mono text-primary font-semibold bg-primary/10 px-2 py-1 rounded">{number}</span>
      <h2 className="text-xl font-bold text-foreground">{title}</h2>
    </div>
  );
}
