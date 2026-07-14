"use client";

import type { GapAnalysisItem, Competitor } from "@/lib/types";
import { ConfidenceBadge } from "../common/ConfidenceBadge";

const COVERAGE_DISPLAY: Record<string, { icon: string; label: string; color: string }> = {
  supported: { icon: "✓", label: "已满足", color: "text-accent bg-accent/10" },
  partial: { icon: "◐", label: "部分", color: "text-warning bg-warning/10" },
  unsupported: { icon: "✕", label: "未满足", color: "text-error bg-error/10" },
  unknown: { icon: "?", label: "未知", color: "text-muted bg-surface" },
  not_applicable: { icon: "—", label: "不适用", color: "text-muted bg-surface" },
};

export function GapTable({
  gaps,
  competitors,
}: {
  gaps: GapAnalysisItem[];
  competitors: Competitor[];
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border">
            <th className="text-left py-3 px-4 font-medium text-muted min-w-[160px]">用户需求</th>
            <th className="text-center py-3 px-3 font-medium text-muted">频率</th>
            <th className="text-center py-3 px-3 font-medium text-muted">严重度</th>
            {competitors.map((c) => (
              <th key={c.id} className="text-center py-3 px-3 font-medium text-foreground min-w-[80px]">
                {c.name}
              </th>
            ))}
            <th className="text-center py-3 px-3 font-medium text-muted">满足度</th>
            <th className="text-center py-3 px-3 font-medium text-muted">置信度</th>
          </tr>
        </thead>
        <tbody>
          {gaps.map((gap) => (
            <tr key={gap.id} className="border-b border-border/50 hover:bg-surface/50">
              <td className="py-3 px-4 text-foreground font-medium">{gap.userNeed}</td>
              <td className="py-3 px-3 text-center text-muted font-mono">
                {gap.feedbackCount} ({(gap.frequencyRate * 100).toFixed(0)}%)
              </td>
              <td className="py-3 px-3 text-center">
                <span className={`font-mono ${
                  (gap.averageSeverity || 0) >= 4 ? "text-error" : (gap.averageSeverity || 0) >= 3 ? "text-warning" : "text-muted"
                }`}>
                  {gap.averageSeverity?.toFixed(1) || "—"}
                </span>
              </td>
              {competitors.map((c) => {
                const coverage = gap.competitorCoverage.find(
                  (cc) => cc.competitorId === c.id
                );
                const display = COVERAGE_DISPLAY[coverage?.status || "unknown"];
                return (
                  <td key={c.id} className="py-3 px-3 text-center">
                    <span
                      className={`inline-flex items-center justify-center w-7 h-7 rounded text-xs font-medium ${display.color}`}
                      title={display.label}
                    >
                      {display.icon}
                    </span>
                  </td>
                );
              })}
              <td className="py-3 px-3 text-center">
                <span className={`font-mono text-xs ${
                  (gap.marketSatisfactionRate || 0) >= 0.7
                    ? "text-accent"
                    : (gap.marketSatisfactionRate || 0) >= 0.4
                    ? "text-warning"
                    : "text-error"
                }`}>
                  {gap.marketSatisfactionRate !== undefined
                    ? `${(gap.marketSatisfactionRate * 100).toFixed(0)}%`
                    : "—"}
                </span>
              </td>
              <td className="py-3 px-3 text-center">
                <ConfidenceBadge level={gap.confidence} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
