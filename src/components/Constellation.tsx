import { ViewTransition, type CSSProperties } from "react";
import type { PageInfo } from "@/content/pages";

type ConstellationProps = {
  stars: PageInfo["stars"];
  lines: PageInfo["lines"];
  className?: string;
  /**
   * "static": lines always drawn (page headers, footer).
   * "card": faint guide lines at rest; on hover the lines draw one after
   * another, the stars light up, and the lead star flares (see global.css).
   */
  variant?: "static" | "card";
  /**
   * Shared-element name. When a home card and its page header use the same
   * name, the constellation flies from the card into the header on navigation.
   */
  transitionName?: string;
};

export function Constellation({
  stars,
  lines,
  className = "",
  variant = "static",
  transitionName,
}: ConstellationProps) {
  const segment = (a: number, b: number) => ({
    x1: stars[a][0],
    y1: stars[a][1],
    x2: stars[b][0],
    y2: stars[b][1],
  });
  const svg = (
    <svg
      viewBox="-4 -4 108 68"
      aria-hidden="true"
      focusable="false"
      className={`constellation constellation--${variant} overflow-visible ${className}`}
    >
      {/* Faint guide: the shape is always readable, even before hover. */}
      <g className="constellation__guide">
        {lines.map(([a, b]) => (
          <line key={`g${a}-${b}`} {...segment(a, b)} strokeDasharray="1.5 2" />
        ))}
      </g>
      {/* Bright lines that draw in order. */}
      <g className="constellation__lines">
        {lines.map(([a, b], i) => (
          <line
            key={`l${a}-${b}`}
            {...segment(a, b)}
            pathLength={1}
            style={{ "--i": i } as CSSProperties}
          />
        ))}
      </g>
      {stars.map(([x, y], i) => (
        <g
          key={i}
          className={i === 0 ? "constellation__lead" : "constellation__star"}
          style={{ "--i": i } as CSSProperties}
        >
          {i === 0 && (
            <circle cx={x} cy={y} r={5} className="constellation__halo" />
          )}
          <circle cx={x} cy={y} r={i === 0 ? 2.2 : 1.5} />
        </g>
      ))}
    </svg>
  );
  if (!transitionName) return svg;
  return (
    <ViewTransition name={transitionName} share="morph" default="none">
      {svg}
    </ViewTransition>
  );
}
