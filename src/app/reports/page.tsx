"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import type { ReportListItem } from "@/lib/types";

export default function ReportsListPage() {
  const [reports, setReports] = useState<ReportListItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/reports")
      .then((r) => r.json())
      .then((data) => {
        setReports(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("确定删除此报告？")) return;
    await fetch(`/api/reports/${id}`, { method: "DELETE" });
    setReports((prev) => prev.filter((r) => r.id !== id));
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-foreground">历史报告</h1>
          <p className="mt-1 text-muted">查看和管理已生成的研究报告</p>
        </div>
        <Link
          href="/configure"
          className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-primary rounded-lg hover:bg-primary-light transition-colors"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          创建报告
        </Link>
      </div>

      {loading ? (
        <div className="text-muted py-12 text-center">加载中...</div>
      ) : reports.length === 0 ? (
        <div className="text-muted py-12 text-center">
          <p className="text-lg mb-2">还没有报告</p>
          <p className="text-sm">点击「创建报告」开始你的第一份研究</p>
        </div>
      ) : (
        <div className="space-y-3">
          {reports.map((report) => (
            <div
              key={report.id}
              className="border border-border rounded-lg p-5 hover:bg-surface/50 transition-colors"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <Link
                    href={`/report/${report.id}`}
                    className="text-base font-semibold text-primary hover:underline"
                  >
                    {report.config.title || "未命名报告"}
                  </Link>
                  <p className="mt-1 text-sm text-muted line-clamp-1">
                    {report.config.researchQuestion}
                  </p>
                  <div className="mt-2 flex items-center gap-4 text-xs text-muted">
                    <span>{report.config.dataMode.toUpperCase()}</span>
                    <span>{report.config.createdAt}</span>
                    <span
                      className={`px-2 py-0.5 rounded text-xs ${
                        report.status === "completed"
                          ? "bg-accent/10 text-accent"
                          : "bg-surface text-muted border border-border"
                      }`}
                    >
                      {report.status}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => handleDelete(report.id)}
                  className="shrink-0 p-2 text-muted hover:text-error transition-colors"
                  title="删除"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
