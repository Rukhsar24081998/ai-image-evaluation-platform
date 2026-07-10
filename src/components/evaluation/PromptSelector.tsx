"use client";

import { Check, EyeOff } from "lucide-react";
import { Card, CardBody } from "@/components/common/Card";
import { Badge } from "@/components/common/Badge";
import type { Prompt, PromptEvaluationState } from "@/types";

interface PromptSelectorProps {
  prompts: Prompt[];
  state: Record<number, PromptEvaluationState>;
  activePromptId: number;
  onSelect: (id: number) => void;
  progress: number;
  activePromptNumber: number;
  totalPrompts: number;
}

export function PromptSelector({
  prompts,
  state,
  activePromptId,
  onSelect,
  progress,
  activePromptNumber,
  totalPrompts,
}: PromptSelectorProps) {
  return (
    <Card>
      <CardBody className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {prompts.map((p) => {
              const active = p.id === activePromptId;
              const hasBest = state[p.id].best !== null;
              return (
                <button
                  key={p.id}
                  onClick={() => onSelect(p.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "bg-brand-600 text-white"
                      : "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  Prompt {p.id}
                  {hasBest && !active ? (
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                  ) : null}
                </button>
              );
            })}
          </div>
          <Badge variant="neutral" className="gap-1.5 self-start px-3 sm:self-auto">
            <EyeOff className="h-3.5 w-3.5" />
            Model names hidden
          </Badge>
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between text-xs font-medium text-gray-500">
            <span>
              Prompt {activePromptNumber} of {totalPrompts}
            </span>
            <span>{progress}% rated</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-gray-100">
            <div
              className="h-full rounded-full bg-brand-600 transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </CardBody>
    </Card>
  );
}
