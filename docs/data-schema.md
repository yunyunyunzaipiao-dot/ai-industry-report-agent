# AI Industry & Product Intelligence Agent — 数据结构文档

> 文档用途：定义 MVP 的核心实体、字段、关系、校验与存储方式。代码实现应以本文件为数据契约，避免 UI、Agent 和存储各自创造不同结构。

## 1. 设计原则

1. 所有报告结论都可追溯到结构化数据；
2. 原始数据、清洗结果、分析标签和报告文案分开；
3. `unknown`、`null` 和 `0` 含义不同；
4. 时间统一使用 ISO 8601；
5. ID 稳定且可跨章节复用；
6. Secret 不属于报告数据结构；
7. 数据结构必须可 JSON 序列化；
8. 重要计算保存输入和结果，便于复算。

## 2. 通用枚举

```ts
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

export type ConfidenceLevel =
  | "high"
  | "medium"
  | "low"
  | "insufficient";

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
```

## 3. ID 规范

建议：

```text
report_<uuid>
source_<uuid>
evidence_<uuid>
signal_<uuid>
competitor_<slug>
capability_<slug>
feedback_<uuid>
theme_<slug>
gap_<uuid>
opportunity_<uuid>
chart_<uuid>
run_<uuid>
```

- 对象 ID 不使用数组索引；
- 同一 Source 在整个报告中只创建一次；
- 竞品和能力使用稳定 slug；
- 导入数据原始 ID 保存在 `externalId`，不直接作为内部主键。

## 4. 报告配置

```ts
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
  targetAudience:
    | "ai_product_manager"
    | "job_seeker"
    | "startup_team"
    | "custom";
  customAudience?: string;
  depth: "brief" | "standard" | "deep";
  dataMode: DataMode;
  language: "zh-CN";
  importFileIds?: string[];
  createdAt: string;
  updatedAt: string;
}
```

### 校验

- `researchQuestion`：10—200 字；
- 日期合法且 `end >= start`；
- `competitorNames`：0—8 个，去重；
- `customAudience` 在 targetAudience 为 custom 时必填；
- 前端不得出现 API Key 字段。

## 5. 来源 Source

```ts
export interface Source {
  id: string;
  title: string;
  url: string;
  publisher: string;
  author?: string;
  sourceType:
    | "official_announcement"
    | "official_docs"
    | "official_changelog"
    | "paper"
    | "github"
    | "media"
    | "community"
    | "user_import"
    | "other";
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
```

### 约束

- `url` 必须为可解析 URL；用户导入记录可使用本地引用 URI；
- `isPrimary` 不能仅由域名自动判断；
- `canonicalEventKey` 用于事件去重；
- Source 不保存大段网页正文。

## 6. 证据 Evidence

```ts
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
```

### 约束

- `fact` 必须至少一个 `sourceId`；
- `calculation` 可关联数据集或公式证据；
- `excerpt` 只保存支持结论所需的短片段；
- `statement` 不得混合事实和建议。

## 7. 行业信号 IndustrySignal

```ts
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
```

## 8. 评分结构 ScoreBreakdown

```ts
export interface ScoreDimension {
  key: string;
  label: string;
  score: number;       // 0-100
  weight: number;      // 0-1
  reason: string;
  evidenceIds: string[];
}

export interface ScoreBreakdown {
  total: number;       // 0-100
  formulaVersion: string;
  dimensions: ScoreDimension[];
}
```

### 约束

- 权重和应为 1，允许浮点误差；
- `total` 由代码计算，不由模型自由填写；
- 每个维度保留理由；
- 评分规则变更必须更新 `formulaVersion`。

## 9. 竞品 Competitor

```ts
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
```

## 10. 能力定义与评估

```ts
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
```

### 约束

- `unknown` 不设置为 0；
- `unsupported` 必须有明确证据或清晰说明；
- `partial` 必须说明限制；
- `numericWeight` 只用于明确披露的计算。

## 11. 产品更新 ProductUpdate

```ts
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
```

## 12. 导入数据集 ImportDataset

```ts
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
```

### 安全约束

- 不保存 API Key 或认证字段；
- 真实原始文件不得提交 GitHub；
- `originalFileName` 在公开导出中可替换为匿名名称；
- 对个人标识字段执行排除或脱敏。

## 13. 用户反馈 UserFeedback

```ts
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
  cleaningStatus:
    | "valid"
    | "duplicate"
    | "empty"
    | "spam"
    | "invalid"
    | "needs_review";
  privacyStatus: "safe" | "redacted" | "restricted";
}
```

### 约束

- `rawText` 只在受控环境保存；
- 公开 HTML 默认使用脱敏摘录；
- `duplicateOfId` 的记录不进入频率分母；
- 情绪和严重程度独立；
- 不存储推断的人口属性。

## 14. 反馈主题 FeedbackTheme

```ts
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
```

