"use client";

import { useState, type KeyboardEvent, type ReactNode } from "react";

type Props = { items: ReactNode[]; label: string; maxWidth: number };

/** Minimal accessible carousel: prev/next buttons, dot navigation, arrow keys. */
export default function Carousel({ items, label, maxWidth }: Props) {
  const [index, setIndex] = useState(0);
  const count = items.length;
  const go = (n: number) => setIndex(((n % count) + count) % count);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") go(index - 1);
    if (e.key === "ArrowRight") go(index + 1);
  };

  return (
    <div className="carousel" role="region" aria-roledescription="carousel" aria-label={label} onKeyDown={onKeyDown}>
      <div className="carousel-stage">
        <div style={{ width: "100%", maxWidth }} aria-live="polite">
          {items.map((item, i) => (
            <div
              key={i}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}`}
              hidden={i !== index}
            >
              {item}
            </div>
          ))}
        </div>
      </div>
      <div className="carousel-controls">
        <button type="button" className="carousel-btn" onClick={() => go(index - 1)} aria-label="Previous slide">
          ← Prev
        </button>
        <div className="carousel-dots">
          {items.map((_, i) => (
            <button
              key={i}
              type="button"
              className="carousel-dot"
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === index ? "true" : undefined}
              onClick={() => go(i)}
            />
          ))}
        </div>
        <button type="button" className="carousel-btn" onClick={() => go(index + 1)} aria-label="Next slide">
          Next →
        </button>
      </div>
    </div>
  );
}
