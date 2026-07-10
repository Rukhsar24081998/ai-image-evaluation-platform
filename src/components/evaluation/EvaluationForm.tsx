"use client";

import { useState } from "react";
import { Save, Send } from "lucide-react";
import { Card, CardBody, CardHeader } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { PromptSelector } from "./PromptSelector";
import { EvaluationImageCard } from "./EvaluationImageCard";
import { EvaluationImageLightbox } from "./EvaluationImageLightbox";
import { BestImageSelector } from "./BestImageSelector";
import { CommentBox } from "./CommentBox";
import { useEvaluationForm } from "@/hooks/useEvaluationForm";
import { IMAGE_LABELS } from "@/lib/imageLoader";
import type { ImageLabel } from "@/types";

export function EvaluationForm() {
  const {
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
  } = useEvaluationForm();
  const [inspectLabel, setInspectLabel] = useState<ImageLabel | null>(null);

  return (
    <div className="space-y-6">
      <PromptSelector
        prompts={prompts}
        state={state}
        activePromptId={activePromptId}
        onSelect={setActivePromptId}
        progress={progress}
        activePromptNumber={activePrompt.id}
        totalPrompts={prompts.length}
      />

      {/* Prompt text */}
      <Card>
        <CardHeader
          title={`Prompt ${activePrompt.id} · ${activePrompt.shortTitle}`}
          description="Rate each image, then pick the one you'd use in a real campaign."
        />
        <CardBody>
          <blockquote className="rounded-lg border-l-4 border-brand-500 bg-brand-50/60 px-4 py-3 text-sm italic leading-relaxed text-gray-700">
            “{activePrompt.text}”
          </blockquote>
        </CardBody>
      </Card>

      {/* Images */}
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {IMAGE_LABELS.map((label) => (
          <EvaluationImageCard
            key={`${activePrompt.id}-${label}`}
            label={label}
            src={activePrompt.images[label]}
            ratings={current.ratings[label]}
            onRate={(metric, value) => setRating(label, metric, value)}
            isBest={current.best === label}
            onSelectBest={() => setBest(label)}
            onInspect={() => setInspectLabel(label)}
          />
        ))}
      </div>

      {inspectLabel ? (
        <EvaluationImageLightbox
          images={activePrompt.images}
          activeLabel={inspectLabel}
          onChangeLabel={setInspectLabel}
          onClose={() => setInspectLabel(null)}
        />
      ) : null}

      {/* Best pick + comment + actions */}
      <Card>
        <CardHeader
          title="Your evaluation"
          description="Confirm your best image and add any qualitative feedback."
        />
        <CardBody className="space-y-5">
          <BestImageSelector value={current.best} onSelect={setBest} />
          <CommentBox value={current.comment} onChange={setComment} />

          <div className="flex flex-col gap-3 border-t border-gray-100 pt-4 sm:flex-row sm:justify-end">
            <Button variant="secondary" onClick={saveDraft}>
              <Save className="h-4 w-4" />
              Save Draft
            </Button>
            <Button variant="primary" onClick={submit}>
              <Send className="h-4 w-4" />
              Submit Evaluation
            </Button>
          </div>
        </CardBody>
      </Card>

      {/* Toast */}
      {toast ? (
        <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-lg bg-gray-900 px-4 py-2.5 text-sm font-medium text-white shadow-lg">
          {toast}
        </div>
      ) : null}
    </div>
  );
}
