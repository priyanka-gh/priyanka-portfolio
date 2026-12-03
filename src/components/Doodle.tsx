import type { CSSProperties } from "react";

// Small pen doodles for the hobby panels. Every stroke has pathLength=1 so CSS
// can ink it in with one dash animation, whatever its real length.
const d = (i: number) => ({ "--d": i }) as CSSProperties;

const drawing = (
  <>
    {/* the famous perfect circle, and the squiggle that came after */}
    <circle cx="52" cy="58" r="34" pathLength={1} className="ink-in" style={d(0)} />
    <path d="M100 86 C 118 40, 132 96, 148 58 S 170 30, 178 52" pathLength={1} className="ink-in" style={d(1)} />
    <path
      d="M178 52 l 10 -26 l 8 3 l -10 26 z M 188 26 l 3 -8 l 8 3 l -3 8"
      pathLength={1}
      className="ink-in fill-seal"
      style={d(2)}
    />
    <text x="52" y="110" textAnchor="middle" className="doodle-label pop-in" style={d(2)}>
      perfect.
    </text>
  </>
);

const painting = (
  <>
    <path
      d="M40 40 c 14 -16 34 -6 30 10 c 14 0 16 22 0 24 c 4 16 -18 22 -26 8 c -14 10 -30 -6 -18 -18 c -14 -8 -2 -30 14 -24 z"
      pathLength={1}
      className="ink-in fill-seal"
      style={d(0)}
    />
    <circle cx="96" cy="30" r="6" pathLength={1} className="ink-in fill-seal" style={d(1)} />
    <circle cx="86" cy="94" r="4" pathLength={1} className="ink-in fill-seal" style={d(1)} />
    <path
      d="M112 96 C 132 70, 150 62, 176 40"
      pathLength={1}
      className="ink-in"
      style={{ ...d(1), strokeWidth: 9, strokeLinecap: "round" }}
    />
    <path d="M176 40 l 14 -14 l 8 8 l -14 14 z" pathLength={1} className="ink-in fill-ink" style={d(2)} />
  </>
);

const rosette = (
  <>
    {Array.from({ length: 8 }, (_, i) => (
      <path
        key={i}
        d="M0 -8 C 10 -18, 10 -34, 0 -44 C -10 -34, -10 -18, 0 -8 Z"
        transform={`translate(100 60) rotate(${i * 45})`}
        pathLength={1}
        className={`ink-in${i % 2 ? " fill-seal" : ""}`}
        style={d(i / 4)}
      />
    ))}
    <circle cx="100" cy="60" r="7" pathLength={1} className="ink-in fill-ink" style={d(2)} />
    <circle cx="100" cy="60" r="52" pathLength={1} className="ink-in" style={{ ...d(2), strokeDasharray: "0.02 0.03" }} />
  </>
);

const travel = (
  <>
    <path d="M24 92 C 60 20, 130 20, 172 58" className="doodle-route pop-in" style={d(0)} />
    {/* map pins */}
    <path d="M24 92 c -10 -12 -10 -26 0 -26 c 10 0 10 14 0 26 z" pathLength={1} className="ink-in fill-ink" style={d(0)} />
    <path
      d="M172 58 c -10 -12 -10 -26 0 -26 c 10 0 10 14 0 26 z"
      pathLength={1}
      className="ink-in fill-seal"
      style={d(1)}
    />
    <g transform="translate(92 37) rotate(-4)">
      <g className="doodle-plane pop-in" style={d(1.5)}>
      <path d="M0 -4 L 16 0 L 0 4 L 3 0 Z M 6 -1 l -4 -9 l 4 0 l 5 9 M 6 1 l -4 9 l 4 0 l 5 -9" className="fill-ink" />
      </g>
    </g>
  </>
);

const DOODLES = [drawing, painting, rosette, travel];

export function Doodle({ i }: { i: number }) {
  return (
    <svg className="doodle" viewBox="0 0 210 120" aria-hidden="true">
      <g fill="none" stroke="var(--ink)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        {DOODLES[i % DOODLES.length]}
      </g>
    </svg>
  );
}
