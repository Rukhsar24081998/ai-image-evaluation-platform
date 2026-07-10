"use client";

import { useState } from "react";
import Image from "next/image";
import { Check, ImageOff } from "lucide-react";
import { RatingStars } from "./RatingStars";
import { EmptyState } from "@/components/common/EmptyState";
import { LoadingSpinner } from "@/components/common/LoadingSpinner";
import { metrics } from "@/data/prompts";
import type { ImageLabel, MetricKey, Ratings } from "@/types";

interface EvaluationImageCardProps {
  label: ImageLabel;
  src: string;
  ratings: Ratings;
  onRate: (metric: MetricKey, value: number) => void;
  isBest: boolean;
  onSelectBest: () => void;
  onInspect?: () => void;
}

/** Shared image-frame height so all three cards align (ratings start at the same Y). */
const IMAGE_FRAME_HEIGHT_PX = 360;

export function EvaluationImageCard({
  label,
  src,
  ratings,
  onRate,
  isBest,
  onSelectBest,
  onInspect,
}: EvaluationImageCardProps) {
  const [imgError, setImgError] = useState(false);
  const [loaded, setLoaded] = useState(false);

  return (
    <div
      className={`flex h-full flex-col overflow-hidden rounded-xl border bg-white shadow-sm transition-colors ${
        isBest ? "border-brand-500 ring-2 ring-brand-100" : "border-gray-200"
      }`}
    >
      {/*
        Fixed-height image frame shared by every card:
        object-contain + object-center keeps the full image visible without
        crop or stretch; landscape fills width, square/portrait fills height.
      */}
      <div
        role={onInspect ? "button" : undefined}
        tabIndex={onInspect ? 0 : undefined}
        aria-label={onInspect ? `Inspect Image ${label}` : undefined}
        onClick={onInspect}
        onKeyDown={
          onInspect
            ? (event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  onInspect();
                }
              }
            : undefined
        }
        className={`relative w-full shrink-0 bg-[#F8FAFC] ${
          onInspect
            ? "cursor-zoom-in outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-inset"
            : ""
        }`}
        style={{ height: IMAGE_FRAME_HEIGHT_PX }}
      >
        {imgError ? (
          <EmptyState
            title={`Image ${label}`}
            description={src}
            icon={<ImageOff className="h-8 w-8" strokeWidth={1.5} />}
          />
        ) : (
          <>
            {!loaded ? (
              <LoadingSpinner className="absolute inset-0 m-auto" />
            ) : null}
            <Image
              src={src}
              alt={`Blind image ${label}`}
              fill
              sizes="(max-width: 1024px) 100vw, 33vw"
              className="pointer-events-none object-contain object-center p-3"
              onLoad={() => setLoaded(true)}
              onError={() => setImgError(true)}
            />
          </>
        )}
        <span className="pointer-events-none absolute left-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-lg bg-gray-900/80 text-sm font-semibold text-white backdrop-blur">
          {label}
        </span>
      </div>

      {/* Ratings */}
      <div className="flex flex-1 flex-col gap-4 p-4">
        <p className="text-sm font-semibold text-gray-900">Image {label}</p>
        <div className="space-y-4">
          {metrics.map((metric) => (
            <RatingStars
              key={metric.key}
              idPrefix={`${label}-${metric.key}`}
              label={metric.label}
              value={ratings[metric.key]}
              onChange={(v) => onRate(metric.key, v)}
              size="sm"
            />
          ))}
        </div>

        <button
          type="button"
          onClick={onSelectBest}
          className={`mt-auto inline-flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
            isBest
              ? "bg-brand-600 text-white hover:bg-brand-700"
              : "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
          }`}
        >
          {isBest ? (
            <>
              <Check className="h-4 w-4" /> Selected as best
            </>
          ) : (
            "Select as best"
          )}
        </button>
      </div>
    </div>
  );
}
