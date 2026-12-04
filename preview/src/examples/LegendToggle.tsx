import { useState } from "react";
import { Glyph, Legend, LegendItem } from "@cochaviz/site-theme";

// Entries that hide and show what they stand for
export default function Example() {
  const [hidden, setHidden] = useState<Set<string>>(new Set(["ip"]));
  const toggle = (key: string) =>
    setHidden((h) => {
      const next = new Set(h);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  const kinds = [
    { key: "file", label: "File", shape: "square", count: 11 },
    { key: "domain", label: "Domain", shape: "hexagon", count: 10 },
    { key: "ip", label: "IP address", shape: "diamond", count: 1 },
  ] as const;
  return (
    <Legend aria-label="Legend: click an entry to hide or show it">
      {kinds.map((k, i) => (
        <LegendItem
          key={k.key}
          swatch={<Glyph shape={k.shape} fill={`hsl(var(--chart-${i + 1}))`} />}
          label={k.label}
          count={k.count}
          hidden={hidden.has(k.key)}
          onToggle={() => toggle(k.key)}
        />
      ))}
      <LegendItem swatch={<Glyph shape="square" fill="none" stroke="hsl(var(--destructive))" />} label="Malicious" count={2} />
    </Legend>
  );
}
