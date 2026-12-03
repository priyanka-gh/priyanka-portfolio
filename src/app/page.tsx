import type { CSSProperties } from "react";
import chinArt from "@/assets/art/chin.webp";
import coverArt from "@/assets/art/cover.webp";
import laughArt from "@/assets/art/laugh.webp";
import mandalaMany from "@/assets/personal/mandala-many.jpg";
import mandalaQuarter from "@/assets/personal/mandala-quarter.jpg";
import mandalaRound from "@/assets/personal/mandala-round.jpg";
import pastels from "@/assets/personal/pastels.jpg";
import portrait from "@/assets/personal/portrait.jpg";
import sunset from "@/assets/personal/sunset.jpg";
import tripPines from "@/assets/personal/trip-pines.jpg";
import tripRange from "@/assets/personal/trip-range.jpg";
import tripSun from "@/assets/personal/trip-sun.jpg";
import type { StaticImageData } from "next/image";
import { Art } from "@/components/Art";
import { CenterTheDiv } from "@/components/CenterTheDiv";
import { CountUp } from "@/components/CountUp";
import { Hanko } from "@/components/Hanko";
import { Ink } from "@/components/Ink";
import { Doodle } from "@/components/Doodle";
import { Mandala } from "@/components/Mandala";
import { Sketchbook } from "@/components/Sketchbook";
import { Pager } from "@/components/Pager";
import { SpeechBubble } from "@/components/SpeechBubble";
import { Ticker } from "@/components/Ticker";
import { Typewriter } from "@/components/Typewriter";
import {
  about,
  bubbleLines,
  characterSheet,
  dataFile,
  exhibits,
  offTheClock,
  postscript,
  watchlist,
  yonkoma,
  menace,
  origin,
  originNarration,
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
  // 番外編 (bangaihen): the bonus chapter at the back of a manga volume
  { id: "extras", n: 6, kanji: "番外編", title: "Extras" },
] as const;

