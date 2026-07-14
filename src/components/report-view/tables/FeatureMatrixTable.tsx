"use client";

import type { Competitor, CapabilityAssessment } from "@/lib/types";

const STATUS_DISPLAY: Record<string, { icon: string; label: string; color: string }> = {
  supported: { icon: "✓", label: "支持", color: "text-accent bg-accent/10" },
  partial: { icon: "◐", label: "部分", color: "text-warning bg-warning/10" },
  unsupported: { icon: "✕", label: "不支持", color: "text-muted bg-surface" },
  unknown: { icon: "?", label: "未知", color: "text-muted bg-surface border border-dashed border-border" },
  not_applicable: { icon: "—", label: "不适用", color: "text-muted bg-surface" },
};

export function FeatureMatrixTable({ competitors }: { competitors: Competitor[] }) {
  // Collect all capability IDs across competitors
  const allCapabilities = new Set<string>();
  competitors.forEach((c) =>
    c.capabilityAssessments.forEach((ca) => allCapabilities.add(ca.capabilityId))
  );

  const capabilityIds = Array.from(allCapabilities);

  const getAssessment = (competitor: Competitor, capId: string): CapabilityAssessment | undefined => {
    return competitor.capabilityAssessments.find((ca) => ca.capabilityId === capId);
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border">
            <th className="text-left py-3 px-4 font-medium text-muted sticky left-0 bg-white z-10 min-w-[140px]">
              能力
            </th>
            {competitors.map((c) => (
              <th key={c.id} className="text-center py-3 px-3 font-medium text-foreground min-w-[100px]">
                {c.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {capabilityIds.map((capId) => (
            <tr key={capId} className="border-b border-border/50 hover:bg-surface/50">
              <td className="py-3 px-4 text-foreground sticky left-0 bg-white z-10">
                <span className="text-xs font-mono text-muted">{capId}</span>
              </td>
              {competitors.map((c) => {
                const assessment = getAssessment(c, capId);
                const display = STATUS_DISPLAY[assessment?.status || "unknown"];
                return (
                  <td key={c.id} className="py-3 px-3 text-center">
                    <span
                      className={`inline-flex items-center justify-center w-8 h-8 rounded-lg text-xs font-medium ${display.color}`}
                      title={assessment?.summary || display.label}
                    >
                      {display.icon}
                    </span>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>

      {/* Legend */}
      <div className="mt-4 flex flex-wrap gap-4 text-xs text-muted">
        {Object.entries(STATUS_DISPLAY).map(([key, val]) => (
          <span key={key} className="flex items-center gap-1.5">
            <span className={`inline-flex items-center justify-center w-5 h-5 rounded text-xs ${val.color}`}>
              {val.icon}
            </span>
            {val.label}
          </span>
        ))}
      </div>
    </div>
  );
}
