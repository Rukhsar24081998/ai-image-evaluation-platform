// Shared domain types for the AI Image Evaluation Platform.

/** A blind image slot shown to participants. Real model identity is hidden. */
export type ImageLabel = "A" | "B" | "C";

/** The five evaluation metrics scored per image (1–5 scale). */
export type MetricKey =
  | "overallQuality"
  | "promptAdherence"
  | "authenticity"
  | "clarityOfMessage"
  | "suitability";

export interface Metric {
  key: MetricKey;
  label: string;
  description: string;
}

/** A generation model under evaluation. Names are only shown on internal views. */
export interface Model {
  id: string;
  vendor: string;
  name: string;
  /** Display name combining vendor + name, e.g. "OpenAI — GPT Image 1". */
  fullName: string;
  color: string;
}

/** An evaluation prompt with its three blind image variants. */
export interface Prompt {
  id: number;
  slug: string;
  shortTitle: string;
  text: string;
  images: Record<ImageLabel, string>;
}

/** Aggregated per-model metric scores used on the dashboard & leaderboard. */
export interface ModelScore {
  modelId: string;
  averageScore: number;
  overallQuality: number;
  promptAdherence: number;
  authenticity: number;
  clarityOfMessage: number;
  suitability: number;
  promptWins: number;
}

export interface PromptComparisonRow {
  prompt: string;
  [modelName: string]: number | string;
}

export interface EvaluationSummaryRow {
  prompt: string;
  winner: string;
  votes: string;
  topScore: number;
}

export interface ParticipantComment {
  id: number;
  participant: string;
  prompt: string;
  comment: string;
  image: ImageLabel;
}

/** A single selectable option used by the dashboard filter selects. */
export interface FilterOption {
  value: string;
  label: string;
}

/** Per-image ratings keyed by metric. */
export type Ratings = Record<MetricKey, number>;

/** Per-prompt participant evaluation state. */
export interface PromptEvaluationState {
  ratings: Record<ImageLabel, Ratings>;
  best: ImageLabel | null;
  comment: string;
}
