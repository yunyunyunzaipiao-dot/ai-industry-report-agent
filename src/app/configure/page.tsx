"use client";

import { useState } from "react";
import { ReportConfigForm } from "@/components/report-config/ReportConfigForm";

export default function ConfigurePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">创建研究报告</h1>
        <p className="mt-2 text-muted">
          配置研究参数，Agent 将按照 7 个阶段执行并生成完整报告。
        </p>
      </div>

      <ReportConfigForm />
    </div>
  );
}
