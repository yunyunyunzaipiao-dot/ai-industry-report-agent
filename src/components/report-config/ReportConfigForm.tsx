"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { DataMode, Domain } from "@/lib/types";
import { ALL_DOMAINS, DOMAIN_LABELS } from "@/lib/types";

type ReportDepth = "brief" | "standard" | "deep";
type TargetAudience = "ai_product_manager" | "job_seeker" | "startup_team" | "custom";

interface FormState {
  researchQuestion: string;
  dateRange: { start: string; end: string };
  focusAreas: Domain[];
  customFocusAreas: string[];
  competitorNames: string[];
  targetAudience: TargetAudience;
  customAudience: string;
  depth: ReportDepth;
  dataMode: DataMode;
}

const DEPTH_OPTIONS = [
  { value: "brief", label: "快报", desc: "快速概览，约 5 分钟阅读" },
  { value: "standard", label: "标准", desc: "完整分析，约 15 分钟阅读" },
  { value: "deep", label: "深度", desc: "详细研究，约 30 分钟阅读" },
];

const AUDIENCE_OPTIONS = [
  { value: "ai_product_manager", label: "AI 产品经理" },
  { value: "job_seeker", label: "AI 领域求职者" },
  { value: "startup_team", label: "AI 创业团队" },
  { value: "custom", label: "自定义" },
];

const DEFAULT_COMPETITORS = ["ChatGPT", "Claude", "Gemini", "Perplexity", "Cursor", "GitHub Copilot", "Windsurf", "Codex"];

