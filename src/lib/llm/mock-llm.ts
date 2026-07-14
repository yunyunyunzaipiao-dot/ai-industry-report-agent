import type { LLMProvider } from "@/lib/types";

export class MockLLMProvider implements LLMProvider {
  async generate(_prompt: string, _systemPrompt?: string): Promise<string> {
    await new Promise((r) => setTimeout(r, 300));
    return "这是 Mock LLM 的响应。在 Live 模式下将调用真实 API。";
  }

  async generateJSON<T>(_prompt: string, _systemPrompt?: string): Promise<T> {
    await new Promise((r) => setTimeout(r, 300));
    return {} as T;
  }
}
