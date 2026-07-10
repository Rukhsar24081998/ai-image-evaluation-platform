"use client";

import { useCallback, useEffect, useId } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { IMAGE_LABELS } from "@/lib/imageLoader";
import type { ImageLabel } from "@/types";

interface EvaluationImageLightboxProps {
  images: Record<ImageLabel, string>;
  activeLabel: ImageLabel;
  onChangeLabel: (label: ImageLabel) => void;
  onClose: () => void;
}

export function EvaluationImageLightbox({
  images,
  activeLabel,
  onChangeLabel,
  onClose,
}: EvaluationImageLightboxProps) {
  const titleId = useId();
  const index = IMAGE_LABELS.indexOf(activeLabel);

  const goPrev = useCallback(() => {
    const prev = (index - 1 + IMAGE_LABELS.length) % IMAGE_LABELS.length;
    onChangeLabel(IMAGE_LABELS[prev]);
  }, [index, onChangeLabel]);

  const goNext = useCallback(() => {
    const next = (index + 1) % IMAGE_LABELS.length;
    onChangeLabel(IMAGE_LABELS[next]);
  }, [index, onChangeLabel]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        goPrev();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        goNext();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [goNext, goPrev, onClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-gray-950/85 p-4 sm:p-8"
      onClick={onClose}
    >
      {/* Stop backdrop close when interacting with the stage */}
      <div
        className="relative flex h-full w-full max-w-7xl flex-col"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-3 flex shrink-0 items-center justify-between gap-3">
          <p
            id={titleId}
            className="text-sm font-semibold tracking-wide text-white"
          >
            Image {activeLabel}
            <span className="ml-2 font-normal text-white/60">
              {index + 1} of {IMAGE_LABELS.length}
            </span>
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close image viewer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-white transition-colors hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="relative min-h-0 flex-1">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative h-full w-full">
              <Image
                key={activeLabel}
                src={images[activeLabel]}
                alt={`Blind image ${activeLabel} — full size`}
                fill
                sizes="100vw"
                className="object-contain"
                priority
              />
            </div>
          </div>

          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous image"
            className="absolute left-0 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white shadow-lg backdrop-blur transition-colors hover:bg-white/25 sm:left-2 sm:h-12 sm:w-12"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next image"
            className="absolute right-0 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white shadow-lg backdrop-blur transition-colors hover:bg-white/25 sm:right-2 sm:h-12 sm:w-12"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>

        <p className="mt-3 shrink-0 text-center text-xs text-white/50">
          Esc or click outside to close · ← → to switch images
        </p>
      </div>
    </div>,
    document.body,
  );
}
