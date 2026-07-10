"use client";

import { IMAGE_LABELS } from "@/lib/imageLoader";
import type { ImageLabel } from "@/types";

interface BestImageSelectorProps {
  value: ImageLabel | null;
  onSelect: (label: ImageLabel) => void;
}

export function BestImageSelector({ value, onSelect }: BestImageSelectorProps) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-sm font-medium text-gray-700">
        Best image for this prompt
      </span>
      <div className="flex gap-2">
        {IMAGE_LABELS.map((label) => (
          <button
            key={label}
            onClick={() => onSelect(label)}
            className={`flex h-11 w-14 items-center justify-center rounded-lg border text-sm font-semibold transition-colors ${
              value === label
                ? "border-brand-600 bg-brand-600 text-white"
                : "border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
