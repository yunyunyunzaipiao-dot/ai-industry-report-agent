export function Footer() {
  return (
    <footer className="border-t border-border bg-surface no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4 text-sm text-muted">
            <span>AI Pulse — AI 行业与产品情报 Agent</span>
            <span className="hidden sm:inline">|</span>
            <span className="inline-flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-accent"></span>
              Demo 模式
            </span>
          </div>
          <div className="text-xs text-muted">
            本报告使用模拟数据，仅供展示产品流程
          </div>
        </div>
      </div>
    </footer>
  );
}
