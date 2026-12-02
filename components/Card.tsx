import type { HTMLAttributes } from "react";
import { cn } from "../lib/utils";

/**
 * A bordered panel on the card ground, for a self-contained unit on a page: a result, a
 * group, a form. Compose it from `CardHeader` (with `CardTitle`, `CardDescription` and
 * actions), `CardContent` and `CardFooter`.
 */
export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("border border-border bg-card text-card-foreground", className)} {...props} />;
}

/** Title row: the title (and description) on the left, anything else on the right. */
export function CardHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex flex-wrap items-start justify-between gap-x-4 gap-y-2 px-5 pt-5", className)} {...props} />;
}

export function CardTitle({ className, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return <h3 className={cn("text-base font-semibold leading-tight text-foreground", className)} {...props} />;
}

export function CardDescription({ className, ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn("mt-1 text-sm text-muted-foreground", className)} {...props} />;
}

export function CardContent({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("px-5 py-5", className)} {...props} />;
}

/** Bottom row of actions, set off by a dashed rule. */
export function CardFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("flex flex-wrap items-center gap-2 border-t border-dashed border-[hsl(var(--section-line))] px-5 py-3", className)}
      {...props}
    />
  );
}