function ChapterTitle({ id, title, note }: { id: (typeof chapters)[number]["id"]; title?: string; note?: string }) {
  const c = chapters.find((ch) => ch.id === id)!;
  return (
    <header className="chapter-title">
      <span className="chapter-kanji" aria-hidden="true">
        {c.kanji}
      </span>
      <p className="chapter-no">
        {c.id === "extras" ? "From her sketchbook" : `Chapter ${c.n}`}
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
  { id: "extras", chapter: "extras", label: "Her sketchbook", mood: "sketch" as const },
  { id: "data-file", chapter: "extras", label: "Character data file", mood: "sketch" as const },
  { id: "off-clock", chapter: "extras", label: "Off the clock", mood: "sketch" as const },
  { id: "exhibit-a", chapter: "extras", label: "Exhibit A: the mandalas", mood: "sketch" as const },
  { id: "exhibit-b", chapter: "extras", label: "Exhibit B: pencil & pastel", mood: "sketch" as const },
  { id: "field-trips", chapter: "extras", label: "Field trips", mood: "sketch" as const },
  { id: "watchlist", chapter: "extras", label: "The watchlist", mood: "sketch" as const },
  { id: "yonkoma", chapter: "extras", label: "How I got into coding", mood: "sketch" as const },
  { id: "contact", chapter: "contact", label: "To be continued" },
];

// her own work, by the key used in content.ts
const PIECES: Record<string, StaticImageData> = {
  "mandala-round": mandalaRound,
  "mandala-quarter": mandalaQuarter,
  "mandala-many": mandalaMany,
  portrait,
  sunset,
  pastels,
  "trip-pines": tripPines,
  "trip-range": tripRange,
  "trip-sun": tripSun,
};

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

      {/* ragged watercolour edges for the sketchbook chapter */}
      <svg className="sr-only" aria-hidden="true" focusable="false">
        <filter id="wash" x="-10%" y="-20%" width="120%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="3" seed="7" />
          <feDisplacementMap in="SourceGraphic" scale="22" />
        </filter>
        {/* line boil: three slightly different wobbles, cycled, like hand-drawn animation */}
        {[3, 11, 23].map((seed, i) => (
          <filter key={seed} id={`boil-${i}`}>
            <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed={seed} />
            <feDisplacementMap in="SourceGraphic" scale="3.2" />
          </filter>
        ))}
      </svg>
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
          <ChapterTitle id="sheet" title="Ultimate move: centering a div" note="continued. Your turn" />
          <CenterTheDiv />
        </section>

        {/* ── Chapter 5 ── */}
        <section id="origin" className="frame chapter" aria-label="Chapter 5: Origin story">
          <ChapterTitle id="origin" />
          <div className="origin-stage">
            <aside className="origin-narration" aria-label="Narration">
              <p className="origin-caption">{originNarration.caption}</p>
              <p>{originNarration.text}</p>
            </aside>
            <span className="sfx origin-sfx" aria-hidden="true">
              {originNarration.sfx}
            </span>
            <ol className="stairs">
              {origin.map((o, idx) => (
                <li key={o.title} className="step" style={{ "--i": idx } as CSSProperties}>
                  <p className="step-year">{o.year}</p>
                  <h3>{o.title}</h3>
                  <p className="step-detail">{o.detail}</p>
                  <div className="riser">
                    <p className="step-joke">{o.joke}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── Chapter 6: Extras (番外編) ── */}
        <section id="extras" className="frame frame-sketchcover" aria-label="Bonus chapter: her sketchbook">
          <div className="sb-desk">
            <div className="sb-book">
              <div className="sb-cover">
                <div className="sb-label">
                  <span className="sb-kanji" lang="ja">
                    番外編
                  </span>
                  <h2>Sketchbook</h2>
                  <p>Property of Priyanka. Mostly mandalas. Not on the résumé.</p>
                </div>
                <p className="sb-private">
                  PRIVATE <small>(ok fine, you can look)</small>
                </p>
                <span className="sb-sticker sb-sticker-1" aria-hidden="true">
                  <Doodle i={2} />
                </span>
                <span className="sb-sticker sb-sticker-2" aria-hidden="true">
                  <Doodle i={3} />
                </span>
                <span className="sb-sticker sb-sticker-3" aria-hidden="true" lang="ja">
                  ラーメン
                </span>
              </div>
              <span className="sb-band" aria-hidden="true" />
            </div>
            <span className="sb-pencil" aria-hidden="true" />
          </div>
          <a className="sb-open" href="#data-file">
            Snap the band, open it →
          </a>
        </section>

        <section id="data-file" className="frame chapter frame-personal frame-datafile" aria-label="Extras: character data file">
          <Sketchbook page={1} />
          <ChapterTitle id="extras" title="Character data file" />
          <p className="margin-note" aria-hidden="true">
            <span className="note-ed">Ed: is ramen really 11/10?</span>
            <span className="note-me">→ yes. also, you can sketch in the margins ✎</span>
          </p>
          <div className="datafile">
            <div className="datafile-art">
              <Mandala />
              <p className="datafile-caption">Drawn here in code. On paper, these take her an afternoon.</p>
            </div>
            <div className="datafile-sheet">
              <p className="datafile-stamp" aria-hidden="true">
                CLASSIFIED-ISH
              </p>
              <dl className="datafile-fields">
                {dataFile.fields.map((f) => (
                  <div key={f.label}>
                    <dt>{f.label}</dt>
                    <dd>
                      {f.edit ? (
                        <>
                          <s className="red-strike">{f.value}</s> <span className="red-fix">{f.edit}</span>
                        </>
                      ) : (
                        f.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
              <ul className="stat-bars" aria-label="Stats, out of 10">
                {dataFile.stats.map((s) => (
                  <li key={s.label} style={{ "--v": Math.min(s.value, 10) / 10 } as CSSProperties}>
                    <span className="stat-name">{s.label}</span>
                    <span className="stat-track" aria-hidden="true">
                      <span className="stat-fill" />
                    </span>
                    <span className={`stat-num${s.value > 10 ? " is-over" : ""}`}>{s.value}/10</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="off-clock" className="frame chapter frame-personal" aria-label="Extras: off the clock">
          <Sketchbook page={2} />
          <ChapterTitle id="extras" title="Off the clock" />
          <p className="margin-note" aria-hidden="true">
            <span className="note-ed">Ed: these panels aren&apos;t glued down!!</span>
            <span className="note-me">→ it&apos;s a feature. drag them around</span>
          </p>
          <div className="hobbies">
            {offTheClock.map((h, i) => (
              <article
                key={h.title}
                className={`shape slam hobby hobby-${i + 1}`}
                data-loose
                style={{ "--k": i, "--r": `${[-1.4, 1.2, -0.8, 1.6][i]}deg` } as CSSProperties}
              >
                <Ink className="hobby-in">
                  <span className="hobby-n" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3>{h.title}</h3>
                  <p>{h.text}</p>
                  <Doodle i={i} />
                </Ink>
                <span className="sfx sfx-pop" aria-hidden="true">
                  {h.sfx}
                </span>
                <p className="aside">{h.aside}</p>
              </article>
            ))}
          </div>
        </section>

        {exhibits.map((ex, n) => (
          <section key={ex.id} id={ex.id} className="frame chapter frame-personal" aria-label={`Extras: ${ex.title}`}>
            <Sketchbook page={3 + n} />
            <ChapterTitle id="extras" title={ex.title} note={ex.note} />
            <p className="margin-note" aria-hidden="true">
              <span className="note-ed">{ex.ed}</span>
              <span className="note-me">{ex.me}</span>
            </p>
            <ul className="polaroids">
              {ex.pieces.map((pc, i) => {
                const img = PIECES[pc.img];
                const aspect = img.width / img.height;
                return (
                  <li
                    key={pc.img}
                    className="polaroid slam"
                    data-loose
                    style={{ "--k": i, "--r": `${[-2.2, 1.6, -1.2][i]}deg`, flexGrow: pc.size ?? aspect } as CSSProperties}
                  >
                    <div className="polaroid-img" style={{ aspectRatio: `${img.width} / ${img.height}` }}>
                      <Art src={img} alt={`${pc.title}, by Priyanka`} sizes="(max-width: 760px) 90vw, 45vw" position="50% 50%" />
                    </div>
                    <p className="polaroid-cap">
                      <b>{pc.title}</b> {pc.caption}
                    </p>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}

        <section id="watchlist" className="frame chapter frame-personal" aria-label="Extras: the watchlist">
          <Sketchbook page={6} />
          <ChapterTitle id="extras" title="The watchlist" note="rewatch counts classified" />
          <p className="margin-note" aria-hidden="true">
            <span className="note-ed">Ed: rank these by how hard you cried?</span>
            <span className="note-me">→ they&apos;re all #1. move them anyway</span>
          </p>
          <ul className="tickets">
            {watchlist.map((w, i) => (
              <li
                key={w.title}
                className="ticket slam"
                data-loose
                style={{ "--k": i, "--r": `${[-3, 2, -1.5, 2.5, -2][i]}deg` } as CSSProperties}
              >
                <span className="ticket-kind">{w.kind}</span>
                <h3>{w.title}</h3>
                <p>{w.note}</p>
                <span className="ticket-stub" aria-hidden="true">
                  ADMIT ONE
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section id="yonkoma" className="frame chapter frame-personal" aria-label="Extras: how I got into coding, a four-panel comic">
          <Sketchbook page={7} />
          <ChapterTitle id="extras" title="How I got into coding" note="a four-panel comic" />
          <p className="margin-note" aria-hidden="true">
            <span className="note-ed">Ed: panel 3 needs more despair.</span>
            <span className="note-me">→ it&apos;s a documentary.</span>
          </p>
          <ol className="yonkoma">
            {yonkoma.map((y, i) => (
              <li key={y.caption} className={`yk yk-${i + 1} slam`} style={{ "--k": i * 2 } as CSSProperties}>
                <p className="yk-caption">{y.caption}</p>
                <div className="yk-panel">
                  {i === 0 && (
                    <Art src={chinArt} alt="Teenage Priyanka, thinking" sizes="300px" position="50% 18%" />
                  )}
                  {i === 3 && <Art src={laughArt} alt="Priyanka now, laughing" sizes="300px" position="50% 20%" />}
                  {y.sfx && (
                    <span className="yk-sfx" aria-label={`${y.sfx} ${y.note ?? ""}`}>
                      {y.sfx}
                    </span>
                  )}
                  {y.note && <span className="yk-note">{y.note}</span>}
                  {y.code && (
                    <pre className="yk-code">
                      <code>{y.code}</code>
                    </pre>
                  )}
                  {y.bubble && <span className="yk-bubble">{y.bubble}</span>}
                </div>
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
            <p className="finale-ps">{postscript}</p>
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
