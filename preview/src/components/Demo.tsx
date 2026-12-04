import { getExample } from "@preview/docs/examples";
import type { ExampleDoc } from "@preview/docs/types";
import { SectionHeading, cn } from "@cochaviz/site-theme";
import { CodeBlock } from "./CodeBlock";

// `transform` makes the box the containing block of `fixed` descendants, so a TopBar or
// ReadingProgress demo stays inside it. The dotted ground marks it as a page.
const CONTAINED =
  "relative h-72 overflow-auto [transform:translateZ(0)] bg-background " +
  "bg-[radial-gradient(hsl(var(--border))_1px,transparent_1px)] [background-size:16px_16px]";

/** A live example and its source. */
export function Demo({ example }: { example: ExampleDoc }) {
  const { file, title, description, frame = "inline" } = example;
  const { Component, source } = getExample(file);

  return (
    <figure className="mb-10">
      {title && <SectionHeading as="h3">{title}</SectionHeading>}
      {description && <div className="text-sm text-muted-foreground mb-3">{description}</div>}
      {frame !== "code" && (
        <div className={cn("border border-b-0 border-border", frame === "contained" ? CONTAINED : "p-6 md:p-8")}>
          <Component />
        </div>
      )}
      <CodeBlock code={source} />
    </figure>
  );
}
