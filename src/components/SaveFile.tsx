"use client";

// The character data file, from another world: a retro RPG status screen.
// Menu tabs (click, or arrow keys once focused) and a dialogue box that
// types itself out and advances on click.

import { type CSSProperties, type KeyboardEvent, useEffect, useRef, useState } from "react";
import { Mandala } from "@/components/Mandala";
import { saveFile } from "@/content";

const TABS = ["STATUS", "ITEMS", "SKILLS", "WEAKNESS"] as const;
type Tab = (typeof TABS)[number];

function Cells({ value }: { value: number }) {
  return (
    <span className="sv-cells" aria-hidden="true">
      {Array.from({ length: 10 }, (_, i) => (
        <span key={i} className={i < value ? "on" : ""} style={{ "--c": i } as CSSProperties} />
      ))}
      {value > 10 && <span className="on over" style={{ "--c": 10 } as CSSProperties} />}
    </span>
  );
}

function Dialogue() {
  const lines = saveFile.dialogue;
  const [n, setN] = useState(0);
  const [shown, setShown] = useState(lines[0].line.length);
  const box = useRef<HTMLButtonElement>(null);
  const line = lines[n % lines.length];
  const done = shown >= line.line.length;

  const advance = () => {
    setN((x) => x + 1);
    setShown(0);
  };

  // type the current line out, then move on by itself after a pause
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!done) {
      const t = window.setTimeout(() => setShown((s) => s + 1), 38);
      return () => window.clearTimeout(t);
    }
    const t = window.setTimeout(() => advance(), 3200);
    return () => window.clearTimeout(t);
  });

  // start typing when the screen is first seen
  useEffect(() => {
    const el = box.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        io.disconnect();
        setShown(0);
      }
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <button
      ref={box}
      type="button"
      className="sv-window sv-dialogue"
      onClick={() => (done ? advance() : setShown(line.line.length))}
      aria-label={`${line.who}: ${line.line}. Click for the next line.`}
    >
      <span className={`sv-who${line.who === "SYSTEM" ? " is-system" : ""}`}>{line.who}</span>
      <span className="sv-line" aria-hidden="true">
        {line.line.slice(0, shown)}
      </span>
      {done && (
        <span className="sv-next" aria-hidden="true">
          ▼
        </span>
      )}
    </button>
  );
}

export function SaveFile() {
  const [tab, setTab] = useState<Tab>("STATUS");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const onTabKey = (e: KeyboardEvent) => {
    const i = TABS.indexOf(tab);
    const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    e.stopPropagation(); // the menu has the arrow keys, not the page turner
    const next = TABS[(i + step + TABS.length) % TABS.length];
    setTab(next);
    tabRefs.current[TABS.indexOf(next)]?.focus();
  };

  return (
    <div className="portal">
      <header className="sv-bar">
        <span>
          <span lang="ja">番外編</span> · BONUS STAGE
        </span>
        <span className="sv-file">SAVE FILE 01 · PRIYANKA.SAV</span>
        <span>PLAY TIME ∞:∞∞</span>
      </header>

      <section className="sv-window sv-hero" aria-label="Character">
        <div className="sv-portrait">
          <Mandala />
        </div>
        <div className="sv-id">
          <h2 className="sv-name">{saveFile.name}</h2>
          <p className="sv-level">
            {saveFile.level} <small>{saveFile.levelNote}</small>
          </p>
        </div>
        <dl className="sv-vitals">
          {saveFile.vitals.map((v) => (
            <div key={v.label}>
              <dt>{v.label}</dt>
              <dd>{v.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="sv-window sv-menu" aria-label="Menu">
        <div className="sv-tabs" role="tablist" aria-label="Menu" onKeyDown={onTabKey} data-no-pager>
          {TABS.map((t, i) => (
            <button
              key={t}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`sv-tab-${t}`}
              aria-selected={tab === t}
              aria-controls="sv-panel"
              tabIndex={tab === t ? 0 : -1}
              className="sv-tab"
              onClick={() => setTab(t)}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="sv-panel" id="sv-panel" role="tabpanel" aria-labelledby={`sv-tab-${tab}`} key={tab}>
          {tab === "STATUS" && (
            <>
              <ul className="sv-stats" aria-label="Stats, out of 10">
                {saveFile.stats.map((s) => (
                  <li key={s.label}>
                    <span>{s.label}</span>
                    <Cells value={s.value} />
                    <span className={s.value > 10 ? "sv-num is-over" : "sv-num"}>{s.value}</span>
                  </li>
                ))}
              </ul>
              <p className="sv-sub">STATUS EFFECTS</p>
              <ul className="sv-effects">
                {saveFile.effects.map((e) => (
                  <li key={e.name}>
                    <b>{e.name}</b> {e.note}
                  </li>
                ))}
              </ul>
              <p className="sv-quest">
                <span>CURRENT QUEST</span> {saveFile.quest}
              </p>
            </>
          )}
          {tab === "ITEMS" && (
            <ul className="sv-list">
              {saveFile.items.map((it) => (
                <li key={it.name}>
                  <b>{it.name}</b>
                  <span className="sv-qty">{it.qty}</span>
                  <span className="sv-note">{it.note}</span>
                </li>
              ))}
            </ul>
          )}
          {tab === "SKILLS" && (
            <ul className="sv-list">
              {saveFile.skills.map((sk) => (
                <li key={sk.name}>
                  <b>{sk.name}</b>
                  <span className="sv-qty">{sk.lv}</span>
                  <span className="sv-note">{sk.note}</span>
                </li>
              ))}
            </ul>
          )}
          {tab === "WEAKNESS" && (
            <ul className="sv-list sv-weak">
              {saveFile.weakness.map((w) => (
                <li key={w.name}>
                  <b>{w.name}</b>
                  <span className="sv-qty">!!</span>
                  <span className="sv-note">{w.note}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <Dialogue />
    </div>
  );
}
