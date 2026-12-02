// A diagonal strip that scrolls forever. Decorative, so hidden from screen
// readers; the run is duplicated so the loop is seamless.
//   tone "red"    — joke ticker
//   tone "menace" — rumbling ゴゴゴゴ sound effects
export function Ticker({
  items,
  tone = "red",
  reverse = false,
}: {
  items: string[];
  tone?: "red" | "menace";
  reverse?: boolean;
}) {
  const run = items.map((t, i) => (
    <span key={i} className="ticker-item" style={{ animationDelay: `${(i % 4) * -0.07}s` }}>
      {t}
      <span className="ticker-star">✦</span>
    </span>
  ));
  return (
    <div className={`ticker is-${tone}${reverse ? " is-reverse" : ""}`} aria-hidden="true">
      <div className="ticker-track">
        <div className="ticker-run">{run}</div>
        <div className="ticker-run">{run}</div>
      </div>
    </div>
  );
}
