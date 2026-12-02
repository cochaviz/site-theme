import type { HTMLAttributes } from "react";
import { cn } from "../lib/utils";

export interface ProgressProps extends HTMLAttributes<HTMLDivElement> {
  /** 0 to 100; `null` or left out for indeterminate (work of unknown size). */
  value?: number | null;
}

/**
 * A thin track with a primary bar. Without a value a short bar slides along it instead
 * (standing still with reduced motion). Label it with `aria-label`.
 */
export function Progress({ value, className, ...props }: ProgressProps) {
  const known = typeof value === "number";
  const pct = known ? Math.min(100, Math.max(0, value)) : 0;
  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={known ? Math.round(pct) : undefined}
      className={cn("relative h-1 w-full overflow-hidden bg-muted", className)}
      {...props}
    >
      {known ? (
        <div className="h-full bg-primary transition-[width] duration-300" style={{ width: `${pct}%` }} />
      ) : (
        <div className="absolute inset-y-0 w-1/3 bg-primary motion-safe:animate-[theme-indeterminate_1.4s_ease-in-out_infinite]" />
      )}
    </div>
  );
}
