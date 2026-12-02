import type { ReactNode } from "react";
import { ExternalLink as ExternalLinkIcon } from "lucide-react";
import { cn } from "../lib/utils";

export interface LinkCardProps {
  href: string;
  title: ReactNode;
  /** Shown under the title, clamped to two lines. */
  description?: ReactNode;
  /** Bottom row of small facts; use `LinkCard.Meta` for each. */
  meta?: ReactNode;
  /** Open in a new tab. Default `true`. */
  external?: boolean;
  className?: string;
}

/**
 * Bordered card that is a single link: title, description and a row of small facts. The
 * title turns primary and an icon appears on hover. Lay several out in a grid.
 */
export function LinkCard({ href, title, description, meta, external = true, className }: LinkCardProps) {
  return (
    <a
      href={href}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      className={cn("group block border border-border/50 p-4 hover:border-primary/40 transition-colors", className)}
    >
      <div className="flex items-baseline gap-2 mb-1">
        <span className="text-base font-semibold text-foreground group-hover:text-primary transition-colors">
          {title}
        </span>
        <ExternalLinkIcon
          aria-hidden
          className="h-3 w-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity shrink-0"
        />
      </div>
      {description && <p className="text-sm text-muted-foreground mb-2 line-clamp-2">{description}</p>}
      {meta && <div className="flex items-center gap-3">{meta}</div>}
    </a>
  );
}

/** One fact in a `LinkCard`'s bottom row: small mono text, optionally after an icon. */
LinkCard.Meta = function LinkCardMeta({ children }: { children: ReactNode }) {
  return <span className="font-mono text-xs text-muted-foreground flex items-center gap-1">{children}</span>;
};
