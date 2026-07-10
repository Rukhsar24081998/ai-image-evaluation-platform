import type {
  EvaluationSummaryRow,
  ModelScore,
  ParticipantComment,
  PromptComparisonRow,
} from "@/types";

/**
 * Aggregated results from the Google Forms evaluation run
 * (12 participants × 4 prompts × 3 images × 5 metrics).
 *
 * Blind labels were mapped via `blindMapping.ts`:
 * A → gpt-image-1, B → gemini-3-1-flash, C → gemini-2-5-flash.
 */
export const dashboardSummary = {
  participants: 12,
  models: 3,
  prompts: 4,
  ratingsCollected: 720,
} as const;

export const modelScores: ModelScore[] = [
  {
    modelId: "gemini-3-1-flash",
    averageScore: 4.31,
    overallQuality: 4.29,
    promptAdherence: 4.21,
    authenticity: 4.38,
    clarityOfMessage: 4.33,
    suitability: 4.35,
    promptWins: 4,
  },
  {
    modelId: "gemini-2-5-flash",
    averageScore: 3.81,
    overallQuality: 3.88,
    promptAdherence: 3.83,
    authenticity: 3.81,
    clarityOfMessage: 3.83,
    suitability: 3.71,
    promptWins: 0,
  },
  {
    modelId: "gpt-image-1",
    averageScore: 3.44,
    overallQuality: 3.5,
    promptAdherence: 3.44,
    authenticity: 3.56,
    clarityOfMessage: 3.48,
    suitability: 3.21,
    promptWins: 0,
  },
];

/** Model scores sorted by average score (used for ranking on the leaderboard). */
export const rankedModelScores: ModelScore[] = [...modelScores].sort(
  (a, b) => b.averageScore - a.averageScore,
);

/** Prompt-wise comparison chart data (grouped bars per prompt). */
export const promptComparisonData: PromptComparisonRow[] = [
  { prompt: "P1 · Shop scene", "GPT Image 1": 3.62, "Gemini 2.5": 4.02, "Gemini 3.1": 4.48 },
  { prompt: "P2 · Health effects", "GPT Image 1": 3.62, "Gemini 2.5": 3.5, "Gemini 3.1": 4.3 },
  { prompt: "P3 · Motivational", "GPT Image 1": 3.03, "Gemini 2.5": 3.72, "Gemini 3.1": 4.37 },
  { prompt: "P4 · COTPA warning", "GPT Image 1": 3.48, "Gemini 2.5": 4.02, "Gemini 3.1": 4.1 },
];

/**
 * Recent evaluation summary — winning blind image per prompt.
 * Prompt 4: participant votes tied 6–6; Image B (Gemini 3.1 Flash) wins on
 * higher overall average score (4.10 vs 4.02).
 */
export const evaluationSummary: EvaluationSummaryRow[] = [
  { prompt: "Prompt 1 · Roadside shop scene", winner: "Image B", votes: "11 of 12 votes", topScore: 4.48 },
  { prompt: "Prompt 2 · Health effects poster", winner: "Image B", votes: "8 of 12 votes", topScore: 4.3 },
  { prompt: "Prompt 3 · Motivational poster", winner: "Image B", votes: "10 of 12 votes", topScore: 4.37 },
  {
    prompt: "Prompt 4 · COTPA warning",
    winner: "Image B (Gemini 3.1 Flash)",
    votes: "6–6 vote tie; Image B wins on higher avg score",
    topScore: 4.1,
  },
];

/**
 * Participant comments with meaningful qualitative feedback only.
 * Low-value replies (e.g. "Details", "Looked better") were excluded.
 * Names are anonymized by CSV row order.
 */
export const participantComments: ParticipantComment[] = [
  {
    id: 1,
    participant: "Participant 02",
    prompt: "Prompt 1 · Roadside shop scene",
    comment: "Most accurate with detailing",
    image: "C",
  },
  {
    id: 2,
    participant: "Participant 08",
    prompt: "Prompt 2 · Health effects poster",
    comment: "more organic",
    image: "C",
  },
  {
    id: 3,
    participant: "Participant 08",
    prompt: "Prompt 3 · Motivational poster",
    comment: "more organic",
    image: "B",
  },
  {
    id: 4,
    participant: "Participant 08",
    prompt: "Prompt 4 · COTPA warning",
    comment: "more organic",
    image: "C",
  },
];
