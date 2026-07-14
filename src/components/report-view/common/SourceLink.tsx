import type { Source } from "@/lib/types";

export function SourceLink({ source, compact }: { source: Source; compact?: boolean }) {
  return (
    <a
      href={source.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-1 text-primary hover:underline ${
        compact ? "text-xs" : "text-sm"
      }`}
    >
      <svg className="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
      </svg>
      <span className="truncate">{compact ? source.publisher : source.title}</span>
    </a>
  );
}

export function SourceList({ sources }: { sources: Source[] }) {
  if (sources.length === 0) return null;
  return (
    <div className="flex flex-wrap gap-2 mt-2">
      {sources.map((source) => (
        <span key={source.id} className="inline-flex items-center px-2 py-1 bg-surface border border-border rounded text-xs text-muted">
          <span className="mr-1">
            {source.tier === "A" ? "🏛" : source.tier === "B" ? "📰" : "💬"}
          </span>
          <SourceLink source={source} compact />
        </span>
      ))}
    </div>
  );
}
