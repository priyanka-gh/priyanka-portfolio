"use client";

import { useState } from "react";

const attempts = [
  "margin: auto; /* why isn't this working */",
  "position: absolute; left: 50%; /* close?? */",
  "vertical-align: middle; /* it's 2 a.m. */",
];

export function CenterTheDiv() {
  const [centered, setCentered] = useState(false);
  const [tries, setTries] = useState(0);

  const code = centered
    ? "display: grid;\nplace-items: center;"
    : attempts[tries % attempts.length];

  return (
    <div className="toy">
      <div className="toy-stage" data-centered={centered}>
        <div className="toy-div">&lt;div&gt;</div>
        {centered && (
          <span className="sfx toy-sfx" aria-hidden="true">
            YATTA!
          </span>
        )}
      </div>
      <div className="toy-side">
        <pre className="toy-code">
          <code>{code}</code>
        </pre>
        <p className="toy-status" aria-live="polite">
          {centered
            ? "Centered. One line of CSS. It only took the industry twenty years."
            : "The div is not centered. Everyone is watching."}
        </p>
        <button
          type="button"
          className="toy-btn"
          onClick={() => {
            if (centered) setTries((t) => t + 1);
            setCentered((c) => !c);
          }}
        >
          {centered ? "Un-center it (why?)" : "Center the div"}
        </button>
      </div>
    </div>
  );
}
