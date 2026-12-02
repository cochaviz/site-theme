import type { SVGAttributes } from "react";
import { cn } from "../lib/utils";

/**
 * The theme's marker shapes: all angular, like its square corners. Each has an SVG path (in
 * a 12 × 12 box, for legends and inline marks) and the same outline as an ECharts symbol,
 * so a canvas chart and its legend agree. `scale` evens out how big they look: a diamond,
 * hexagon or parallelogram covers less of its box than a square does, so multiply a
 * symbol's size by it (and set `symbolKeepAspect: true` for the path symbols).
 */
export const GLYPHS = {
  square: { svg: "M1.5 1.5H10.5V10.5H1.5Z", echarts: "rect", scale: 1 },
  hexagon: { svg: "M3.25 1.25H8.75L11.5 6 8.75 10.75H3.25L0.5 6Z", echarts: "path://M25 0H75L100 43.3 75 86.6H25L0 43.3Z", scale: 1.2 },
  diamond: { svg: "M6 0.25 11.75 6 6 11.75 0.25 6Z", echarts: "diamond", scale: 1.3 },
  parallelogram: { svg: "M3.4 2.5H11.75L8.6 9.5H0.25Z", echarts: "path://M28 0H100L72 62H0Z", scale: 1.35 },
} as const;

export type GlyphShape = keyof typeof GLYPHS;

export interface GlyphProps extends Omit<SVGAttributes<SVGSVGElement>, "fill" | "stroke"> {
  shape: GlyphShape;
  /** Fill colour; `"none"` for an outline. Default the current text colour. */
  fill?: string;
  /** Outline colour; none by default. */
  stroke?: string;
  /** A dashed outline (with `stroke`). */
  dashed?: boolean;
}

/** One of the marker shapes (`GLYPHS`), 12px by default: a legend swatch, a kind's mark. */
export function Glyph({ shape, fill = "currentColor", stroke, dashed = false, className, ...props }: GlyphProps) {
  return (
    <svg
      viewBox="0 0 12 12"
      aria-hidden
      className={cn("h-3 w-3 shrink-0 overflow-visible", className)}
      fill={fill}
      stroke={stroke}
      strokeWidth={stroke ? 1.25 : undefined}
      strokeDasharray={stroke && dashed ? "2 1.5" : undefined}
      {...props}
    >
      <path d={GLYPHS[shape].svg} />
    </svg>
  );
}
