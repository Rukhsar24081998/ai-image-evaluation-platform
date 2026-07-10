import type { ImageLabel } from "@/types";
import { models } from "./models";

/**
 * Blind evaluation mapping for the public health image study.
 *
 * Maps each prompt's blind participant labels (Image A / B / C) to the real
 * model IDs used during generation. Used when importing Google Forms results
 * so scores and votes can be aggregated per model.
 *
 * Not wired into the UI yet — preparation for the real data pipeline.
 */

/** Model IDs under evaluation — derived from the canonical models list. */
export type EvaluatedModelId = (typeof models)[number]["id"];

/** Prompt IDs included in the blind evaluation study. */
export type EvaluatedPromptId = 1 | 2 | 3 | 4;

/** Per-prompt mapping from blind image label to evaluated model ID. */
export type PromptBlindMapping = Record<ImageLabel, EvaluatedModelId>;

/** Full study blind mapping keyed by prompt ID. */
export type BlindMapping = Record<EvaluatedPromptId, PromptBlindMapping>;

/** Shared slot assignment — identical across all four prompts in this study. */
const standardSlotMapping = {
  A: "gpt-image-1",
  B: "gemini-3-1-flash",
  C: "gemini-2-5-flash",
} as const satisfies PromptBlindMapping;

/**
 * Blind label → model ID for each evaluation prompt.
 *
 * Prompt 1–4: A → GPT Image 1, B → Gemini 3.1 Flash, C → Gemini 2.5 Flash.
 */
export const blindMapping: BlindMapping = {
  1: standardSlotMapping,
  2: standardSlotMapping,
  3: standardSlotMapping,
  4: standardSlotMapping,
};
