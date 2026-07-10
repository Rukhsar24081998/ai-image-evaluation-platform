"use client";

import { useCallback, useMemo, useState } from "react";
import { metrics, prompts } from "@/data/prompts";
import { IMAGE_LABELS } from "@/lib/imageLoader";
import type {
  ImageLabel,
  MetricKey,
  PromptEvaluationState,
  Ratings,
} from "@/types";

const emptyRatings = (): Ratings =>
  metrics.reduce((acc, m) => {
    acc[m.key] = 0;
    return acc;
  }, {} as Ratings);

const createInitialState = (): Record<number, PromptEvaluationState> =>
  prompts.reduce(
    (acc, p) => {
      acc[p.id] = {
        ratings: { A: emptyRatings(), B: emptyRatings(), C: emptyRatings() },
        best: null,
        comment: "",
      };
      return acc;
    },
    {} as Record<number, PromptEvaluationState>,
  );

/**
 * Encapsulates all participant evaluation state: per-prompt ratings, best-image
 * selection, comments, progress, toast messages and navigation. Keeps the
 * `EvaluationForm` component focused purely on rendering.
 */
export function useEvaluationForm() {
  const [activePromptId, setActivePromptId] = useState(prompts[0].id);
  const [state, setState] =
    useState<Record<number, PromptEvaluationState>>(createInitialState);
  const [toast, setToast] = useState<string | null>(null);

  const activePrompt = useMemo(
    () => prompts.find((p) => p.id === activePromptId)!,
    [activePromptId],
  );
  const current = state[activePromptId];
  const promptIndex = prompts.findIndex((p) => p.id === activePromptId);

  const ratedFields = IMAGE_LABELS.reduce(
    (sum, label) =>
      sum +
      metrics.reduce((s, m) => s + (current.ratings[label][m.key] ? 1 : 0), 0),
    0,
  );
  const progress = Math.round(
    (ratedFields / (metrics.length * IMAGE_LABELS.length)) * 100,
  );

  const setRating = useCallback(
    (label: ImageLabel, metric: MetricKey, value: number) => {
      setState((prev) => ({
        ...prev,
        [activePromptId]: {
          ...prev[activePromptId],
          ratings: {
            ...prev[activePromptId].ratings,
            [label]: { ...prev[activePromptId].ratings[label], [metric]: value },
          },
        },
      }));
    },
    [activePromptId],
  );

  const setBest = useCallback(
    (label: ImageLabel) => {
      setState((prev) => ({
        ...prev,
        [activePromptId]: {
          ...prev[activePromptId],
          best: prev[activePromptId].best === label ? null : label,
        },
      }));
    },
    [activePromptId],
  );

  const setComment = useCallback(
    (comment: string) => {
      setState((prev) => ({
        ...prev,
        [activePromptId]: { ...prev[activePromptId], comment },
      }));
    },
    [activePromptId],
  );

  const showToast = useCallback((message: string) => {
    setToast(message);
    setTimeout(() => setToast(null), 2400);
  }, []);

  const saveDraft = useCallback(() => showToast("Draft saved"), [showToast]);

  const submit = useCallback(() => {
    if (promptIndex < prompts.length - 1) {
      showToast(`Prompt ${activePrompt.id} submitted — moving to next`);
      setActivePromptId(prompts[promptIndex + 1].id);
    } else {
      showToast("All evaluations submitted. Thank you!");
    }
  }, [activePrompt.id, promptIndex, showToast]);

  return {
    prompts,
    state,
    activePrompt,
    activePromptId,
    setActivePromptId,
    current,
    progress,
    setRating,
    setBest,
    setComment,
    saveDraft,
    submit,
    toast,
  };
}
