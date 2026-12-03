"use client";

// The ultimate move, performed by the visitor: drag the <div> (or nudge it
// with the arrow keys) until it is centred. The CSS updates live as you go.
// Within SNAP px it locks in. Or cheat with display: grid, like everyone does.

import { type KeyboardEvent, type PointerEvent, useEffect, useRef, useState } from "react";

const START = { x: 0.17, y: 0.74 }; // where the div starts, as a fraction of the stage
const SNAP = 4; // px from dead centre that counts as centred
const CLOSE = 16;

type Mode = "loose" | "centered" | "cheated";

function comment(dist: number) {
  if (dist > 160) return "/* nope */";
  if (dist > 70) return "/* warmer */";
  if (dist > CLOSE) return "/* close?? */";
  return "/* SO close */";
}

export function CenterTheDiv() {
  const stage = useRef<HTMLDivElement>(null);
  const div = useRef<HTMLButtonElement>(null);
  const grab = useRef({ x: 0, y: 0 });
  const [pos, setPos] = useState(START);
  const [size, setSize] = useState({ w: 560, h: 315, dw: 92, dh: 58 });
  const [mode, setMode] = useState<Mode>("loose");
  const [dragging, setDragging] = useState(false);
  const [byHand, setByHand] = useState(0);

  // the stage's real (unscaled) size, for the pixel readout
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const measure = () =>
      setSize({
        w: el.offsetWidth,
        h: el.offsetHeight,
        dw: div.current?.offsetWidth ?? 92,
        dh: div.current?.offsetHeight ?? 58,
      });
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const off = { x: Math.round((pos.x - 0.5) * size.w), y: Math.round((pos.y - 0.5) * size.h) };
  const dist = Math.hypot(off.x, off.y);

  const clampPos = (x: number, y: number) => {
    const hx = size.dw / 2 / size.w;
    const hy = size.dh / 2 / size.h;
    return { x: Math.min(1 - hx, Math.max(hx, x)), y: Math.min(1 - hy, Math.max(hy, y)) };
  };

  const settle = (p: { x: number; y: number }) => {
    const d = Math.hypot((p.x - 0.5) * size.w, (p.y - 0.5) * size.h);
    if (d <= SNAP) {
      setPos({ x: 0.5, y: 0.5 });
      setMode("centered");
      setByHand((n) => n + 1);
    } else {
      setPos(p);
      setMode("loose");
    }
  };

  const onDown = (e: PointerEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    grab.current = { x: e.clientX - (r.left + r.width / 2), y: e.clientY - (r.top + r.height / 2) };
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    setMode("loose");
  };
  const onMove = (e: PointerEvent<HTMLButtonElement>) => {
    if (!dragging || !stage.current) return;
    // the frame may be scaled to fit the screen, so work in the stage's on-screen box
    const r = stage.current.getBoundingClientRect();
    setPos(clampPos((e.clientX - grab.current.x - r.left) / r.width, (e.clientY - grab.current.y - r.top) / r.height));
  };
  const onUp = () => {
    if (!dragging) return;
    setDragging(false);
    settle(pos);
  };
  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const step = e.shiftKey ? 10 : 1;
    const moves: Record<string, [number, number]> = {
      ArrowLeft: [-step, 0],
      ArrowRight: [step, 0],
      ArrowUp: [0, -step],
      ArrowDown: [0, step],
    };
    const d = moves[e.key];
    if (!d) return;
    e.preventDefault();
    e.stopPropagation(); // arrows move the div here, not the page
    settle(clampPos(pos.x + d[0] / size.w, pos.y + d[1] / size.h));
  };

  const cheat = () => {
    setPos({ x: 0.5, y: 0.5 });
    setMode("cheated");
  };
  const reset = () => {
    setPos(START);
    setMode("loose");
  };

  const sign = (n: number) => (n > 0 ? `+${n}` : String(n));
  const code =
    mode === "cheated"
      ? ".stage {\n  display: grid;\n  place-items: center;\n}\n/* one line. twenty years. */"
      : mode === "centered"
        ? ".div {\n  left: 0px;\n  top: 0px;\n}\n/* do not touch. ship it. */"
        : `.div {\n  position: relative;\n  left: ${sign(off.x)}px;\n  top: ${sign(off.y)}px;\n}\n${comment(dist)}`;

  const status =
    mode === "cheated"
      ? "display: grid did it for you. Honestly? Same."
      : mode === "centered"
        ? byHand > 1
          ? `Centred by hand. Again. (${byHand} times now. Are you okay?)`
          : "Centred. By hand. Pixel-perfect. You'd fit right in."
        : dragging
          ? dist <= CLOSE
            ? "Careful… careful…"
            : "Keep going. The designer is watching."
          : dist <= CLOSE
            ? `${Math.round(dist)}px off. A designer somewhere just felt a disturbance.`
            : "The div is not centred. Everyone is watching. Drag it.";

  const centred = mode !== "loose";

  return (
    <div className="toy">
      <div
        ref={stage}
        className={`toy-stage${dragging ? " is-dragging" : ""}`}
        data-centered={centred}
        data-mode={mode}
      >
        <button
          ref={div}
          type="button"
          className="toy-div"
          data-no-pager
          style={{ left: `${pos.x * 100}%`, top: `${pos.y * 100}%` }}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          onKeyDown={onKey}
          aria-label="The div. Drag it to the centre of the box, or use the arrow keys (Shift for bigger steps)."
          aria-describedby="toy-status"
        >
          &lt;div&gt;
        </button>
        {centred && (
          <span className="sfx toy-sfx" aria-hidden="true">
            {mode === "cheated" ? "ズルッ" : "YATTA!"}
          </span>
        )}
      </div>
      <div className="toy-side">
        <pre className="toy-code" aria-hidden="true">
          <code>{code}</code>
        </pre>
        <p className="toy-status" id="toy-status" aria-live="polite">
          {status}
        </p>
        <div className="toy-actions">
          {centred ? (
            <button type="button" className="toy-btn" onClick={reset}>
              Un-centre it (why?)
            </button>
          ) : (
            <button type="button" className="toy-btn toy-btn-ghost" onClick={cheat}>
              Cheat: display: grid
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
