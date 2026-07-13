"use client";

import { AgentStepCard } from "./AgentStepCard";
import type { AgentStageName, StageStatus } from "@/lib/types";
import { AGENT_STAGE_ORDER } from "@/lib/types";

interface StageData {
  name: AgentStageName;
  status: StageStatus;
  startedAt?: string;
  completedAt?: string;
  inputCount?: number;
  outputCount?: number;
  summary?: string;
  warnings?: string[];
  errorCode?: string;
  skipReason?: string;
}

interface AgentProgressPanelProps {
  stages: StageData[];
  isComplete: boolean;
  onViewReport?: () => void;
  onCancel?: () => void;
}

export function AgentProgressPanel({
  stages,
  isComplete,
  onViewReport,
  onCancel,
}: AgentProgressPanelProps) {
  const completedCount = stages.filter(
    (s) => s.status === "completed" || s.status === "completed_with_warnings"
  ).length;
  const totalCount = stages.length;

  return (
    <div className="max-w-2xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-foreground">报告生成中</h2>
        <p className="mt-1 text-muted">
          Agent 正在执行 7 个阶段，请稍候...
        </p>
      </div>

      {/* Progress bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between text-sm mb-2">
          <span className="text-muted">进度</span>
          <span className="font-mono text-foreground">
            {completedCount}/{totalCount}
          </span>
        </div>
        <div className="h-2 bg-surface rounded-full overflow-hidden">
          <div
            className="h-full bg-primary rounded-full transition-all duration-500"
            style={{ width: `${(completedCount / totalCount) * 100}%` }}
          />
        </div>
      </div>

      {/* Steps */}
      <div className="space-y-6">
        {stages.map((stage, i) => (
          <AgentStepCard key={stage.name} index={i} {...stage} />
        ))}
      </div>

      {/* Actions */}
      <div className="mt-8 flex items-center gap-4">
        {isComplete ? (
          <button
            onClick={onViewReport}
            className="px-6 py-3 text-base font-medium text-white bg-primary rounded-lg hover:bg-primary-light transition-colors"
          >
            查看完整报告 →
          </button>
        ) : (
          <button
            onClick={onCancel}
            className="px-6 py-3 text-sm text-muted border border-border rounded-lg hover:bg-surface transition-colors"
          >
            取消生成
          </button>
        )}
      </div>
    </div>
  );
}
