import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../lib/utils";

export interface EmptyStateProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  /** What is empty, in one short sentence. */
  title: ReactNode;
  /** An icon above the title. */
  icon?: ReactNode;
  /** A button or link: the way out. */
  action?: ReactNode;
  /** `"sm"` drops the frame and most padding, for inside a table or card. Default `"md"`. */
  size?: "sm" | "md";
}

/**
 * What a list, table or page shows when there is nothing to show: what is empty, why (as
 * children) and what to do (as `action`). In a dashed frame, like the sites' section rules.
 */
export function EmptyState({ title, icon, action, size = "md", className, children, ...props }: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-2 text-center",
        size === "md" ? "border border-dashed border-[hsl(var(--section-line))] px-6 py-12" : "px-4 py-8",
        className,
      )}
      {...props}
    >
      {icon && <div className="mb-1 text-muted-foreground [&_svg]:h-6 [&_svg]:w-6">{icon}</div>}
      <p className={cn("text-muted-foreground", size === "sm" && "text-sm")}>{title}</p>
      {children && <div className="max-w-prose text-sm text-muted-foreground">{children}</div>}
      {action && <div className="mt-3">{action}</div>}
    </div>
  );
}
