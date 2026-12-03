import type { CSSProperties } from "react";
import chinArt from "@/assets/art/chin.webp";
import coverArt from "@/assets/art/cover.webp";
import laughArt from "@/assets/art/laugh.webp";
import { Art } from "@/components/Art";
import { CenterTheDiv } from "@/components/CenterTheDiv";
import { CountUp } from "@/components/CountUp";
import { Hanko } from "@/components/Hanko";
import { Ink } from "@/components/Ink";
import { Pager } from "@/components/Pager";
import { SpeechBubble } from "@/components/SpeechBubble";
import { Ticker } from "@/components/Ticker";
import { Typewriter } from "@/components/Typewriter";
import {
  about,
  bubbleLines,
  characterSheet,
  menace,
  origin,
  profile,
  sideQuest,
  tartanArc,
  tartanExtras,
  thoughts,
  tickerJokes,
} from "@/content";

const chapters = [
  { id: "who", n: 1, kanji: "第1話", title: "Who am I?" },
  { id: "arc", n: 2, kanji: "第2話", title: "The Tartan arc" },
  { id: "quest", n: 3, kanji: "第3話", title: "Side quest" },
  { id: "sheet", n: 4, kanji: "第4話", title: "Character profile" },
  { id: "origin", n: 5, kanji: "第5話", title: "Origin story" },
] as const;

function ChapterTitle({ id, title, note }: { id: (typeof chapters)[number]["id"]; title?: string; note?: string }) {
  const c = chapters.find((ch) => ch.id === id)!;
  return (
    <header className="chapter-title">
      <span className="chapter-kanji" aria-hidden="true">
        {c.kanji}
      </span>
      <p className="chapter-no">
        Chapter {c.n}
        {note ? `, ${note}` : ""}
      </p>
      <h2>{title ?? c.title}</h2>
    </header>
  );
}

// the frames, in reading order; each one fills the screen
const FRAMES = [
  { id: "cover", chapter: "cover", label: "Cover" },
  { id: "who", chapter: "who", label: "Who am I?" },
  { id: "arc", chapter: "arc", label: "The Tartan arc" },
  { id: "arc-more", chapter: "arc", label: "Also in this arc" },
  { id: "quest", chapter: "quest", label: "Side quest" },
  { id: "sheet", chapter: "sheet", label: "Character profile" },
  { id: "ultimate", chapter: "sheet", label: "Ultimate move" },
  { id: "origin", chapter: "origin", label: "Origin story" },
  { id: "contact", chapter: "contact", label: "To be continued" },
];

