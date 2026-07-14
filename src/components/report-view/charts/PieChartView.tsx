"use client";

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";
import type { ChartSpec } from "@/lib/types";
import { ChartWrapper } from "./ChartWrapper";

const COLORS = ["#059669", "#6b7280", "#dc2626", "#1e40af", "#d97706", "#7c3aed"];

export function PieChartView({ chart }: { chart: ChartSpec }) {
  const data = chart.data.map((item) => ({
    name: String(item[chart.nameKey || "label"] ?? ""),
    value: Number(item[chart.valueKey || "value"] ?? 0),
  }));

  return (
    <ChartWrapper chart={chart}>
      <ResponsiveContainer width="100%" height={250}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={90}
            label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`}
            labelLine={false}
          >
            {data.map((_, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #e5e7eb" }} />
          <Legend wrapperStyle={{ fontSize: 12 }} />
        </PieChart>
      </ResponsiveContainer>
    </ChartWrapper>
  );
}
