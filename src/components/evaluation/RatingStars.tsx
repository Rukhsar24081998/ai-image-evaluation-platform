"use client";

import { useState } from "react";
import { Star } from "lucide-react";
import { RATING_LABELS } from "@/lib/constants";

interface RatingStarsProps {
  value: number;
  onChange: (value: number) => void;
  label: string;
  description?: string;
  size?: "sm" | "md";
  idPrefix: string;
}

export function RatingStars({
  value,
  onChange,
  label,
  description,
  size = "md",
  idPrefix,
}: RatingStarsProps) {
  const [hover, setHover] = useState(0);
  const active = hover || value;
  const starSize = size === "sm" ? "h-4 w-4" : "h-5 w-5";

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-sm font-medium text-gray-700">{label}</span>
        <span className="text-xs text-gray-400" aria-hidden="true">
          {active ? RATING_LABELS[active - 1] : "Not rated"}
        </span>
      </div>
      {description ? (
        <p className="text-xs leading-snug text-gray-400">{description}</p>
      ) : null}
      <div
        className="flex items-center gap-1"
        role="radiogroup"
        aria-label={label}
        onMouseLeave={() => setHover(0)}
      >
        {[1, 2, 3, 4, 5].map((star) => {
          const filled = star <= active;
          return (
            <button
              key={star}
              type="button"
              id={`${idPrefix}-${star}`}
              role="radio"
              aria-checked={value === star}
              aria-label={`${star} star${star > 1 ? "s" : ""} — ${RATING_LABELS[star - 1]}`}
              onMouseEnter={() => setHover(star)}
              onFocus={() => setHover(star)}
              onBlur={() => setHover(0)}
              onClick={() => onChange(star === value ? 0 : star)}
              className="rounded-md p-0.5 outline-none transition-transform hover:scale-110 focus-visible:ring-2 focus-visible:ring-brand-300"
            >
              <Star
                className={`${starSize} transition-colors ${
                  filled
                    ? "fill-amber-400 text-amber-400"
                    : "fill-transparent text-gray-300"
                }`}
                strokeWidth={1.8}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
