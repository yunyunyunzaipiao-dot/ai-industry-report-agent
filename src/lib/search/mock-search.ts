import type { SearchQuery, SearchResult } from "@/lib/types";
import { SearchProvider } from "./index";

const MOCK_RESULTS: SearchResult[] = [
  { title: "OpenAI GPT-5 发布", url: "https://openai.com/blog/gpt-5", snippet: "多模态推理 + 长期记忆", publishedDate: "2026-07-02", sourceType: "official_announcement", publisher: "OpenAI" },
  { title: "Anthropic Claude 4.5", url: "https://anthropic.com/blog/claude-4-5", snippet: "SWE-bench 72% + Constitutional AI 2.0", publishedDate: "2026-07-05", sourceType: "official_announcement", publisher: "Anthropic" },
  { title: "GitHub Copilot Agent 模式", url: "https://github.blog/copilot-agent", snippet: "自主规划多步编程任务", publishedDate: "2026-07-06", sourceType: "official_announcement", publisher: "GitHub" },
  { title: "Cursor C 轮融资", url: "https://cursor.com/blog/series-c", snippet: "2 亿美元，估值 90 亿", publishedDate: "2026-07-03", sourceType: "media", publisher: "TechCrunch" },
  { title: "Meta Llama 4 开源", url: "https://huggingface.co/meta-llama", snippet: "MoE 架构 + 10M 上下文", publishedDate: "2026-07-01", sourceType: "github", publisher: "Meta" },
];

export class MockSearchProvider implements SearchProvider {
  async search(_query: SearchQuery): Promise<SearchResult[]> {
    // Simulate API delay
    await new Promise((r) => setTimeout(r, 500));
    return MOCK_RESULTS;
  }
}
