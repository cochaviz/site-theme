import type { HTMLAttributes } from "react";
import { cn } from "../lib/utils";

export interface SeparatorProps extends HTMLAttributes<HTMLDivElement> {
  /** Default `"horizontal"`. */
  orientation?: "horizontal" | "vertical";
  /** Dashed, like the section rules. Default `false`. */
  dashed?: boolean;
  /** Only visual (default): hidden from screen readers. */
  decorative?: boolean;
}

/** A hairline between groups of content or controls. */
export function Separator({ orientation = "horizontal", dashed = false, decorative = true, className, ...props }: SeparatorProps) {
  return (
    <div
      role={decorative ? "none" : "separator"}
      aria-orientation={decorative ? undefined : orientation}
      className={cn(
        "shrink-0 border-border",
        orientation === "horizontal" ? "w-full border-t" : "h-full self-stretch border-l",
        dashed && "border-dashed",
        className,
      )}
      {...props}
    />
  );
}
