import type { ChartSpec } from "@/lib/types";

interface ChartWrapperProps {
  chart: ChartSpec;
  children: React.ReactNode;
}

export function ChartWrapper({ chart, children }: ChartWrapperProps) {
  return (
    <div className="border border-border rounded-lg p-6">
      {/* Title & description */}
      <div className="mb-4">
        <h3 className="text-base font-semibold text-foreground">{chart.title}</h3>
        {chart.description && (
          <p className="mt-1 text-sm text-muted">{chart.description}</p>
        )}
      </div>

      {/* Chart content */}
      <div className="min-h-[250px]">
        {chart.data.length === 0 ? (
          <div className="flex items-center justify-center h-[250px] text-muted text-sm">
            {chart.emptyReason || "暂无数据"}
          </div>
        ) : (
          children
        )}
      </div>

      {/* Metadata */}
      <div className="mt-4 pt-4 border-t border-border">
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
          {chart.sampleSize !== undefined && (
            <span>样本量: {chart.sampleSize}</span>
          )}
          {chart.dateRange && (chart.dateRange.start || chart.dateRange.end) && (
            <span>
              时间: {chart.dateRange.start || "?"} — {chart.dateRange.end || "?"}
            </span>
          )}
          {chart.methodology && (
            <span>口径: {chart.methodology}</span>
          )}
          {chart.unit && (
            <span>单位: {chart.unit}</span>
          )}
        </div>
        {chart.limitations && chart.limitations.length > 0 && (
          <div className="mt-2 text-xs text-warning">
            {chart.limitations.map((l, i) => (
              <span key={i}>⚠ {l}{" "}</span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