export default function Home() {
  return (
    <>
      <a className="skip" href="#who">
        Skip to the first chapter
      </a>

      {/* the side rail: seal, chapters set vertically like a manga's, and "say hi" */}
      <nav className="rail" aria-label="Chapters">
        <a href="#cover" className="rail-brand" aria-label="Cover: Priyanka, vol. 1">
          <Hanko size={44} />
        </a>
        <ol className="rail-chapters">
          {chapters.map((c) => (
            <li key={c.id}>
              <a href={`#${c.id}`} aria-label={`Chapter ${c.n}: ${c.title}`}>
                <span className="rail-n" aria-hidden="true">
                  {c.n}
                </span>
                <span className="rail-label" aria-hidden="true">
                  {c.title}
                </span>
              </a>
            </li>
          ))}
        </ol>
        <a className="rail-cta" href="#contact">
          Say hi
        </a>
      </nav>

      <Pager frames={FRAMES}>
        {/* ── Cover ── */}
        <section className="frame frame-cover cover" id="cover" aria-label="Cover">
          <div className="panel cover-title">
            <p className="cover-kana" lang="ja">
              {profile.katakana}
            </p>
            <h1 className="cover-name" aria-label={profile.first}>
              {[...profile.first].map((ch, i) => (
                <span key={i} aria-hidden="true" style={{ "--i": i } as CSSProperties}>
                  {ch}
                </span>
              ))}
            </h1>
            <p className="cover-role">
              {profile.role} at {profile.company}, {profile.base}
            </p>
            <div className="cover-stamp">
              <Hanko size={96} />
            </div>
          </div>

          <div className="panel cover-art">
            <div className="cover-figure">
              <Art
                src={coverArt}
                alt="Manga illustration of Priyanka typing on a laptop at her desk, code on the monitor behind her"
                sizes="(max-width: 1200px) 100vw, 1160px"
                position="50% 38%"
                preload
              />
            </div>
            <div className="cover-bubble">
              <SpeechBubble lines={bubbleLines} />
            </div>
            <span className="sfx sfx-typing" lang="ja" aria-hidden="true">
              カタカタ
            </span>
          </div>
          <Ticker items={tickerJokes} />
        </section>

        {/* ── Chapter 1 ── */}
        <section id="who" className="frame chapter" aria-label="Chapter 1: Who am I?">
          <ChapterTitle id="who" />
          <div className="who-layout">
            <div className="who-text">
              <p className="narration slam" style={{ "--r": "-1.5deg" } as CSSProperties}>
                {about.lead}
              </p>
              {about.body.map((p) => (
                <p key={p.slice(0, 16)} className="who-p">
                  {p}
                </p>
              ))}
            </div>
            <figure className="shape who-art slam" style={{ "--r": "2deg" } as CSSProperties}>
              <Ink>
                <Art
                  src={chinArt}
                  alt="Priyanka smiling, chin resting on her hand"
                  sizes="(max-width: 900px) 100vw, 480px"
                  position="50% 15%"
                />
              </Ink>
              <figcaption className="thought" aria-hidden="true">
                <Typewriter lines={thoughts} />
              </figcaption>
              <span className="thought-dot d1" aria-hidden="true" />
              <span className="thought-dot d2" aria-hidden="true" />
            </figure>
          </div>
        </section>

        {/* ── Chapter 2 ── */}
        <section id="arc" className="frame chapter" aria-label="Chapter 2: The Tartan arc">
          <ChapterTitle id="arc" note="Software Engineer from Sep 2024, Senior since Apr 2026" />
          <div className="arc-collage">
            {tartanArc.slice(0, 4).map((p, i) => (
              <article key={p.title} className={`shape slam arc-panel arc-${i + 1}`}>
                <Ink className="arc-in">
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                  {p.stat && (
                    <p className="stat">
                      <CountUp value={p.stat.value} />
                      <span>{p.stat.label}</span>
                    </p>
                  )}
                </Ink>
                <span className="sfx sfx-pop" aria-hidden="true">
                  {p.sfx}
                </span>
                {p.aside && <p className="aside">{p.aside}</p>}
              </article>
            ))}
          </div>
        </section>

        <section id="arc-more" className="frame chapter" aria-label="Chapter 2, continued: also in this arc">
          <ChapterTitle id="arc" title="Also in this arc" note="continued" />
          <div className="arc-collage arc-collage-more">
            {tartanArc.slice(4).map((p, i) => (
              <article key={p.title} className={`shape slam arc-panel arc-${i + 5}`}>
                <Ink className="arc-in">
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                  {p.stat && (
                    <p className="stat">
                      <CountUp value={p.stat.value} />
                      <span>{p.stat.label}</span>
                    </p>
                  )}
                </Ink>
                <span className="sfx sfx-pop" aria-hidden="true">
                  {p.sfx}
                </span>
                {p.aside && <p className="aside">{p.aside}</p>}
              </article>
            ))}
          </div>
          <ul className="extras">
            {tartanExtras.map((x) => (
              <li key={x.title}>
                <h3>{x.title}</h3>
                <p>{x.text}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* ── Chapter 3 ── */}
        <section id="quest" className="frame chapter" aria-label="Chapter 3: Side quest">
          <ChapterTitle id="quest" />
          <div className="quest-layout">
            <div className="quest-text">
              <h3>{sideQuest.name}</h3>
              <p className="quest-where">Published on the {sideQuest.where}</p>
              <p>{sideQuest.text}</p>
              <ul className="chips" aria-label="Built with">
                {sideQuest.stack.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
            <figure
              className="shape editor slam"
              style={{ "--r": "-2deg" } as CSSProperties}
              aria-label="React Architect flagging an import in the editor"
            >
              <Ink className="editor-in">
                <div className="editor-bar">
                  <span>Invoice.tsx</span>
                </div>
                <pre className="editor-code">
                  <code>
                    <span className="kw">import</span> {"{ Button }"} <span className="kw">from</span>{" "}
                    <span className="squiggle">{'"../../billing/ui/Button"'}</span>;
                  </code>
                </pre>
                <div className="editor-pop">
                  <p>Don&apos;t reach into another feature&apos;s internals. Import from its public entry instead.</p>
                  <span className="editor-fix">Quick fix: import from &quot;@/features/billing&quot;</span>
                </div>
              </Ink>
              <figcaption className="sfx sfx-pop editor-sfx" aria-hidden="true">
                GOTCHA!
              </figcaption>
            </figure>
          </div>
        </section>

        {/* ── Chapter 4 ── */}
        <section id="sheet" className="frame chapter" aria-label="Chapter 4: Character profile">
          <ChapterTitle id="sheet" />
          <div className="sheet-layout">
            <div className="sheet-id">
              <div className="sheet-seal">
                <Hanko size={150} />
              </div>
              <p className="sheet-name">{profile.name}</p>
              <p className="sheet-kana" lang="ja">
                {profile.katakana}
              </p>
              <div className="css-awesome" role="img" aria-label="The classic joke: the words CSS is awesome overflowing their own box">
                <span aria-hidden="true">CSS IS AWESOME</span>
              </div>
            </div>
            <div className="sheet-body">
              <dl className="sheet-stats">
                {characterSheet.stats.map((s) => (
                  <div key={s.label}>
                    <dt>{s.label}</dt>
                    <dd>{s.value}</dd>
                  </div>
                ))}
              </dl>
              <h3 className="moves-title">Special moves</h3>
              {characterSheet.moves.map((m) => (
                <div key={m.group} className="moves">
                  <h4>{m.group}</h4>
                  <ul className="chips">
                    {m.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="ultimate" className="frame chapter frame-ultimate" aria-label="Chapter 4, continued: ultimate move">
          <Ticker items={menace} tone="menace" reverse />
          <ChapterTitle id="sheet" title="Ultimate move: centering a div" note="continued" />
          <CenterTheDiv />
        </section>

        {/* ── Chapter 5 ── */}
        <section id="origin" className="frame chapter" aria-label="Chapter 5: Origin story">
          <ChapterTitle id="origin" />
          <ol className="stairs">
            {origin.map((o, idx) => (
              <li key={o.title} className="step" style={{ "--i": idx } as CSSProperties}>
                <p className="step-year">{o.year}</p>
                <h3>{o.title}</h3>
                <p>{o.detail}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* ── Finale ── */}
        <section id="contact" className="frame finale" aria-labelledby="contact-title">
          <div className="finale-text">
            <h2 id="contact-title">
              To be{" "}
              <span className="nowrap">
                continued
                <span className="dots" aria-hidden="true">
                  <span>.</span>
                  <span>.</span>
                  <span>.</span>
                </span>
              </span>
            </h2>
            <p className="finale-sub">
              The next chapter could be at your company. I&apos;d love to hear what you&apos;re building.
            </p>
            <ul className="finale-links">
              <li>
                <a href={`mailto:${profile.email}`}>Email me</a>
              </li>
              <li>
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={profile.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              </li>
              <li>
                <a href={profile.resume} download>
                  Download résumé
                </a>
              </li>
            </ul>
          </div>
          <figure className="shape finale-art slam" style={{ "--r": "2.5deg" } as CSSProperties}>
            <Ink>
              <Art
                src={laughArt}
                alt="Priyanka laughing with her head tilted back"
                sizes="(max-width: 900px) 100vw, 440px"
                position="50% 20%"
              />
            </Ink>
            <p className="finale-kana" lang="ja" aria-hidden="true">
              つづく
            </p>
          </figure>
          <p className="footer">
            © {profile.year} {profile.name}. Built with Next.js and exactly one <code>!important</code>.
          </p>
        </section>
      </Pager>
    </>
  );
}
