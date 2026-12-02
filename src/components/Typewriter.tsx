"use client";

import { useEffect, useRef, useState } from "react";

// Types each line, holds it, deletes it, moves to the next. Starts when scrolled
// into view; with reduced motion it just shows the first line.
export function Typewriter({ lines }: { lines: string[] }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [text, setText] = useState(lines[0]);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let line = 0;
    let char = 0;
    let deleting = false;
    let timer: number | undefined;

    const tick = () => {
      const full = lines[line];
      if (!deleting) {
        char += 1;
        setText(full.slice(0, char));
        if (char === full.length) {
          deleting = true;
          timer = window.setTimeout(tick, 2400);
          return;
        }
        timer = window.setTimeout(tick, 45 + Math.random() * 70);
      } else {
        char -= 1;
        setText(full.slice(0, char));
        if (char === 0) {
          deleting = false;
          line = (line + 1) % lines.length;
          timer = window.setTimeout(tick, 450);
          return;
        }
        timer = window.setTimeout(tick, 22);
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        setText("");
        timer = window.setTimeout(tick, 350);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearTimeout(timer);
    };
  }, [lines]);

  return (
    <span ref={ref} className="typewriter">
      {text}
      <span className="caret" aria-hidden="true" />
    </span>
  );
}
