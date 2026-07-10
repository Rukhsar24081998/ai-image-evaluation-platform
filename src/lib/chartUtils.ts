import { getModel } from "@/data/models";
import { modelScores } from "@/data/evaluationResults";

/** Shared tooltip styling for Recharts tooltips. */
export const chartTooltipStyle = {
  borderRadius: 10,
  border: "1px solid #e5e7eb",
  fontSize: 12,
  boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
} as const;

export const AXIS_DOMAIN: [number, number] = [0, 5];
export const AXIS_TICKS = [0, 1, 2, 3, 4, 5];

/** Overall comparison chart data (average score per model, with colours). */
export const overallComparisonData = modelScores.map((s) => {
  const model = getModel(s.modelId)!;
  return {
    model: model.name,
    fullName: model.fullName,
    averageScore: s.averageScore,
    color: model.color,
  };
});

/** Series configuration for the grouped prompt-wise comparison chart. */
export const promptChartSeries = [
  { key: "GPT Image 1", color: getModel("gpt-image-1")!.color },
  { key: "Gemini 2.5", color: getModel("gemini-2-5-flash")!.color },
  { key: "Gemini 3.1", color: getModel("gemini-3-1-flash")!.color },
] as const;
