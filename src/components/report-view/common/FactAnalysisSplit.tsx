export function FactAnalysisSplit({ facts, analysis }: { facts: string[]; analysis?: string }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* Facts */}
      <div className="border border-border rounded-lg p-4">
        <h4 className="text-xs font-semibold text-muted uppercase tracking-wider mb-2">已确认事实</h4>
        <ul className="space-y-1.5">
          {facts.map((fact, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-foreground">
              <span className="shrink-0 w-1 h-1 rounded-full bg-accent mt-2" />
              {fact}
            </li>
          ))}
        </ul>
      </div>

      {/* Analysis */}
      <div className="border border-primary/20 bg-primary/5 rounded-lg p-4">
        <h4 className="text-xs font-semibold text-primary uppercase tracking-wider mb-2">Agent 分析</h4>
        <p className="text-sm text-foreground/80 leading-relaxed">
          {analysis || "暂无分析"}
        </p>
      </div>
    </div>
  );
}
