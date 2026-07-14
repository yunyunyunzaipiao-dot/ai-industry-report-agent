import type { SearchQuery, SearchResult } from "@/lib/types";

export interface SearchProvider {
  search(query: SearchQuery): Promise<SearchResult[]>;
}

let instance: SearchProvider | null = null;

export function getSearchProvider(): SearchProvider {
  if (!instance) {
    // TODO: In Phase 5, switch to real API based on env vars
    // For now, always use mock
    const { MockSearchProvider } = require("./mock-search");
    instance = new MockSearchProvider();
  }
  return instance!;
}
