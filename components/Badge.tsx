import type { HTMLAttributes } from "react";
import { cn } from "../lib/utils";

/** Dashed, muted mono label for a status ("hidden", "draft") next to metadata. */
export function Badge({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "border border-dashed border-[hsl(var(--code-muted))] px-1.5 py-0.5 font-mono text-xs uppercase tracking-wide text-[hsl(var(--code-muted))]",
        className,
      )}
      {...props}
    />
  );
}
