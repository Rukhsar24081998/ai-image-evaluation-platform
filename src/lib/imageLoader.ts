import type { ImageLabel } from "@/types";

/**
 * Blind evaluation images live in `public/assets/promptN/image-{a,b,c}.png`.
 * These helpers build the public URLs so the paths are defined in one place.
 */

export const IMAGE_ASSET_BASE = "/assets";

export const IMAGE_LABELS: ImageLabel[] = ["A", "B", "C"];

export function getPromptImagePath(promptId: number, label: ImageLabel): string {
  return `${IMAGE_ASSET_BASE}/prompt${promptId}/image-${label.toLowerCase()}.png`;
}

export function buildPromptImages(
  promptId: number,
): Record<ImageLabel, string> {
  return {
    A: getPromptImagePath(promptId, "A"),
    B: getPromptImagePath(promptId, "B"),
    C: getPromptImagePath(promptId, "C"),
  };
}
