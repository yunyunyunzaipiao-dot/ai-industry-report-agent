"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { AgentProgressPanel } from "@/components/agent-progress/AgentProgressPanel";
import { ReportView } from "@/components/report-view/ReportView";
import type { AgentStageName, StageStatus, ResearchReport } from "@/lib/types";
import { AGENT_STAGE_ORDER, AGENT_STAGE_LABELS } from "@/lib/types";
import sampleReport from "@/data/mock/sample-report.json";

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

// Demo simulation: each stage's timing and output
const DEMO_STAGES: Omit<StageData, "status" | "startedAt" | "completedAt">[] = [
  {
    name: "industry_scout",
    inputCount: 6,
    outputCount: 18,
    summary: "搜集到 18 条行业信号，覆盖全部 6 个领域",
    warnings: [],
  },
  {
    name: "competitor_researcher",
    inputCount: 4,
    outputCount: 4,
    summary: "分析了 4 个竞品，各 10 项能力评估",
    warnings: ["部分竞品可比性受限"],
  },
  {
    name: "user_research_analyst",
    inputCount: 65,
    outputCount: 63,
    summary: "处理 65 条反馈，63 条有效，2 条重复已移除",
    warnings: ["样本仅来自公开社区，存在平台偏差"],
  },
  {
    name: "data_analyst",
    inputCount: 63,
    outputCount: 5,
    summary: "生成 5 个图表和统计结果",
    warnings: [],
  },
  {
    name: "product_strategist",
    inputCount: 63,
    outputCount: 2,
    summary: "识别 3 个市场缺口和 2 个产品机会",
    warnings: [],
  },
  {
    name: "report_editor",
    inputCount: 9,
    outputCount: 9,
    summary: "生成 9 章节完整 HTML 报告",
    warnings: [],
  },
  {
    name: "evidence_auditor",
    inputCount: 9,
    outputCount: 9,
    summary: "审计通过，来源覆盖率 92%",
    warnings: ["本报告使用 Demo 模拟数据"],
  },
];

// Simulated duration per stage in ms
const STAGE_DURATIONS = [2500, 2000, 2200, 1800, 2000, 2500, 1500];

export default function ReportProgressPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const router = useRouter();
  const [stages, setStages] = useState<StageData[]>(() =>
    AGENT_STAGE_ORDER.map((name) => ({
      name,
      status: "pending" as StageStatus,
    }))
  );
  const [isComplete, setIsComplete] = useState(false);
  const [showReport, setShowReport] = useState(false);
  const [currentStage, setCurrentStage] = useState(0);

  const simulateProgress = useCallback(async () => {
    for (let i = 0; i < DEMO_STAGES.length; i++) {
      const stage = DEMO_STAGES[i];
      const duration = STAGE_DURATIONS[i];

      // Mark as running
      setStages((prev) =>
        prev.map((s, idx) =>
          idx === i
            ? { ...s, status: "running", startedAt: new Date().toISOString() }
            : s
        )
      );
      setCurrentStage(i);

      // Wait for simulated duration
      await new Promise((resolve) => setTimeout(resolve, duration));

      // Mark as completed
      setStages((prev) =>
        prev.map((s, idx) =>
          idx === i
            ? {
                ...s,
                status: stage.warnings && stage.warnings.length > 0
                  ? "completed_with_warnings"
                  : "completed",
                completedAt: new Date().toISOString(),
                inputCount: stage.inputCount,
                outputCount: stage.outputCount,
                summary: stage.summary,
                warnings: stage.warnings,
              }
            : s
        )
      );
    }

    setIsComplete(true);
  }, []);

  useEffect(() => {
    simulateProgress();
  }, [simulateProgress]);

  const handleViewReport = () => {
    setIsComplete(false);
    setShowReport(true);
  };

  const handleCancel = () => {
    router.push("/configure");
  };

  if (showReport) {
    return <ReportView report={sampleReport as ResearchReport} />;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Title */}
      <div className="mb-8">
        <button
          onClick={() => router.push("/configure")}
          className="text-sm text-muted hover:text-foreground transition-colors mb-4 inline-flex items-center gap-1"
        >
          ← 返回配置
        </button>
        <h1 className="text-3xl font-bold text-foreground">生成研究报告</h1>
        <p className="mt-2 text-muted">
          Demo 模式 — 使用模拟数据，仅展示流程
        </p>
      </div>

      {/* Progress Panel */}
      <AgentProgressPanel
        stages={stages}
        isComplete={isComplete}
        onViewReport={handleViewReport}
        onCancel={handleCancel}
      />
    </div>
  );
}
