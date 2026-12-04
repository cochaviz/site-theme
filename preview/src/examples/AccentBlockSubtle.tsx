import { AccentBlock } from "@cochaviz/site-theme";

// subtle: a fainter rule, for a long list
export default function Example() {
  return (
    <ul className="space-y-5">
      {["A paper title", "Another paper title"].map((title, i) => (
        <li key={title}>
          <AccentBlock subtle>
            <span className="text-base font-semibold text-foreground">{title}</span>
            <div className="flex items-center gap-3 mt-1">
              <span className="text-sm text-muted-foreground">Some Journal</span>
              <span className="font-mono text-xs text-muted-foreground">{2025 - i}</span>
            </div>
          </AccentBlock>
        </li>
      ))}
    </ul>
  );
}
