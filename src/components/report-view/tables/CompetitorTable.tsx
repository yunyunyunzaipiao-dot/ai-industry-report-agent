"use client";

import type { Competitor } from "@/lib/types";

export function CompetitorTable({ competitors }: { competitors: Competitor[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border">
            <th className="text-left py-3 px-4 font-medium text-muted min-w-[120px]">产品</th>
            <th className="text-left py-3 px-4 font-medium text-muted min-w-[160px]">定位</th>
            <th className="text-left py-3 px-4 font-medium text-muted min-w-[140px]">目标用户</th>
            <th className="text-left py-3 px-4 font-medium text-muted min-w-[100px]">平台</th>
            <th className="text-left py-3 px-4 font-medium text-muted min-w-[140px]">定价</th>
          </tr>
        </thead>
        <tbody>
          {competitors.map((c) => (
            <tr key={c.id} className="border-b border-border/50 hover:bg-surface/50">
              <td className="py-3 px-4">
                <a
                  href={c.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-primary hover:underline"
                >
                  {c.name}
                </a>
              </td>
              <td className="py-3 px-4 text-foreground">{c.positioning || "—"}</td>
              <td className="py-3 px-4">
                <div className="flex flex-wrap gap-1">
                  {c.targetUsers.map((u) => (
                    <span key={u} className="px-1.5 py-0.5 bg-surface border border-border rounded text-xs text-muted">
                      {u}
                    </span>
                  ))}
                </div>
              </td>
              <td className="py-3 px-4 text-muted text-xs">
                {c.supportedPlatforms.join(", ")}
              </td>
              <td className="py-3 px-4 text-muted text-xs">
                {c.pricingModel || "—"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
