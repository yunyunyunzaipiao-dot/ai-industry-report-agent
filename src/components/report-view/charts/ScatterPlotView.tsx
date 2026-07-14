"use client";

import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ZAxis } from "recharts";
import type { ChartSpec } from "@/lib/types";
import { ChartWrapper } from "./ChartWrapper";

export function ScatterPlotView({ chart }: { chart: ChartSpec }) {
  return (
    <ChartWrapper chart={chart}>
      <ResponsiveContainer width="100%" height={250}>
        <ScatterChart margin={{ top: 10, right: 20, left: 0, bottom: 10 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis
            type="number"
            dataKey={chart.xKey || "x"}
            name={chart.xKey || "x"}
            tick={{ fontSize: 12, fill: "#6b7280" }}
            label={{ value: "x", position: "bottom", fontSize: 12 }}
          />
          <YAxis
            type="number"
            dataKey={chart.yKeys?.[0] || "y"}
            name={chart.yKeys?.[0] || "y"}
            tick={{ fontSize: 12, fill: "#6b7280" }}
          />
          <ZAxis range={[60, 200]} />
          <Tooltip
            cursor={{ strokeDasharray: "3 3" }}
            contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #e5e7eb" }}
            formatter={(value) => [value, ""]}
            labelFormatter={(_, payload) => {
              if (payload && payload.length > 0) {
                const item = payload[0].payload;
                return item.name || item[chart.nameKey || ""];
              }
              return "";
            }}
          />
          <Scatter
            data={chart.data}
            fill="#1e40af"
            fillOpacity={0.7}
          />
        </ScatterChart>
      </ResponsiveContainer>
    </ChartWrapper>
  );
}
