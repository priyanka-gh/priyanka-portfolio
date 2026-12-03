"use client";

// A mandala, drawn in code: rings of petals, dots and scallops that ink
// themselves in one ring at a time, then turn slowly. Tap to recolour.

import { type CSSProperties, useMemo, useState } from "react";

const PALETTES = [
  { a: "var(--seal)", b: "var(--paper)", c: "var(--ink)" },
  { a: "var(--ink)", b: "var(--seal)", c: "var(--paper)" },
  { a: "var(--paper)", b: "var(--ink)", c: "var(--seal)" },
];

const around = (n: number, r: number) =>
  Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    // rounded: the server's and the browser's trig can differ in the last
    // digit, which would break hydration
    const round = (v: number) => Math.round(v * 100) / 100;
    return { x: round(Math.cos(a) * r), y: round(Math.sin(a) * r), deg: round((i / n) * 360) };
  });

export function Mandala() {
  const [p, setP] = useState(0);
  const c = PALETTES[p];
  const rings = useMemo(
    () => ({
      seeds: around(8, 30),
      inner: around(8, 52),
      mid: around(12, 92),
      beads: around(16, 128),
      scallops: around(24, 156),
      dots: around(36, 181),
    }),
    [],
  );
  const ring = (i: number) => ({ "--ring": i }) as CSSProperties;

  return (
    <button
      type="button"
      className="mandala"
      onClick={() => setP((n) => (n + 1) % PALETTES.length)}
      aria-label="A mandala drawn in code. Click to recolour it."
    >
      <svg viewBox="-200 -200 400 400" aria-hidden="true">
        <g className="mandala-spin" stroke="var(--ink)" strokeWidth="2" strokeLinejoin="round">
          <circle r="194" fill="none" strokeDasharray="3 7" style={ring(6)} pathLength={1} className="ink-in" />
          {rings.dots.map((d, i) => (
            <circle key={`d${i}`} cx={d.x} cy={d.y} r="3.2" fill={i % 2 ? c.a : c.c} style={ring(6)} className="pop-in" />
          ))}
          {rings.scallops.map((d, i) => (
            <path
              key={`s${i}`}
              d="M -20 0 Q 0 -26 20 0"
              transform={`rotate(${d.deg + 90}) translate(0 -156) rotate(180)`}
              fill="none"
              pathLength={1}
              className="ink-in"
              style={ring(5)}
            />
          ))}
          <circle r="140" fill="none" pathLength={1} className="ink-in" style={ring(4)} />
          {rings.beads.map((d, i) => (
            <circle key={`b${i}`} cx={d.x} cy={d.y} r="9" fill={i % 2 ? c.b : c.a} pathLength={1} className="ink-in" style={ring(4)} />
          ))}
          <circle r="112" fill="none" pathLength={1} className="ink-in" style={ring(3)} />
          {rings.mid.map((d, i) => (
            <path
              key={`m${i}`}
              d="M 0 -64 C 16 -82, 16 -104, 0 -118 C -16 -104, -16 -82, 0 -64 Z"
              transform={`rotate(${d.deg})`}
              fill={i % 2 ? c.a : c.b}
              pathLength={1}
              className="ink-in"
              style={ring(3)}
            />
          ))}
          <circle r="62" fill={c.b} pathLength={1} className="ink-in" style={ring(2)} />
          {rings.inner.map((d, i) => (
            <path
              key={`i${i}`}
              d="M 0 -20 C 12 -32, 12 -46, 0 -58 C -12 -46, -12 -32, 0 -20 Z"
              transform={`rotate(${d.deg + 22.5})`}
              fill={c.a}
              pathLength={1}
              className="ink-in"
              style={ring(2)}
            />
          ))}
          {rings.seeds.map((d, i) => (
            <circle key={`e${i}`} cx={d.x} cy={d.y} r="4" fill={c.c} className="pop-in" style={ring(1)} />
          ))}
          <circle r="16" fill={c.a} pathLength={1} className="ink-in" style={ring(0)} />
          <circle r="6" fill={c.c} className="pop-in" style={ring(0)} />
        </g>
      </svg>
      <span className="mandala-hint" aria-hidden="true">
        tap to recolour
      </span>
    </button>
  );
}
