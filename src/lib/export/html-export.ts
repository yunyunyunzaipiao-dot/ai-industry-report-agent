import type { ResearchReport } from "@/lib/types";

const SENSITIVE_PATTERNS = [
  /sk-[a-zA-Z0-9]{20,}/,
  /ghp_[a-zA-Z0-9]{36}/,
  /Bearer [^\s"]+/,
  /ANTHROPIC_API_KEY/i,
  /OPENAI_API_KEY/i,
];

function scanForSecrets(html: string): string[] {
  const found: string[] = [];
  for (const pattern of SENSITIVE_PATTERNS) {
    const match = html.match(pattern);
    if (match) found.push(match[0]);
  }
  return found;
}

export function exportToHTML(report: ResearchReport): { html: string; warnings: string[] } {
  const warnings: string[] = [];

  const html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${report.config.title || "AI 行业研究报告"}</title>
<style>
body { font-family: system-ui, sans-serif; max-width: 900px; margin: 0 auto; padding: 2rem; color: #1a1a2e; line-height: 1.6; }
h1 { font-size: 2rem; } h2 { font-size: 1.5rem; border-bottom: 2px solid #1e40af; padding-bottom: 0.5rem; }
h3 { font-size: 1.1rem; } .meta { color: #6b7280; font-size: 0.85rem; }
.card { border: 1px solid #e5e7eb; border-radius: 8px; padding: 1rem; margin: 1rem 0; }
.signal { border-left: 4px solid #1e40af; padding-left: 1rem; margin: 1rem 0; }
.facts { background: #f9fafb; padding: 0.75rem; border-radius: 6px; margin: 0.5rem 0; }
.analysis { background: #eff6ff; padding: 0.75rem; border-radius: 6px; margin: 0.5rem 0; }
.badge { display: inline-block; padding: 2px 8px; border-radius: 4px; font-size: 0.75rem; }
.source { color: #1e40af; text-decoration: none; font-size: 0.85rem; }
table { width: 100%; border-collapse: collapse; margin: 1rem 0; }
th, td { border: 1px solid #e5e7eb; padding: 0.5rem; text-align: left; font-size: 0.85rem; }
th { background: #f9fafb; }
</style>
</head>
<body>
<header>
  <span class="badge" style="background:#dcfce7;color:#059669;">Demo 模式</span>
  <h1>${report.config.title || ""}</h1>
  <p class="meta">${report.config.researchQuestion}</p>
  <p class="meta">时间: ${report.config.dateRange.start} — ${report.config.dateRange.end} | 生成: ${report.generatedAt}</p>
</header>

<section>
<h2>01 执行摘要</h2>
<p><strong>${report.executiveSummary.headline}</strong></p>
<ul>${report.executiveSummary.keyFindings.map((f) => `<li>${f}</li>`).join("")}</ul>
</section>

<section>
<h2>02 行业趋势</h2>
${report.industrySignals.map((s) => `
  <div class="signal">
    <h3>${s.title} <span class="meta">${s.eventDate || ""}</span></h3>
    <div class="facts"><strong>事实:</strong><ul>${s.confirmedFacts.map((f) => `<li>${f}</li>`).join("")}</ul></div>
    ${s.analysis ? `<div class="analysis"><strong>分析:</strong> ${s.analysis}</div>` : ""}
    ${s.sourceIds.length > 0 ? `<p class="meta">来源: ${report.sources.filter((src) => s.sourceIds.includes(src.id)).map((src) => `<a class="source" href="${src.url}" target="_blank">${src.title}</a>`).join(", ")}</p>` : ""}
  </div>
`).join("")}
</section>

<section>
<h2>03 竞品格局</h2>
<table><tr><th>产品</th><th>定位</th><th>平台</th><th>定价</th></tr>
${report.competitors.map((c) => `<tr><td><a class="source" href="${c.officialUrl || "#"}">${c.name}</a></td><td>${c.positioning || ""}</td><td>${c.supportedPlatforms.join(", ")}</td><td>${c.pricingModel || ""}</td></tr>`).join("")}
</table>
</section>

<section>
<h2>04 功能矩阵</h2>
<table><tr><th>能力</th>${report.competitors.map((c) => `<th>${c.name}</th>`).join("")}</tr>
${Array.from(new Set(report.competitors.flatMap((c) => c.capabilityAssessments.map((ca) => ca.capabilityId)))).map((capId) => `
  <tr><td>${capId}</td>${report.competitors.map((c) => { const a = c.capabilityAssessments.find((ca) => ca.capabilityId === capId); return `<td>${a?.status || "unknown"}</td>`; }).join("")}</tr>
`).join("")}
</table>
</section>

<section>
<h2>05 数据分析</h2>
<p>竞品更新次数: ${report.productUpdates.length} 次重大更新</p>
</section>

<section>
<h2>06 用户反馈</h2>
<p>有效反馈: ${report.datasets.reduce((sum, d) => sum + d.rowCountDeduplicated, 0)} 条</p>
${report.feedbackThemes.map((t) => `<div class="card"><strong>${t.name}</strong> (${t.feedbackCount} 条, ${(t.frequencyRate * 100).toFixed(1)}%)<p class="meta">${t.description}</p></div>`).join("")}
</section>

<section>
<h2>07 市场缺口</h2>
<table><tr><th>需求</th><th>频率</th><th>严重度</th><th>满足度</th></tr>
${report.gaps.map((g) => `<tr><td>${g.userNeed}</td><td>${g.feedbackCount} (${(g.frequencyRate * 100).toFixed(0)}%)</td><td>${g.averageSeverity?.toFixed(1) || "—"}</td><td>${g.marketSatisfactionRate !== undefined ? `${(g.marketSatisfactionRate * 100).toFixed(0)}%` : "—"}</td></tr>`).join("")}
</table>
</section>

<section>
<h2>08 产品机会</h2>
${report.opportunities.map((o) => `<div class="card"><h3>${o.title}</h3><p>${o.hypothesis}</p><p class="meta">置信度: ${o.confidence} | 评分: ${o.score.total}/100</p></div>`).join("")}
</section>

<section>
<h2>09 研究方法与局限性</h2>
<div class="card"><strong>方法:</strong><ul>${report.methodologySummary.map((m) => `<li>${m}</li>`).join("")}</ul></div>
<div class="card" style="border-color:#d97706;background:#fffbeb;"><strong>局限性:</strong><ul>${report.limitations.map((l) => `<li>${l}</li>`).join("")}</ul></div>
</section>

<footer class="meta" style="margin-top:3rem;padding-top:1rem;border-top:1px solid #e5e7eb;">
<p>本报告由 AI Industry & Product Intelligence Agent 生成 | Demo 模式 | ${report.generatedAt}</p>
</footer>
</body>
</html>`;

  const secrets = scanForSecrets(html);
  if (secrets.length > 0) {
    warnings.push(`发现 ${secrets.length} 个疑似敏感信息，已阻止导出`);
    return { html: "", warnings };
  }

  return { html, warnings };
}