## 15. 需求型用户群 NeedBasedSegment

```ts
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
```

不得包含无法由数据确认的年龄、收入、职业或地域字段。

## 16. 图表 ChartSpec

```ts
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
```

### 约束

- 图表数据不得写在 JSX 中作为业务真值；
- `data` 与报告表格共用同一计算结果；
- 空数据使用 `emptyReason`，不创建伪造 0 值；
- 饼图只用于明确总量构成。

## 17. 缺口分析 GapAnalysisItem

```ts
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
```

## 18. 产品机会 ProductOpportunity

```ts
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
```

## 19. Agent 运行 AgentRun

```ts
export interface AgentStageRun {
  name:
    | "industry_scout"
    | "competitor_researcher"
    | "user_research_analyst"
    | "data_analyst"
    | "product_strategist"
    | "report_editor"
    | "evidence_auditor";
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
```

`publicSummary` 只能展示阶段结果摘要，不展示模型私密思维链、系统 Prompt 或 Secret。

## 20. 审计结果 AuditResult

```ts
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
```

## 21. 完整报告 ResearchReport

```ts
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
```

## 22. 实体关系

```text
ResearchReport
├── ReportConfig
├── AgentRun
├── Source[]
├── Evidence[] ───────→ Source[]
├── IndustrySignal[] ─→ Evidence[] / Source[]
├── Competitor[] ─────→ CapabilityAssessment[] / Source[]
├── ProductUpdate[] ──→ Competitor / Evidence[]
├── ImportDataset[]
├── UserFeedback[] ───→ Dataset / Source / Theme[]
├── FeedbackTheme[] ──→ UserFeedback[]
├── ChartSpec[] ──────→ Source[] / calculated data
├── GapAnalysisItem[] → Theme[] / CompetitorCoverage[] / Evidence[]
├── ProductOpportunity[] → Evidence[]
└── AuditResult
```

## 23. 本地存储建议

```text
data/
├── reports/
│   └── report_<id>.json
├── datasets/
│   └── dataset_<id>.json          # 不提交真实用户数据
├── cache/
│   └── source_<hash>.json         # 可选，不提交认证信息
└── versions/
    ├── capability-dictionary.json
    └── feedback-theme-dictionary.json
```

### Git 规则

可提交：

- `src/data/mock/*.json`
- 脱敏示例报告；
- 字典文件；
- JSON Schema。

不得提交：

- `data/datasets/*` 真实文件；
- 私有报告；
- `.env*` 真实配置；
- 包含用户隐私的缓存；
- API 请求头和 Token。

## 24. 版本与迁移

- `schemaVersion` 使用语义版本，如 `1.0.0`；
- 增加可选字段：次版本升级；
- 删除或改变字段含义：主版本升级；
- 读取旧报告时通过迁移函数转换；
- 不允许 UI 组件直接假设最新结构而不校验。

## 25. 示例最小报告 JSON

```json
{
  "schemaVersion": "1.0.0",
  "id": "report_demo_ai_coding",
  "status": "completed",
  "config": {
    "id": "config_demo_ai_coding",
    "researchQuestion": "过去30天AI编程Agent的竞争重点与用户需求是什么？",
    "dateRange": {
      "start": "2026-06-01",
      "end": "2026-06-30",
      "basis": "event_date"
    },
    "focusAreas": ["AI编程", "AI Agent"],
    "competitorNames": ["Product A", "Product B"],
    "targetAudience": "ai_product_manager",
    "depth": "standard",
    "dataMode": "demo",
    "language": "zh-CN",
    "createdAt": "2026-07-01T10:00:00+09:00",
    "updatedAt": "2026-07-01T10:00:00+09:00"
  },
  "generatedAt": "2026-07-01T10:05:00+09:00",
  "executiveSummary": {
    "headline": "竞争重点由生成速度转向任务可靠性与控制能力",
    "keyFindings": ["Demo 结论，仅用于展示流程"],
    "majorRisks": ["样本为模拟数据，不能代表真实市场"]
  },
  "sources": [],
  "evidence": [],
  "industrySignals": [],
  "competitors": [],
  "productUpdates": [],
  "datasets": [],
  "feedback": [],
  "feedbackThemes": [],
  "needBasedSegments": [],
  "charts": [],
  "gaps": [],
  "opportunities": [],
  "methodologySummary": ["Demo dataset"],
  "limitations": ["本报告使用模拟数据"],
  "agentRun": {
    "id": "run_demo",
    "reportId": "report_demo_ai_coding",
    "status": "completed",
    "stages": []
  },
  "audit": {
    "id": "audit_demo",
    "reportId": "report_demo_ai_coding",
    "passed": true,
    "checkedAt": "2026-07-01T10:05:00+09:00",
    "checksVersion": "1.0.0",
    "issues": [],
    "unresolvedUnknownCount": 0
  }
}
```
