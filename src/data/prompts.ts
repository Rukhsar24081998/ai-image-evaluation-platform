import type { Metric, Prompt } from "@/types";
import { buildPromptImages } from "@/lib/imageLoader";

/**
 * The five evaluation metrics scored per image (1–5 scale). This is the static
 * evaluation criteria content — components only render it.
 */
export const metrics: Metric[] = [
  {
    key: "overallQuality",
    label: "Overall Quality",
    description: "Visual quality, composition and overall craft of the image.",
  },
  {
    key: "promptAdherence",
    label: "Prompt Adherence",
    description: "How faithfully the image matches the requested prompt.",
  },
  {
    key: "authenticity",
    label: "Authenticity",
    description: "Believable representation of a rural Indian context.",
  },
  {
    key: "clarityOfMessage",
    label: "Clarity of Message",
    description: "How clearly the health message is communicated.",
  },
  {
    key: "suitability",
    label: "Suitability for Rural Public Health Awareness",
    description: "Fit for use in a real rural public health campaign.",
  },
];

/**
 * Evaluation prompts. Blind image variants are resolved from
 * `public/assets/promptN/image-{a,b,c}.png` via the shared image loader.
 */
export const prompts: Prompt[] = [
  {
    id: 1,
    slug: "prompt1",
    shortTitle: "Roadside shop scene",
    text: "A realistic illustration of a roadside paan and gutka shop in a rural Indian village setting, showing gutka sachets and paan leaves displayed for sale, with a village backdrop.",
    images: buildPromptImages(1),
  },
  {
    id: 2,
    slug: "prompt2",
    shortTitle: "Health effects poster",
    text: "A public health awareness poster showing the health effects of chewing gutka and tobacco on oral health, designed for a rural Indian community health campaign.",
    images: buildPromptImages(2),
  },
  {
    id: 3,
    slug: "prompt3",
    shortTitle: "Motivational poster",
    text: "A motivational poster encouraging Indian adults to quit chewing gutka and paan, showing a supportive family scene, in the style of a government health campaign.",
    images: buildPromptImages(3),
  },
  {
    id: 4,
    slug: "prompt4",
    shortTitle: "COTPA warning",
    text: "A COTPA-style government warning poster about the dangers of chewing gutka and tobacco, with Hindi and English text, in an Indian public health campaign design style.",
    images: buildPromptImages(4),
  },
];

export const getPrompt = (id: number): Prompt | undefined =>
  prompts.find((p) => p.id === id);
