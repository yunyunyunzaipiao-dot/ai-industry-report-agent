// ============================================================
// AI Industry & Product Intelligence Agent — 全局类型定义
// 数据契约来源：docs/data-schema.md
// ============================================================

// === 通用枚举 ===

export type DataMode = "demo" | "import" | "live";

export type ReportStatus =
  | "draft"
  | "queued"
  | "running"
  | "partial"
  | "needs_review"
  | "completed"
  | "failed"
  | "cancelled";

export type StageStatus =
  | "pending"
  | "running"
  | "completed"
  | "completed_with_warnings"
  | "failed"
  | "skipped";

export type ConfidenceLevel = "high" | "medium" | "low" | "insufficient";

export type SourceTier = "A" | "B" | "C" | "D";

export type CapabilityStatus =
  | "supported"
  | "partial"
  | "unsupported"
  | "unknown"
  | "not_applicable";

export type Sentiment =
  | "positive"
  | "neutral"
  | "negative"
  | "mixed"
  | "unknown";

export type EvidenceKind =
  | "fact"
  | "competitor_feature"
  | "user_feedback"
  | "calculation"
  | "counter_evidence";

export type ClaimType = "fact" | "analysis" | "recommendation";

// === 领域与来源类型 ===

export type Domain =
  | "ai_products"
  | "foundation_models"
  | "ai_agents"
  | "ai_coding"
  | "open_source"
  | "creative_tech";

export const DOMAIN_LABELS: Record<Domain, string> = {
  ai_products: "AI 产品与应用",
  foundation_models: "基础模型",
  ai_agents: "AI Agent",
  ai_coding: "AI 编程工具",
  open_source: "开源项目",
  creative_tech: "数字艺术和创意技术",
};

export const ALL_DOMAINS: Domain[] = [
  "ai_products",
  "foundation_models",
  "ai_agents",
  "ai_coding",
  "open_source",
  "creative_tech",
];

export type SourceType =
  | "official_announcement"
  | "official_docs"
  | "official_changelog"
  | "paper"
  | "github"
  | "media"
  | "community"
  | "user_import"
  | "other";

// === ID 前缀规范 ===
// report_<uuid>, source_<uuid>, evidence_<uuid>, signal_<uuid>
// competitor_<slug>, capability_<slug>, feedback_<uuid>
// theme_<slug>, gap_<uuid>, opportunity_<uuid>, chart_<uuid>, run_<uuid>

// === 来源 Source ===

export interface Source {
  id: string;
  title: string;
  url: string;
  publisher: string;
  author?: string;
  sourceType: SourceType;
  tier: SourceTier;
  isPrimary: boolean;
  publishedAt?: string;
  eventDate?: string;
  accessedAt: string;
  language?: string;
  relatedProductIds: string[];
  canonicalEventKey?: string;
  status: "active" | "unreachable" | "unverified";
  notes?: string;
}

// === 证据 Evidence ===

export interface Evidence {
  id: string;
  kind: EvidenceKind;
  sourceIds: string[];
  claimType: ClaimType;
  statement: string;
  excerpt?: string;
  location?: {
    heading?: string;
    lineOrParagraph?: string;
  };
  observedAt: string;
  confidence: ConfidenceLevel;
  supportsEntityIds: string[];
  limitations?: string[];
}

// === 评分结构 ===

export interface ScoreDimension {
  key: string;
  label: string;
  score: number; // 0-100
  weight: number; // 0-1
  reason: string;
  evidenceIds: string[];
}

export interface ScoreBreakdown {
  total: number; // 0-100
  formulaVersion: string;
  dimensions: ScoreDimension[];
}

// === 报告配置 ===

export interface ReportConfig {
  id: string;
  title?: string;
  researchQuestion: string;
  dateRange: {
    start: string;
    end: string;
    basis: "event_date" | "published_at_fallback";
  };
  focusAreas: string[];
  competitorNames: string[];
  targetAudience: "ai_product_manager" | "job_seeker" | "startup_team" | "custom";
  customAudience?: string;
  depth: "brief" | "standard" | "deep";
  dataMode: DataMode;
  language: "zh-CN";
  importFileIds?: string[];
  createdAt: string;
  updatedAt: string;
}

// === 行业信号 ===

export interface IndustrySignal {
  id: string;
  title: string;
  category: string;
  eventDate?: string;
  publishedAtFallback?: string;
  companyOrProductIds: string[];
  confirmedFacts: string[];
  analysis: string;
  evidenceIds: string[];
  sourceIds: string[];
  independentSourceCount: number;
  importanceScore: ScoreBreakdown;
  confidence: ConfidenceLevel;
  impactAreas: string[];
  historicalRelation?: "new" | "continuation" | "acceleration" | "reversal";
  warnings?: string[];
}

// === 能力定义与评估 ===

