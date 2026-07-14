"use client";

import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ZAxis, ReferenceLine } from "recharts";
import type { ChartSpec } from "@/lib/types";
import { ChartWrapper } from "./ChartWrapper";

export function QuadrantScatterView({ chart }: { chart: ChartSpec }) {
  // Calculate midpoints for quadrant reference lines
  const xValues = chart.data.map((d) => Number(d[chart.xKey || "x"] ?? 0));
  const yValues = chart.data.map((d) => Number(d[chart.yKeys?.[0] || "y"] ?? 0));
  const xMid = (Math.min(...xValues) + Math.max(...xValues)) / 2;
  const yMid = (Math.min(...yValues) + Math.max(...yValues)) / 2;

  // Determine quadrant color for each point
  const getQuadrantColor = (x: number, y: number): string => {
    if (x >= xMid && y >= yMid) return "#dc2626"; // Q1: high freq + high severity
    if (x < xMid && y >= yMid) return "#d97706";  // Q2: low freq + high severity
    if (x < xMid && y < yMid) return "#9ca3af";   // Q3: low freq + low severity
    return "#1e40af";                              // Q4: high freq + low severity
  };

  const dataWithColor = chart.data.map((d) => ({
    ...d,
    fill: getQuadrantColor(
      Number(d[chart.xKey || "x"] ?? 0),
      Number(d[chart.yKeys?.[0] || "y"] ?? 0)
    ),
  }));

  return (
    <ChartWrapper chart={chart}>
      <ResponsiveContainer width="100%" height={300}>
        <ScatterChart margin={{ top: 20, right: 20, left: 10, bottom: 20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis
            type="number"
            dataKey={chart.xKey || "x"}
            domain={[0, Math.max(...xValues) * 1.1]}
            tick={{ fontSize: 11, fill: "#6b7280" }}
            label={{ value: `← 频率 →`, position: "bottom", fontSize: 11, fill: "#6b7280", offset: 0 }}
          />
          <YAxis
            type="number"
            dataKey={chart.yKeys?.[0] || "y"}
            domain={[0, Math.max(...yValues) * 1.1]}
            tick={{ fontSize: 11, fill: "#6b7280" }}
            label={{ value: "严重性 →", angle: -90, position: "insideLeft", fontSize: 11, fill: "#6b7280", offset: 5 }}
          />
          <ZAxis range={[80, 200]} />
          <Tooltip
            cursor={{ strokeDasharray: "3 3" }}
            contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #e5e7eb" }}
            labelFormatter={(_, payload) => {
              if (payload && payload.length > 0) {
                const item = payload[0].payload;
                return item.name || item[chart.nameKey || ""];
              }
              return "";
            }}
          />
          {/* Quadrant reference lines */}
          <ReferenceLine x={xMid} stroke="#9ca3af" strokeDasharray="4 4" strokeWidth={1} />
          <ReferenceLine y={yMid} stroke="#9ca3af" strokeDasharray="4 4" strokeWidth={1} />
          {/* Quadrant labels */}
          <Scatter data={dataWithColor} fill="#1e40af">
            {dataWithColor.map((entry, index) => (
              <Scatter key={index} data={[entry]} fill={entry.fill} fillOpacity={0.8} />
            ))}
          </Scatter>
        </ScatterChart>
      </ResponsiveContainer>
    </ChartWrapper>
  );
}
