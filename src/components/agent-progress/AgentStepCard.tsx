import type { AgentStageName, StageStatus } from "@/lib/types";
import { AGENT_STAGE_LABELS } from "@/lib/types";

interface AgentStepCardProps {
  name: AgentStageName;
  status: StageStatus;
  index: number;
  startedAt?: string;
  completedAt?: string;
  inputCount?: number;
  outputCount?: number;
  summary?: string;
  warnings?: string[];
  errorCode?: string;
  skipReason?: string;
}

const STATUS_CONFIG: Record<StageStatus, { icon: string; color: string; bg: string; label: string }> = {
  pending: { icon: "○", color: "text-muted", bg: "bg-surface", label: "等待中" },
  running: { icon: "◉", color: "text-primary", bg: "bg-primary/5", label: "执行中" },
  completed: { icon: "●", color: "text-accent", bg: "bg-accent/5", label: "已完成" },
  completed_with_warnings: { icon: "▲", color: "text-warning", bg: "bg-warning/5", label: "已完成（有警告）" },
  failed: { icon: "✕", color: "text-error", bg: "bg-error/5", label: "失败" },
  skipped: { icon: "—", color: "text-muted", bg: "bg-surface", label: "已跳过" },
};

function getDuration(start?: string, end?: string): string {
  if (!start || !end) return "";
  const ms = new Date(end).getTime() - new Date(start).getTime();
  if (ms < 1000) return `${ms}ms`;
  return `${(ms / 1000).toFixed(1)}s`;
}

export function AgentStepCard({
  name,
  status,
  index,
  startedAt,
  completedAt,
  inputCount,
  outputCount,
  summary,
  warnings,
  errorCode,
  skipReason,
}: AgentStepCardProps) {
  const config = STATUS_CONFIG[status];
  const isRunning = status === "running";

  return (
    <div
      className={`relative border rounded-lg p-5 transition-all ${
        isRunning ? "border-primary shadow-sm" : "border-border"
      } ${config.bg}`}
    >
      {/* Connector line */}
      {index > 0 && (
        <div className="absolute -top-4 left-7 w-px h-4 bg-border" />
      )}

      {/* Step number badge */}
      <div className="flex items-start gap-4">
        <div
          className={`shrink-0 w-14 h-14 rounded-lg flex items-center justify-center text-lg font-mono font-bold ${
            isRunning
              ? "bg-primary text-white animate-pulse"
              : status === "completed" || status === "completed_with_warnings"
              ? "bg-accent text-white"
              : status === "failed"
              ? "bg-error text-white"
              : "bg-surface text-muted border border-border"
          }`}
        >
          {config.icon}
        </div>

        <div className="flex-1 min-w-0">
          {/* Header */}
          <div className="flex items-center justify-between gap-2">
            <div>
              <span className="text-xs text-muted font-mono">
                Step {index + 1}
              </span>
              <h3 className={`text-base font-semibold ${config.color}`}>
                {AGENT_STAGE_LABELS[name]}
              </h3>
            </div>
            <span
              className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                isRunning
                  ? "bg-primary/10 text-primary"
                  : status === "completed"
                  ? "bg-accent/10 text-accent"
                  : status === "failed"
                  ? "bg-error/10 text-error"
                  : "bg-surface text-muted border border-border"
              }`}
            >
              {config.label}
            </span>
          </div>

          {/* Duration */}
          {(startedAt || completedAt) && (
            <div className="mt-2 text-xs text-muted font-mono">
              {getDuration(startedAt, completedAt) && (
                <span>耗时 {getDuration(startedAt, completedAt)}</span>
              )}
              {inputCount !== undefined && outputCount !== undefined && (
                <span className="ml-3">
                  输入 {inputCount} → 输出 {outputCount}
                </span>
              )}
            </div>
          )}

          {/* Summary */}
          {summary && (status === "completed" || status === "completed_with_warnings") && (
            <p className="mt-2 text-sm text-foreground/80">{summary}</p>
          )}

          {/* Warnings */}
          {warnings && warnings.length > 0 && (
            <div className="mt-2 px-3 py-2 bg-warning/10 border border-warning/20 rounded text-xs text-warning">
              {warnings.map((w, i) => (
                <span key={i}>⚠ {w}</span>
              ))}
            </div>
          )}

          {/* Error */}
          {status === "failed" && (
            <div className="mt-2 px-3 py-2 bg-error/10 border border-error/20 rounded text-xs text-error">
              错误: {errorCode || "未知错误"}
            </div>
          )}

          {/* Skip reason */}
          {status === "skipped" && skipReason && (
            <p className="mt-2 text-xs text-muted italic">跳过原因: {skipReason}</p>
          )}
        </div>
      </div>
    </div>
  );
}
