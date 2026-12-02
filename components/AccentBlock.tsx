import type { HTMLAttributes } from "react";
import { cn } from "../lib/utils";

export interface AccentBlockProps extends HTMLAttributes<HTMLDivElement> {
  /** Fainter rule, for long lists. */
  subtle?: boolean;
}

/** Content set off by a primary-tinted rule on its left: list items, short callouts. */
export function AccentBlock({ subtle = false, className, ...props }: AccentBlockProps) {
  return (
    <div
      className={cn("border-l-2 pl-4", subtle ? "border-primary/20" : "border-primary/30 py-1", className)}
      {...props}
    />
  );
}
