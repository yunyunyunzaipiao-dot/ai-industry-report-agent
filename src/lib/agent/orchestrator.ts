import type {
  ResearchReport,
  ReportConfig,
  AgentStageRun,
  StageStatus,
  AgentStageName,
  SSEEvent,
} from "@/lib/types";
import { AGENT_STAGE_ORDER } from "@/lib/types";

export type OnEvent = (event: SSEEvent) => void;

export async function runAgentPipeline(
  config: ReportConfig,
  onEvent: OnEvent
): Promise<ResearchReport> {
  const reportId = `report_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
  const stages: AgentStageRun[] = AGENT_STAGE_ORDER.map((name) => ({
    name,
    status: "pending" as StageStatus,
    warningCodes: [],
  }));

  const startedAt = new Date().toISOString();

  // Build report from mock data (in Phase 5, each stage would call LLM)
  const sampleReport = (await import("@/data/mock/sample-report.json")).default as ResearchReport;

  for (let i = 0; i < AGENT_STAGE_ORDER.length; i++) {
    const stageName = AGENT_STAGE_ORDER[i];
    const started = new Date().toISOString();

    onEvent({ type: "stage_start", stage: stageName, label: "" });

    // Simulate processing delay
    await new Promise((r) => setTimeout(r, 1500 + Math.random() * 1000));

    const completed = new Date().toISOString();
    stages[i] = {
      ...stages[i],
      status: "completed",
      startedAt: started,
      completedAt: completed,
      inputCount: 10 + i * 5,
      outputCount: 5 + i * 3,
      warningCodes: stageName === "evidence_auditor" ? ["demo_data"] : [],
      publicSummary: getStageSummary(stageName),
    };

    onEvent({
      type: "stage_complete",
      stage: stageName,
      outputCount: 5 + i * 3,
      summary: getStageSummary(stageName),
      warnings: stageName === "evidence_auditor" ? ["本报告使用 Demo 模拟数据"] : [],
    });
  }

  // Assemble final report
  const report: ResearchReport = {
    ...sampleReport,
    id: reportId,
    config: {
      ...config,
      id: `config_${reportId}`,
      createdAt: startedAt,
      updatedAt: new Date().toISOString(),
    },
    status: "completed",
    generatedAt: new Date().toISOString(),
    agentRun: {
      id: `run_${reportId}`,
      reportId,
      status: "completed",
      stages,
      startedAt,
      completedAt: new Date().toISOString(),
      promptVersion: "1.0.0-demo",
    },
  };

  // Save to storage
  const { getReportStorage } = await import("@/lib/storage");
  await getReportStorage().save(report);

  onEvent({ type: "report_complete", reportId });

  return report;
}

function getStageSummary(stage: AgentStageName): string {
  const summaries: Record<AgentStageName, string> = {
    industry_scout: "搜集到 18 条行业信号，覆盖全部 6 个领域",
    competitor_researcher: "分析了 4 个竞品，各 10 项能力评估",
    user_research_analyst: "处理 65 条反馈，63 条有效，2 条重复",
    data_analyst: "生成 5 个图表和统计结果",
    product_strategist: "识别 3 个市场缺口和 2 个产品机会",
    report_editor: "生成 9 章节完整报告",
    evidence_auditor: "审计通过，来源覆盖率 92%",
  };
  return summaries[stage];
}