export function ReportConfigForm() {
  const router = useRouter();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [competitorInput, setCompetitorInput] = useState("");
  const [customDomainInput, setCustomDomainInput] = useState("");
  const [showCustomDomain, setShowCustomDomain] = useState(false);

  const [form, setForm] = useState<FormState>({
    researchQuestion: "",
    dateRange: {
      start: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      end: new Date().toISOString().split("T")[0],
    },
    focusAreas: [...ALL_DOMAINS],
    customFocusAreas: [],
    competitorNames: [],
    targetAudience: "ai_product_manager",
    customAudience: "",
    depth: "standard",
    dataMode: "demo",
  });

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!form.researchQuestion.trim()) {
      newErrors.researchQuestion = "请说明本次报告要研究的问题";
    } else if (form.researchQuestion.length < 10) {
      newErrors.researchQuestion = "研究问题至少需要 10 个字";
    } else if (form.researchQuestion.length > 200) {
      newErrors.researchQuestion = "研究问题不能超过 200 字";
    }

    if (form.dateRange.end < form.dateRange.start) {
      newErrors.dateRange = "结束日期必须晚于开始日期";
    }

    if (new Date(form.dateRange.end) > new Date()) {
      newErrors.dateRange = "结束日期不能超过今天";
    }

    if (form.focusAreas.length === 0) {
      newErrors.focusAreas = "请至少选择一个关注领域";
    }

    if (form.competitorNames.length > 8) {
      newErrors.competitors = "最多比较 8 个竞品";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      // TODO: In Phase 6, this will call the API
      router.push("/report/demo");
    }
  };

  const addCompetitor = (name: string) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    if (form.competitorNames.includes(trimmed)) {
      setErrors({ ...errors, competitors: "已移除重复竞品" });
      return;
    }
    if (form.competitorNames.length >= 8) {
      setErrors({ ...errors, competitors: "最多比较 8 个竞品" });
      return;
    }
    setForm({ ...form, competitorNames: [...form.competitorNames, trimmed] });
    setCompetitorInput("");
    setErrors({ ...errors, competitors: "" });
  };

  const removeCompetitor = (name: string) => {
    setForm({
      ...form,
      competitorNames: form.competitorNames.filter((c) => c !== name),
    });
  };

  const toggleDomain = (domain: Domain) => {
    setForm({
      ...form,
      focusAreas: form.focusAreas.includes(domain)
        ? form.focusAreas.filter((d) => d !== domain)
        : [...form.focusAreas, domain],
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Research Question */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">
          研究问题 <span className="text-error">*</span>
        </label>
        <textarea
          value={form.researchQuestion}
          onChange={(e) => setForm({ ...form, researchQuestion: e.target.value })}
          placeholder="例如：过去30天AI编程Agent的竞争重点发生了哪些变化？主流产品在核心能力上如何比较？"
          rows={3}
          maxLength={200}
          className="w-full px-4 py-3 border border-border rounded-lg text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none"
        />
        <div className="flex justify-between mt-1">
          {errors.researchQuestion ? (
            <span className="text-sm text-error">{errors.researchQuestion}</span>
          ) : (
            <span className="text-sm text-muted">描述你想研究的问题，10-200 字</span>
          )}
          <span className="text-sm text-muted">{form.researchQuestion.length}/200</span>
        </div>
      </div>

      {/* Date Range */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">
          时间范围 <span className="text-error">*</span>
        </label>
        <div className="flex gap-4 items-center">
          <input
            type="date"
            value={form.dateRange.start}
            onChange={(e) =>
              setForm({ ...form, dateRange: { ...form.dateRange, start: e.target.value } })
            }
            max={form.dateRange.end}
            className="flex-1 px-4 py-2.5 border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          />
          <span className="text-muted">至</span>
          <input
            type="date"
            value={form.dateRange.end}
            onChange={(e) =>
              setForm({ ...form, dateRange: { ...form.dateRange, end: e.target.value } })
            }
            min={form.dateRange.start}
            max={new Date().toISOString().split("T")[0]}
            className="flex-1 px-4 py-2.5 border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          />
        </div>
        {errors.dateRange && (
          <span className="text-sm text-error mt-1 block">{errors.dateRange}</span>
        )}
      </div>

      {/* Focus Areas */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">
          关注领域 <span className="text-error">*</span>
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {ALL_DOMAINS.map((domain) => (
            <label
              key={domain}
              className={`flex items-center gap-2 px-4 py-3 border rounded-lg cursor-pointer transition-colors ${
                form.focusAreas.includes(domain)
                  ? "border-primary bg-primary/5 text-primary"
                  : "border-border hover:bg-surface"
              }`}
            >
              <input
                type="checkbox"
                checked={form.focusAreas.includes(domain)}
                onChange={() => toggleDomain(domain)}
                className="rounded border-border text-primary focus:ring-primary"
              />
              <span className="text-sm">{DOMAIN_LABELS[domain]}</span>
            </label>
          ))}
          {/* Custom domain button */}
          <button
            type="button"
            onClick={() => setShowCustomDomain(!showCustomDomain)}
            className={`flex items-center justify-center gap-2 px-4 py-3 border rounded-lg cursor-pointer transition-colors ${
              showCustomDomain
                ? "border-primary bg-primary/5 text-primary"
                : "border-border border-dashed hover:bg-surface text-muted"
            }`}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            <span className="text-sm">自定义</span>
          </button>
        </div>

        {/* Custom domain input */}
        {showCustomDomain && (
          <div className="mt-3 flex gap-2">
            <input
              type="text"
              value={customDomainInput}
              onChange={(e) => setCustomDomainInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  const trimmed = customDomainInput.trim();
                  if (trimmed && !form.customFocusAreas.includes(trimmed)) {
                    setForm({
                      ...form,
                      customFocusAreas: [...form.customFocusAreas, trimmed],
                    });
                    setCustomDomainInput("");
                  }
                }
              }}
              placeholder="输入自定义领域后按 Enter"
              className="flex-1 px-4 py-2.5 border border-border rounded-lg text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            />
          </div>
        )}

        {/* Custom domain tags */}
        {form.customFocusAreas.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-3">
            {form.customFocusAreas.map((name) => (
              <span
                key={name}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-primary/10 text-primary text-sm rounded-full"
              >
                {name}
                <button
                  type="button"
                  onClick={() =>
                    setForm({
                      ...form,
                      customFocusAreas: form.customFocusAreas.filter((c) => c !== name),
                    })
                  }
                  className="hover:text-error transition-colors"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        )}

        {errors.focusAreas && (
          <span className="text-sm text-error mt-1 block">{errors.focusAreas}</span>
        )}
      </div>

      {/* Competitors */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">
          竞品列表{" "}
          <span className="text-muted font-normal">（可选，最多 8 个）</span>
        </label>

        {/* Quick add buttons */}
        <div className="flex flex-wrap gap-2 mb-3">
          {DEFAULT_COMPETITORS.filter(
            (c) => !form.competitorNames.includes(c)
          ).map((name) => (
            <button
              key={name}
              type="button"
              onClick={() => addCompetitor(name)}
              className="px-3 py-1.5 text-xs border border-border rounded-full hover:bg-surface transition-colors"
            >
              + {name}
            </button>
          ))}
        </div>

        {/* Tag input */}
        <div className="flex gap-2">
          <input
            type="text"
            value={competitorInput}
            onChange={(e) => setCompetitorInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                addCompetitor(competitorInput);
              }
            }}
            placeholder="输入竞品名称后按 Enter"
            className="flex-1 px-4 py-2.5 border border-border rounded-lg text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          />
        </div>

        {/* Tags */}
        {form.competitorNames.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-3">
            {form.competitorNames.map((name) => (
              <span
                key={name}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-primary/10 text-primary text-sm rounded-full"
              >
                {name}
                <button
                  type="button"
                  onClick={() => removeCompetitor(name)}
                  className="hover:text-error transition-colors"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        )}

        {errors.competitors && (
          <span className="text-sm text-warning mt-1 block">{errors.competitors}</span>
        )}
      </div>

      {/* Target Audience */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">
          目标读者
        </label>
        <div className="grid grid-cols-2 gap-3">
          {AUDIENCE_OPTIONS.map((option) => (
            <label
              key={option.value}
              className={`flex items-center gap-2 px-4 py-3 border rounded-lg cursor-pointer transition-colors ${
                form.targetAudience === option.value
                  ? "border-primary bg-primary/5 text-primary"
                  : "border-border hover:bg-surface"
              }`}
            >
              <input
                type="radio"
                name="audience"
                value={option.value}
                checked={form.targetAudience === option.value}
                onChange={() =>
                  setForm({
                    ...form,
                    targetAudience: option.value as TargetAudience,
                  })
                }
                className="text-primary focus:ring-primary"
              />
              <span className="text-sm">{option.label}</span>
            </label>
          ))}
        </div>
        {/* Custom audience input */}
        {form.targetAudience === "custom" && (
          <input
            type="text"
            value={form.customAudience}
            onChange={(e) => setForm({ ...form, customAudience: e.target.value })}
            placeholder="输入自定义目标读者，例如：独立开发者、技术博主"
            className="mt-3 w-full px-4 py-2.5 border border-border rounded-lg text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          />
        )}
      </div>

      {/* Report Depth */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">
          报告深度
        </label>
        <div className="grid grid-cols-3 gap-3">
          {DEPTH_OPTIONS.map((option) => (
            <label
              key={option.value}
              className={`flex flex-col px-4 py-4 border rounded-lg cursor-pointer transition-colors ${
                form.depth === option.value
                  ? "border-primary bg-primary/5"
                  : "border-border hover:bg-surface"
              }`}
            >
              <input
                type="radio"
                name="depth"
                value={option.value}
                checked={form.depth === option.value}
                onChange={() => setForm({ ...form, depth: option.value as ReportDepth })}
                className="sr-only"
              />
              <span
                className={`text-sm font-medium ${
                  form.depth === option.value ? "text-primary" : "text-foreground"
                }`}
              >
                {option.label}
              </span>
              <span className="text-xs text-muted mt-1">{option.desc}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Data Mode */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">
          数据模式
        </label>
        <div className="grid grid-cols-3 gap-3">
          <label
            className={`flex flex-col px-4 py-4 border rounded-lg cursor-pointer transition-colors ${
              form.dataMode === "demo"
                ? "border-accent bg-accent/5"
                : "border-border hover:bg-surface"
            }`}
          >
            <input
              type="radio"
              name="dataMode"
              value="demo"
              checked={form.dataMode === "demo"}
              onChange={() => setForm({ ...form, dataMode: "demo" })}
              className="sr-only"
            />
            <span className="text-sm font-medium text-foreground">Demo</span>
            <span className="text-xs text-muted mt-1">模拟数据，可直接体验</span>
          </label>
          <label
            className={`flex flex-col px-4 py-4 border rounded-lg cursor-pointer transition-colors ${
              form.dataMode === "import"
                ? "border-warning bg-warning/5"
                : "border-border hover:bg-surface opacity-60"
            }`}
          >
            <input
              type="radio"
              name="dataMode"
              value="import"
              checked={form.dataMode === "import"}
              onChange={() => setForm({ ...form, dataMode: "import" })}
              className="sr-only"
            />
            <span className="text-sm font-medium text-foreground">Import</span>
            <span className="text-xs text-muted mt-1">上传 CSV/JSON</span>
          </label>
          <label
            className={`flex flex-col px-4 py-4 border rounded-lg cursor-pointer transition-colors ${
              form.dataMode === "live"
                ? "border-primary bg-primary/5"
                : "border-border hover:bg-surface opacity-60"
            }`}
          >
            <input
              type="radio"
              name="dataMode"
              value="live"
              checked={form.dataMode === "live"}
              onChange={() => setForm({ ...form, dataMode: "live" })}
              className="sr-only"
            />
            <span className="text-sm font-medium text-foreground">Live</span>
            <span className="text-xs text-muted mt-1">实时 API（需配置）</span>
          </label>
        </div>
        {form.dataMode !== "demo" && (
          <div className="mt-3 px-4 py-3 bg-warning/10 border border-warning/20 rounded-lg">
            <p className="text-sm text-warning">
              {form.dataMode === "import"
                ? "Import 模式暂未开放，请切换至 Demo 模式。"
                : "Live 模式需要配置服务端 API Key，当前版本暂不支持。请切换至 Demo 模式。"}
            </p>
          </div>
        )}
      </div>

      {/* Submit */}
      <div className="pt-4 border-t border-border">
        <button
          type="submit"
          disabled={form.dataMode !== "demo"}
          className="w-full sm:w-auto px-8 py-3 text-base font-medium text-white bg-primary rounded-lg hover:bg-primary-light disabled:bg-muted disabled:cursor-not-allowed transition-colors"
        >
          生成研究报告
        </button>
        <span className="ml-4 text-sm text-muted">
          Demo 模式下使用模拟数据，生成约需 10 秒
        </span>
      </div>
    </form>
  );
}