export interface CapabilityDefinition {
  id: string;
  name: string;
  category: string;
  description: string;
  scoringRule: string;
  version: string;
}

export interface CapabilityAssessment {
  capabilityId: string;
  status: CapabilityStatus;
  numericWeight?: 0 | 0.5 | 1;
  summary: string;
  evidenceIds: string[];
  verifiedAt?: string;
  limitations?: string[];
}

// === 竞品 ===

export interface Competitor {
  id: string;
  name: string;
  slug: string;
  officialUrl?: string;
  positioning?: string;
  targetUsers: string[];
  coreJobs: string[];
  interactionModes: string[];
  supportedPlatforms: string[];
  pricingModel?: string;
  capabilityAssessments: CapabilityAssessment[];
  updateIds: string[];
  sourceIds: string[];
  lastVerifiedAt?: string;
  comparabilityWarnings?: string[];
}

// === 产品更新 ===

export interface ProductUpdate {
  id: string;
  competitorId: string;
  title: string;
  updateType:
    | "major_feature"
    | "minor_feature"
    | "fix"
    | "pricing"
    | "integration"
    | "policy"
    | "docs";
  eventDate?: string;
  summary: string;
  affectedCapabilities: string[];
  evidenceIds: string[];
  sourceIds: string[];
}

// === 导入数据集 ===

export interface ImportDataset {
  id: string;
  originalFileName: string;
  mimeType: string;
  sizeBytes: number;
  importedAt: string;
  rowCountRaw: number;
  rowCountValid: number;
  rowCountDeduplicated: number;
  rowCountRejected: number;
  fieldMapping: Record<string, string>;
  detectedSensitiveFields: string[];
  excludedFields: string[];
  checksum?: string;
  parsingWarnings: string[];
}

// === 用户反馈 ===

export type CleaningStatus =
  | "valid"
  | "duplicate"
  | "empty"
  | "spam"
  | "invalid"
  | "needs_review";

export type PrivacyStatus = "safe" | "redacted" | "restricted";

export interface UserFeedback {
  id: string;
  externalId?: string;
  datasetId?: string;
  sourceId?: string;
  productId?: string;
  sourcePlatform?: string;
  publishedAt?: string;
  productVersion?: string;
  rawText: string;
  normalizedText?: string;
  language?: string;
  rating?: number;
  sentiment: Sentiment;
  sentimentConfidence?: number;
  themeIds: string[];
  extractedNeed?: string;
  severity?: 1 | 2 | 3 | 4 | 5;
  severityReason?: string;
  duplicateOfId?: string;
  cleaningStatus: CleaningStatus;
  privacyStatus: PrivacyStatus;
}

// === 反馈主题 ===

export interface FeedbackTheme {
  id: string;
  name: string;
  description: string;
  category: string;
  dictionaryVersion: string;
  feedbackCount: number;
  frequencyRate: number;
  sentimentDistribution: Record<Sentiment, number>;
  averageSeverity?: number;
  representativeFeedbackIds: string[];
  confidence: ConfidenceLevel;
  limitations?: string[];
}

// === 需求型用户群 ===

export interface NeedBasedSegment {
  id: string;
  name: string;
  definingBehaviors: string[];
  primaryNeeds: string[];
  painPoints: string[];
  supportingFeedbackIds: string[];
  sampleCount: number;
  confidence: ConfidenceLevel;
  limitations: string[];
}

// === 图表 ===

export type ChartType = "bar" | "line" | "pie" | "scatter";

export interface ChartSeries {
  key: string;
  label: string;
  unit?: string;
}

export interface ChartSpec {
  id: string;
  type: ChartType;
  title: string;
  description: string;
  xKey?: string;
  yKeys?: string[];
  nameKey?: string;
  valueKey?: string;
  series: ChartSeries[];
  data: Array<Record<string, string | number | null>>;
  sampleSize?: number;
  dateRange?: { start?: string; end?: string };
  sourceIds: string[];
  methodology: string;
  unit?: string;
  limitations?: string[];
  emptyReason?: string;
}

// === 缺口分析 ===

export interface CompetitorCoverage {
  competitorId: string;
  capabilityId?: string;
  status: CapabilityStatus;
  weight?: 0 | 0.5 | 1;
  evidenceIds: string[];
}

export interface GapAnalysisItem {
  id: string;
  userNeed: string;
  themeIds: string[];
  feedbackCount: number;
  frequencyRate: number;
  averageSeverity?: number;
  competitorCoverage: CompetitorCoverage[];
  marketSatisfactionRate?: number;
  calculationMethod: string;
  evidenceIds: string[];
  analysis: string;
  confidence: ConfidenceLevel;
  limitations: string[];
}

// === 产品机会 ===

