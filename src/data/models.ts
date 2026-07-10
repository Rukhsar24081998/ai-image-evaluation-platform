import type { Model } from "@/types";

/**
 * Models under evaluation. Identities are ONLY shown on internal dashboard /
 * leaderboard views. Participants always see blind labels: Image A / B / C.
 */
export const models: Model[] = [
  {
    id: "gpt-image-1",
    vendor: "OpenAI",
    name: "GPT Image 1",
    fullName: "OpenAI — GPT Image 1",
    color: "#2563EB",
  },
  {
    id: "gemini-2-5-flash",
    vendor: "Google",
    name: "Gemini 2.5 Flash Image",
    fullName: "Google — Gemini 2.5 Flash Image",
    color: "#7C3AED",
  },
  {
    id: "gemini-3-1-flash",
    vendor: "Google",
    name: "Gemini 3.1 Flash Image",
    fullName: "Google — Gemini 3.1 Flash Image",
    color: "#059669",
  },
];

export const getModel = (id: string): Model | undefined =>
  models.find((m) => m.id === id);
