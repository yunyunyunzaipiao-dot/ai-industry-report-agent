import type { LLMProvider } from "@/lib/types";

let instance: LLMProvider | null = null;

export function getLLMProvider(): LLMProvider {
  if (!instance) {
    const { MockLLMProvider } = require("./mock-llm");
    instance = new MockLLMProvider();
  }
  return instance!;
}
