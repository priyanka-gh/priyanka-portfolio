"use client";

// Makes a frame behave like one of her draft manga pages, not the printed book:
// - sketch in the margins in non-photo-blue pencil (mouse or pen), and
//   white it out again
// - anything marked [data-loose] isn't glued down: pick it up and move it
// It attaches to the frame it is placed in.

import { useEffect, useRef, useState } from "react";

// places that are content, not paper: no doodling on these
const NOT_PAPER =
  "a, button, input, [data-loose], .shape, .ticket, .yk, .datafile-sheet, .datafile-art, .chapter-title, .margin-note";

export function Sketchbook({ page, eraser = "white it out" }: { page: number; eraser?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const cv = canvas.current;
    const frame = cv?.parentElement;
    if (!cv || !frame) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    let drawing = false;
    let last = { x: 0, y: 0 };
    let lifted: HTMLElement | null = null;
    let grab = { x: 0, y: 0, tx: 0, ty: 0 };
    let z = 10;

    // the frame may be scaled to fit the screen; work in its own pixels
    const toFrame = (e: PointerEvent) => {
      const r = frame.getBoundingClientRect();
      const s = r.width / frame.offsetWidth || 1;
      return { s, x: (e.clientX - r.left) / s + frame.scrollLeft, y: (e.clientY - r.top) / s + frame.scrollTop };
    };

    const fitCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      const w = frame.clientWidth;
      const h = frame.scrollHeight;
      if (cv.width === Math.round(w * dpr) && cv.height === Math.round(h * dpr)) return;
      // keep what's already drawn when the page changes size
      const keep = document.createElement("canvas");
      keep.width = cv.width;
      keep.height = cv.height;
      if (cv.width && cv.height) keep.getContext("2d")?.drawImage(cv, 0, 0);
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      cv.style.width = `${w}px`;
      cv.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (keep.width && keep.height) ctx.drawImage(keep, 0, 0, keep.width / dpr, keep.height / dpr);
    };

    // a blue pencil line, the kind mangaka sketch in before inking: a main
    // stroke plus a faint, slightly offset one
    const pencil = (a: { x: number; y: number }, b: { x: number; y: number }) => {
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.strokeStyle = "rgba(70, 150, 220, 0.85)";
      ctx.lineWidth = 1.5 + Math.random() * 0.7;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
      ctx.strokeStyle = "rgba(70, 150, 220, 0.3)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(a.x + 0.9, a.y + 0.6);
      ctx.lineTo(b.x + 0.9, b.y + 0.6);
      ctx.stroke();
    };

    const down = (e: PointerEvent) => {
      // phones scroll with a finger; doodling and dragging are for mouse and pen
      if (e.pointerType === "touch" || e.button !== 0) return;
      const t = e.target as HTMLElement;
      const loose = t.closest<HTMLElement>("[data-loose]");
      if (loose && frame.contains(loose) && !t.closest("a, button")) {
        lifted = loose;
        grab = { x: e.clientX, y: e.clientY, tx: Number(loose.dataset.tx ?? 0), ty: Number(loose.dataset.ty ?? 0) };
        loose.classList.add("is-lifted");
        loose.style.zIndex = String(++z);
        e.preventDefault();
        return;
      }
      if (t.closest(NOT_PAPER)) return;
      fitCanvas();
      drawing = true;
      last = toFrame(e);
      pencil(last, { x: last.x + 0.1, y: last.y + 0.1 });
      e.preventDefault();
    };
    const move = (e: PointerEvent) => {
      if (lifted) {
        const { s } = toFrame(e);
        const tx = grab.tx + (e.clientX - grab.x) / s;
        const ty = grab.ty + (e.clientY - grab.y) / s;
        lifted.dataset.tx = String(tx);
        lifted.dataset.ty = String(ty);
        lifted.style.translate = `${tx}px ${ty}px`;
        return;
      }
      if (!drawing) return;
      const p = toFrame(e);
      pencil(last, p);
      last = p;
    };
    const up = () => {
      if (lifted) lifted.classList.remove("is-lifted");
      if (drawing) setDrawn(true);
      lifted = null;
      drawing = false;
    };

    frame.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("resize", fitCanvas);
    return () => {
      frame.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("resize", fitCanvas);
    };
  }, []);

  const rubOut = () => {
    const cv = canvas.current;
    cv?.getContext("2d")?.clearRect(0, 0, cv.width, cv.height);
    setDrawn(false);
  };

  return (
    <>
      <canvas ref={canvas} className="sb-canvas" aria-hidden="true" />
      <span className="draft-tag" aria-hidden="true">
        <span lang="ja">番外編</span> · p.{page} · <span lang="ja">下書き</span> DRAFT
      </span>
      {drawn && (
        <button type="button" className="sb-eraser" onClick={rubOut}>
          {eraser}
        </button>
      )}
    </>
  );
}
