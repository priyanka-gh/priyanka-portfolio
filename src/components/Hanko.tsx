// Brand mark: a red hanko (name seal) with "PG" cut out in white.
// Same drawing as src/app/icon.svg — keep the two in sync.
export function Hanko({ size = 44, className }: { size?: number; className?: string }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 100 100"
      role="img"
      aria-label="PG seal"
    >
      <rect x="4" y="4" width="92" height="92" rx="14" fill="var(--seal, #D42A20)" />
      <rect
        x="12"
        y="12"
        width="76"
        height="76"
        rx="8"
        fill="none"
        stroke="#fff"
        strokeWidth="3.5"
      />
      <g fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="square" strokeLinejoin="miter">
        <path d="M26 74 V26 H37 C45 26 49 31 49 38 C49 45 45 50 37 50 H26" />
        <path d="M78 32 C76 27 72 25 67 25 C59 25 55 32 55 50 C55 68 59 75 67 75 C74 75 78 70 78 61 V53 H68" />
      </g>
      {/* worn-stamp specks */}
      <g fill="var(--seal, #D42A20)">
        <circle cx="31" cy="62" r="1.6" />
        <circle cx="40" cy="27" r="1.3" />
        <circle cx="70" cy="74" r="1.5" />
        <circle cx="57" cy="44" r="1.2" />
      </g>
      <g fill="#fff" opacity="0.9">
        <circle cx="86" cy="20" r="1.4" />
        <circle cx="17" cy="84" r="1.2" />
        <circle cx="90" cy="66" r="1" />
      </g>
    </svg>
  );
}
