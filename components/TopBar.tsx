import type { ReactNode } from "react";
import { useHideOnScroll } from "../hooks/useHideOnScroll";
import { cn } from "../lib/utils";

export interface TopBarProps {
  children: ReactNode;
  /** Corner to pin the bar to. Default `"right"`. */
  side?: "left" | "right";
  className?: string;
}

/**
 * Fixed row of buttons (usually `BarButton`s and the `ThemeToggle`) in a top corner. On
 * mobile it slides away while scrolling down and returns on scrolling up.
 */
export function TopBar({ children, side = "right", className }: TopBarProps) {
  const hidden = useHideOnScroll();

  return (
    <div
      className={cn(
        "fixed top-6 z-50 transition-all duration-300 md:translate-y-0 md:opacity-100",
        side === "right" ? "right-6" : "left-6",
        hidden ? "-translate-y-4 opacity-0 pointer-events-none" : "translate-y-0 opacity-100",
        className,
      )}
    >
      <div className="flex items-center gap-2">{children}</div>
    </div>
  );
}
