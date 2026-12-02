import type { HTMLAttributes } from "react";
import { cn } from "../lib/utils";

/**
 * A pulsing block in the shape of content that is loading, so the page keeps its layout.
 * Size it with classes (`h-4 w-32`). Hidden from screen readers: mark the region that is
 * loading with `aria-busy` instead.
 */
export function Skeleton({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div aria-hidden className={cn("animate-pulse bg-muted", className)} {...props} />;
}
