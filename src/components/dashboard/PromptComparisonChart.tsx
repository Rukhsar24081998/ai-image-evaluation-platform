"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { promptComparisonData } from "@/data/evaluationResults";
import {
  AXIS_DOMAIN,
  AXIS_TICKS,
  chartTooltipStyle,
  promptChartSeries,
} from "@/lib/chartUtils";

export function PromptComparisonChart() {
  return (
    <div className="h-80 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={promptComparisonData}
          margin={{ top: 8, right: 8, bottom: 8, left: -16 }}
          barCategoryGap={20}
          barGap={4}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
          <XAxis
            dataKey="prompt"
            tick={{ fontSize: 11, fill: "#6b7280" }}
            axisLine={{ stroke: "#e5e7eb" }}
            tickLine={false}
            interval={0}
          />
          <YAxis
            domain={AXIS_DOMAIN}
            ticks={AXIS_TICKS}
            tick={{ fontSize: 12, fill: "#6b7280" }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip cursor={{ fill: "#f9fafb" }} contentStyle={chartTooltipStyle} />
          <Legend
            wrapperStyle={{ fontSize: 12, paddingTop: 8 }}
            iconType="circle"
            iconSize={9}
          />
          {promptChartSeries.map((series) => (
            <Bar
              key={series.key}
              dataKey={series.key}
              fill={series.color}
              radius={[4, 4, 0, 0]}
              maxBarSize={26}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
