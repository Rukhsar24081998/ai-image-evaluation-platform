import type { FilterOption } from "@/types";
import { models } from "./models";
import { metrics, prompts } from "./prompts";

/**
 * High-level evaluation metadata for the dashboard overview.
 * KPI counts come from `dashboardSummary` in evaluationResults.ts.
 */
export const evaluationMeta = {
  platformTitle: "AI Image Evaluation Platform",
  evaluation: "Public Health Awareness Campaign Evaluation",
  category: "Public Health",
  useCase: "AI-generated awareness posters for Rural India",
} as const;

// ---------------------------------------------------------------------------
// Dashboard filter options (derived from the evaluation content).
// ---------------------------------------------------------------------------

export const promptFilterOptions: FilterOption[] = [
  { value: "all", label: "All prompts" },
  ...prompts.map((p) => ({
    value: p.slug,
    label: `Prompt ${p.id} · ${p.shortTitle}`,
  })),
];

export const modelFilterOptions: FilterOption[] = [
  { value: "all", label: "All models" },
  ...models.map((m) => ({ value: m.id, label: m.fullName })),
];

export const metricFilterOptions: FilterOption[] = [
  { value: "averageScore", label: "Average score" },
  ...metrics.map((m) => ({ value: m.key, label: m.label })),
];
