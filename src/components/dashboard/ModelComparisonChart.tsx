"use client";

import {
  Bar,
  BarChart,
  Cell,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  AXIS_DOMAIN,
  AXIS_TICKS,
  chartTooltipStyle,
  overallComparisonData,
} from "@/lib/chartUtils";
import { formatScore } from "@/utils/format";

export function ModelComparisonChart() {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={overallComparisonData}
          layout="vertical"
          margin={{ top: 8, right: 40, bottom: 8, left: 8 }}
          barCategoryGap={22}
        >
          <XAxis
            type="number"
            domain={AXIS_DOMAIN}
            ticks={AXIS_TICKS}
            tick={{ fontSize: 12, fill: "#6b7280" }}
            axisLine={{ stroke: "#e5e7eb" }}
            tickLine={false}
          />
          <YAxis
            type="category"
            dataKey="model"
            tick={{ fontSize: 12, fill: "#374151" }}
            axisLine={false}
            tickLine={false}
            width={92}
          />
          <Tooltip
            cursor={{ fill: "#f9fafb" }}
            contentStyle={chartTooltipStyle}
            formatter={(value: number) => [formatScore(value), "Avg score"]}
            labelFormatter={(_, payload) =>
              payload?.[0]?.payload?.fullName ?? ""
            }
          />
          <Bar dataKey="averageScore" radius={[0, 6, 6, 0]} maxBarSize={34}>
            {overallComparisonData.map((entry) => (
              <Cell key={entry.model} fill={entry.color} />
            ))}
            <LabelList
              dataKey="averageScore"
              position="right"
              formatter={(v: number) => formatScore(v)}
              style={{ fontSize: 12, fill: "#111827", fontWeight: 600 }}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
