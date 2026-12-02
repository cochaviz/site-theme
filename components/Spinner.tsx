import type { HTMLAttributes } from "react";
import { cn } from "../lib/utils";

const SIZES = { sm: "h-3.5 w-3.5 border-[1.5px]", md: "h-5 w-5 border-2", lg: "h-8 w-8 border-2" } as const;

export interface SpinnerProps extends HTMLAttributes<HTMLSpanElement> {
  /** Default `"md"`. */
  size?: keyof typeof SIZES;
  /**
   * What is loading, for screen readers and (unless `null`) shown beside it. Default
   * `"Loading"`, read but not shown; pass `null` when the text next to it says it already.
   */
  label?: string | null;
  /** Show the label beside the spinner. Default `false`. */
  showLabel?: boolean;
}

/** A turning ring in the current text colour, for work that takes a moment. */
export function Spinner({ size = "md", label = "Loading", showLabel = false, className, ...props }: SpinnerProps) {
  return (
    <span
      role={label ? "status" : undefined}
      className={cn("inline-flex items-center gap-2 text-sm text-muted-foreground", className)}
      {...props}
    >
      <span
        aria-hidden
        className={cn("inline-block shrink-0 animate-spin rounded-full border-current border-r-transparent", SIZES[size])}
      />
      {label && <span className={showLabel ? undefined : "sr-only"}>{label}</span>}
    </span>
  );
}
