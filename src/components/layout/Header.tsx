import Link from "next/link";

export function Header() {
  return (
    <header className="border-b border-border bg-white sticky top-0 z-50 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-white font-bold text-sm">AP</span>
            </div>
            <div>
              <span className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                AI Pulse
              </span>
              <span className="hidden sm:inline text-xs text-muted ml-2">
                行业与产品情报 Agent
              </span>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="flex items-center gap-6">
            <Link
              href="/reports"
              className="text-sm text-muted hover:text-foreground transition-colors"
            >
              历史报告
            </Link>
            <Link
              href="/configure"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-primary rounded-lg hover:bg-primary-light transition-colors"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 4.5v15m7.5-7.5h-15"
                />
              </svg>
              创建报告
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
