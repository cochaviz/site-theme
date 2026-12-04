import { useState } from "react";
import { BarButton, cn } from "@cochaviz/site-theme";

/** Source code, with a copy button. */
export function CodeBlock({ code, className }: { code: string; className?: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className={cn("relative bg-[hsl(var(--code-bg))] border border-[hsl(var(--code-border))]", className)}>
      <BarButton
        onClick={copy}
        className="absolute top-2 right-2 bg-[hsl(var(--code-bg))]"
        aria-label="Copy code"
      >
        {copied ? "copied" : "copy"}
      </BarButton>
      <pre className="overflow-x-auto p-4 pr-24 font-mono text-[0.8rem] leading-relaxed text-foreground">
        <code>{code}</code>
      </pre>
    </div>
  );
}
