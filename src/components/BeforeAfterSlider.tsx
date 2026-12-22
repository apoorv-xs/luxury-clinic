"use client";

import { useCallback, useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";

interface BeforeAfterSliderProps {
  beforeSrc: string;
  afterSrc: string;
  beforeLabel: string;
  afterLabel: string;
  alt: string;
}

export function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeLabel,
  afterLabel,
  alt
}: BeforeAfterSliderProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [percent, setPercent] = useState(50);
  const [dragging, setDragging] = useState(false);

  const update = useCallback((clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / Math.max(1, rect.width)) * 100;
    setPercent(Math.min(96, Math.max(4, raw)));
  }, []);

  const onKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPercent((p) => Math.max(4, p - 5));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setPercent((p) => Math.min(96, p + 5));
    } else if (e.key === "Home") {
      e.preventDefault();
      setPercent(4);
    } else if (e.key === "End") {
      e.preventDefault();
      setPercent(96);
    }
  };

  return (
    <div
      ref={ref}
      className="ba-slider"
      onPointerDown={(e) => {
        setDragging(true);
        e.currentTarget.setPointerCapture(e.pointerId);
        update(e.clientX);
      }}
      onPointerMove={(e) => {
        if (dragging) update(e.clientX);
      }}
      onPointerUp={() => setDragging(false)}
      onPointerCancel={() => setDragging(false)}
    >
      <img
        src={afterSrc}
        alt={`${alt}, ${afterLabel}`}
        className="ba-img"
        loading="eager"
        decoding="sync"
        fetchPriority="high"
      />
      <div className="ba-before-wrap" style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}>
        <img
          src={beforeSrc}
          alt={`${alt}, ${beforeLabel}`}
          className="ba-img"
          loading="eager"
          decoding="sync"
          fetchPriority="high"
        />
      </div>
      <span className="ba-label ba-label-left">{beforeLabel}</span>
      <span className="ba-label ba-label-right">{afterLabel}</span>
      <div className="ba-divider" style={{ left: `${percent}%` }} aria-hidden="true" />
      <button
        type="button"
        role="slider"
        aria-label="Compare clinical baseline and follow-up"
        aria-valuemin={4}
        aria-valuemax={96}
        aria-valuenow={Math.round(percent)}
        className="ba-handle"
        style={{ left: `${percent}%` }}
        onKeyDown={onKeyDown}
      >
        <MoveHorizontal size={18} aria-hidden="true" />
      </button>
    </div>
  );
}
