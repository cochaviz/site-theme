import { Glyph, GLYPHS, type GlyphShape } from "@cochaviz/site-theme";

// The four shapes, filled, outlined and dashed
export default function Example() {
  const shapes = Object.keys(GLYPHS) as GlyphShape[];
  return (
    <div className="flex flex-col gap-3">
      {shapes.map((shape, i) => (
        <div key={shape} className="flex items-center gap-3 font-mono text-xs text-muted-foreground">
          <Glyph shape={shape} fill={`hsl(var(--chart-${i + 1}))`} className="h-5 w-5" />
          <Glyph shape={shape} fill="none" stroke="hsl(var(--muted-foreground))" className="h-5 w-5" />
          <Glyph shape={shape} fill="none" stroke="hsl(var(--destructive))" dashed className="h-5 w-5" />
          <span>
            {shape} · echarts "{GLYPHS[shape].echarts.slice(0, 14)}" · scale {GLYPHS[shape].scale}
          </span>
        </div>
      ))}
    </div>
  );
}