export interface ProductOpportunity {
  id: string;
  title: string;
  hypothesis: string;
  targetSegments: string[];
  userProblem: string;
  proposedConcept: string;
  expectedValue: string;
  industryEvidenceIds: string[];
  competitorEvidenceIds: string[];
  userEvidenceIds: string[];
  counterEvidenceIds: string[];
  risks: string[];
  validationSteps: string[];
  score: ScoreBreakdown;
  confidence: ConfidenceLevel;
  status: "opportunity" | "observation" | "insufficient";
}

// === Agent 运行 ===

export type AgentStageName =
  | "industry_scout"
  | "competitor_researcher"
  | "user_research_analyst"
  | "data_analyst"
  | "product_strategist"
  | "report_editor"
  | "evidence_auditor";

export const AGENT_STAGE_LABELS: Record<AgentStageName, string> = {
  industry_scout: "行业信息搜集",
  competitor_researcher: "竞品研究",
  user_research_analyst: "用户反馈分析",
  data_analyst: "数据分析与图表",
  product_strategist: "缺口与机会识别",
  report_editor: "报告编辑",
  evidence_auditor: "证据审计",
};

export const AGENT_STAGE_ORDER: AgentStageName[] = [
  "industry_scout",
  "competitor_researcher",
  "user_research_analyst",
  "data_analyst",
  "product_strategist",
  "report_editor",
  "evidence_auditor",
];

export interface AgentStageRun {
  name: AgentStageName;
  status: StageStatus;
  startedAt?: string;
  completedAt?: string;
  inputCount?: number;
  outputCount?: number;
  warningCodes: string[];
  errorCode?: string;
  publicSummary?: string;
}

export interface AgentRun {
  id: string;
  reportId: string;
  status: ReportStatus;
  stages: AgentStageRun[];
  startedAt?: string;
  completedAt?: string;
  promptVersion?: string;
  modelIdentifier?: string;
  dataSnapshotId?: string;
}

// === 审计结果 ===

export interface AuditIssue {
  id: string;
  severity: "info" | "warning" | "error";
  code: string;
  message: string;
  relatedEntityIds: string[];
  suggestedAction?: string;
}

export interface AuditResult {
  id: string;
  reportId: string;
  passed: boolean;
  checkedAt: string;
  checksVersion: string;
  issues: AuditIssue[];
  sourceCoverageRate?: number;
  unresolvedUnknownCount: number;
}

// === 完整报告 ===

export interface ResearchReport {
  schemaVersion: string;
  id: string;
  config: ReportConfig;
  status: ReportStatus;
  generatedAt?: string;
  executiveSummary: {
    headline: string;
    keyFindings: string[];
    majorRisks: string[];
  };
  sources: Source[];
  evidence: Evidence[];
  industrySignals: IndustrySignal[];
  competitors: Competitor[];
  productUpdates: ProductUpdate[];
  datasets: ImportDataset[];
  feedback: UserFeedback[];
  feedbackThemes: FeedbackTheme[];
  needBasedSegments: NeedBasedSegment[];
  charts: ChartSpec[];
  gaps: GapAnalysisItem[];
  opportunities: ProductOpportunity[];
  methodologySummary: string[];
  limitations: string[];
  agentRun: AgentRun;
  audit: AuditResult;
}

// === 搜索接口 ===

export interface SearchQuery {
  query: string;
  timeRange: { start: string; end: string };
  focusArea?: string;
  maxResults?: number;
}

export interface SearchResult {
  title: string;
  url: string;
  snippet: string;
  publishedDate?: string;
  sourceType: SourceType;
  publisher: string;
}

export interface SearchProvider {
  search(query: SearchQuery): Promise<SearchResult[]>;
}

// === LLM 接口 ===

export interface LLMProvider {
  generate(prompt: string, systemPrompt?: string): Promise<string>;
  generateJSON<T>(prompt: string, systemPrompt?: string): Promise<T>;
}

// === 存储接口 ===

export interface ReportStorage {
  save(report: ResearchReport): Promise<void>;
  getById(id: string): Promise<ResearchReport | null>;
  list(): Promise<ReportListItem[]>;
  delete(id: string): Promise<void>;
}

export type ReportListItem = {
  id: string;
  status: string;
  generatedAt?: string;
  config: {
    title?: string;
    researchQuestion: string;
    dataMode: string;
    createdAt: string;
  };
};

// === SSE 事件 ===

export type SSEEvent =
  | { type: "stage_start"; stage: AgentStageName; label: string }
  | {
      type: "stage_progress";
      stage: AgentStageName;
      inputCount?: number;
      outputCount?: number;
      summary?: string;
    }
  | {
      type: "stage_complete";
      stage: AgentStageName;
      outputCount: number;
      summary: string;
      warnings: string[];
    }
  | { type: "stage_error"; stage: AgentStageName; error: string; code: string }
  | { type: "stage_skipped"; stage: AgentStageName; reason: string }
  | { type: "report_complete"; reportId: string }
  | { type: "report_error"; error: string };
