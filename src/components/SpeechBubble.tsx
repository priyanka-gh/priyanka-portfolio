"use client";

import { useEffect, useState } from "react";

// Cycles through lines on its own (paused on hover/focus, off for reduced motion),
// and on click.
export function SpeechBubble({ lines, interval = 4500 }: { lines: string[]; interval?: number }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setI((n) => (n + 1) % lines.length), interval);
    return () => window.clearInterval(id);
  }, [paused, interval, lines.length]);

  return (
    <button
      type="button"
      className="bubble"
      onClick={() => setI((n) => (n + 1) % lines.length)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      aria-label={`${lines[i]} (show the next line)`}
    >
      <span key={i} className="bubble-text">
        {lines[i]}
      </span>
      <span className="bubble-hint" aria-hidden="true">
        {i + 1}/{lines.length} tap for more
      </span>
    </button>
  );
}
