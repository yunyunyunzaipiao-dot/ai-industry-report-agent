import type { ConfidenceLevel } from "@/lib/types";

const CONFIG: Record<ConfidenceLevel, { label: string; color: string }> = {
  high: { label: "高置信度", color: "bg-accent/10 text-accent" },
  medium: { label: "中置信度", color: "bg-warning/10 text-warning" },
  low: { label: "低置信度", color: "bg-error/10 text-error" },
  insufficient: { label: "证据不足", color: "bg-surface text-muted border border-border" },
};

export function ConfidenceBadge({ level }: { level: ConfidenceLevel }) {
  const config = CONFIG[level];
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${config.color}`}>
      {config.label}
    </span>
  );
}
