"use client";

// One frame at a time, like reading a manga: the current frame is swept away
// by the next. Turn pages with arrow keys, Space/PageDown, the wheel or
// trackpad, a swipe, the ‹ › controls, or the chapter links. Each frame keeps
// its own #hash so links and the back button land on the right page.

import { type ReactNode, useCallback, useEffect, useRef, useState } from "react";

type Frame = { id: string; chapter: string; label: string };

const TURN_MS = 760;
// a page-flip sound effect, the way manga letters it
const FLIP_SFX = ["ペラッ", "パラッ", "ペラ"];

export function Pager({ frames, children }: { frames: Frame[]; children: ReactNode }) {
  const root = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const [turn, setTurn] = useState(0); // bumps on every turn, to replay the flash
  const busy = useRef(false);
  const current = useRef(0);

  const show = useCallback(
    (to: number, opts: { instant?: boolean } = {}) => {
      const el = root.current;
      const from = current.current;
      if (!el || to < 0 || to >= frames.length) return;
      if (to === from && !opts.instant) return;
      if (busy.current && !opts.instant) return;
      const nodes = [...el.querySelectorAll<HTMLElement>(":scope > .frame")];
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const dir = to > from ? "next" : "prev";

      nodes.forEach((n, i) => {
        n.classList.remove("is-active", "is-leaving", "is-entering", "dir-next", "dir-prev");
        n.toggleAttribute("inert", i !== to);
        n.setAttribute("aria-hidden", String(i !== to));
      });
      const next = nodes[to];
      next.classList.add("is-active");
      next.scrollTop = 0;

      if (!opts.instant && !reduce && from !== to) {
        busy.current = true;
        const prev = nodes[from];
        prev.classList.add("is-leaving", `dir-${dir}`);
        next.classList.add("is-entering", `dir-${dir}`);
        setTurn((t) => t + 1);
        window.setTimeout(() => {
          prev.classList.remove("is-leaving", `dir-${dir}`);
          next.classList.remove("is-entering", `dir-${dir}`);
          busy.current = false;
        }, TURN_MS);
      }

      current.current = to;
      setIndex(to);
      const f = frames[to];
      document.documentElement.style.setProperty("--progress", String(to / (frames.length - 1)));
      document.querySelectorAll<HTMLAnchorElement>(".topbar-links a").forEach((a) => {
        a.toggleAttribute("aria-current", a.getAttribute("href") === `#${f.chapter}`);
      });
      if (location.hash !== `#${f.id}`) history.replaceState(null, "", `#${f.id}`);
    },
    [frames],
  );

  const go = useCallback((delta: number) => show(current.current + delta), [show]);

  // start on the frame named in the URL; follow in-page links to other frames
  useEffect(() => {
    const fromHash = () => {
      const id = location.hash.slice(1);
      const i = frames.findIndex((f) => f.id === id);
      return i < 0 ? 0 : i;
    };
    show(fromHash(), { instant: true });
    const onHash = () => show(fromHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [frames, show]);

  // keyboard
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest("input, textarea, select, [contenteditable]")) return;
      const onControl = t.closest("button, a");
      if (["ArrowRight", "ArrowDown", "PageDown"].includes(e.key) || (e.key === " " && !onControl && !e.shiftKey)) {
        e.preventDefault();
        go(1);
      } else if (["ArrowLeft", "ArrowUp", "PageUp"].includes(e.key) || (e.key === " " && !onControl && e.shiftKey)) {
        e.preventDefault();
        go(-1);
      } else if (e.key === "Home") {
        e.preventDefault();
        show(0);
      } else if (e.key === "End") {
        e.preventDefault();
        show(frames.length - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [frames.length, go, show]);

  // wheel and trackpad: a frame that scrolls (small screens) scrolls first,
  // and only turns the page once you push past its edge
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let acc = 0;
    let last = 0;
    const onWheel = (e: WheelEvent) => {
      const frame = (e.target as HTMLElement).closest<HTMLElement>(".frame");
      const delta = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (frame) {
        const atTop = frame.scrollTop <= 0;
        const atEnd = frame.scrollTop + frame.clientHeight >= frame.scrollHeight - 2;
        if ((delta > 0 && !atEnd) || (delta < 0 && !atTop)) return; // let it scroll
      }
      e.preventDefault();
      const now = performance.now();
      if (now - last > 180) acc = 0; // a new gesture
      last = now;
      acc += delta;
      if (busy.current) return;
      if (Math.abs(acc) > 60) {
        go(acc > 0 ? 1 : -1);
        acc = 0;
      }
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [go]);

  // touch: swipe left/right to turn; up/down turns only past a frame's edge
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let x = 0;
    let y = 0;
    let startTop = 0;
    let frame: HTMLElement | null = null;
    const start = (e: TouchEvent) => {
      x = e.touches[0].clientX;
      y = e.touches[0].clientY;
      frame = (e.target as HTMLElement).closest(".frame");
      startTop = frame?.scrollTop ?? 0;
    };
    const end = (e: TouchEvent) => {
      const dx = e.changedTouches[0].clientX - x;
      const dy = e.changedTouches[0].clientY - y;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.3) return go(dx < 0 ? 1 : -1);
      if (Math.abs(dy) > 80 && frame) {
        const atTop = startTop <= 0;
        const atEnd = startTop + frame.clientHeight >= frame.scrollHeight - 2;
        if (dy < 0 && atEnd) go(1);
        if (dy > 0 && atTop) go(-1);
      }
    };
    el.addEventListener("touchstart", start, { passive: true });
    el.addEventListener("touchend", end, { passive: true });
    return () => {
      el.removeEventListener("touchstart", start);
      el.removeEventListener("touchend", end);
    };
  }, [go]);

  const f = frames[index];
  return (
    <>
      <main className="book frames" id="main" ref={root} aria-roledescription="manga" aria-live="polite">
        {children}
        {turn > 0 && (
          <div className="turn-flash" key={turn} aria-hidden="true">
            <span lang="ja">{FLIP_SFX[turn % FLIP_SFX.length]}</span>
          </div>
        )}
      </main>
      <nav className="pager" aria-label="Pages">
        <button type="button" className="pager-btn" onClick={() => go(-1)} disabled={index === 0} aria-label="Previous page">
          ‹
        </button>
        <span className="pager-count">
          <span className="pager-label">{f.label}</span>
          <span className="pager-num">
            p. {index + 1} / {frames.length}
          </span>
        </span>
        <button
          type="button"
          className="pager-btn"
          onClick={() => go(1)}
          disabled={index === frames.length - 1}
          aria-label="Next page"
        >
          ›
        </button>
      </nav>
      {index === 0 && (
        <p className="pager-hint" aria-hidden="true">
          Turn the page: arrow keys, scroll or swipe
        </p>
      )}
    </>
  );
}
