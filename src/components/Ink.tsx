import type { ReactNode } from "react";

// The body of a .shape panel: clipped to the panel's --cut polygon, with an ink
// outline traced around the cut. Anything placed next to <Ink> inside the .shape
// (sound effects, joke pills, thought bubbles) sits on top of the panel instead
// of being merged into its outline.
export function Ink({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className="shape-ink">
      <div className={className ? `shape-in ${className}` : "shape-in"}>{children}</div>
    </div>
  );
}
