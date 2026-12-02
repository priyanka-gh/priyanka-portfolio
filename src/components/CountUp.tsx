"use client";

import { useEffect, useRef, useState } from "react";

// Scales every number inside the string, so "3,000+", "36%" and "25–40 h" all work.
function at(value: string, progress: number) {
  return value.replace(/\d[\d,]*/g, (m) => {
    const n = Math.round(Number(m.replace(/,/g, "")) * progress);
    return m.includes(",") ? n.toLocaleString("en-US") : String(n);
  });
}

export function CountUp({ value, duration = 1300 }: { value: string; duration?: number }) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let armed = false;

    const io = new IntersectionObserver(
      ([entry]) => {
        // First report: if it's still below the fold, reset to zero so it can count up.
        if (!armed) {
          armed = true;
          if (!entry.isIntersecting) {
            setShown(at(value, 0));
            return;
          }
          io.disconnect();
          return;
        }
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const step = (t: number) => {
          const p = Math.min(1, (t - start) / duration);
          setShown(at(value, 1 - Math.pow(1 - p, 3)));
          if (p < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, duration]);

  return (
    <strong ref={ref} aria-label={value}>
      <span aria-hidden="true">{shown}</span>
    </strong>
  );
}
