import { forwardRef, type AnchorHTMLAttributes } from "react";
import { SquareArrowOutUpRight } from "lucide-react";
import { cn } from "../lib/utils";

const variants = {
  /** Small mono link in muted text, for rows of profile links. */
  muted: "inline-flex items-center gap-1 font-mono text-xs text-muted-foreground hover:text-primary transition-colors",
  /** Primary-coloured link inside running text; doesn't wrap. */
  inline: "whitespace-nowrap text-primary hover:underline",
  /** No styling of its own: just the new tab and the icon. */
  plain: "",
} as const;

export interface ExternalLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  /** Default `"muted"`. */
  variant?: keyof typeof variants;
  /** Show the ↗ icon after the text. Default `true`. */
  icon?: boolean;
}

/** Opens in a new tab (with `rel="noopener noreferrer"`) and ends in a ↗ icon. */
export const ExternalLink = forwardRef<HTMLAnchorElement, ExternalLinkProps>(
  ({ variant = "muted", icon = true, className, children, ...props }, ref) => (
    <a ref={ref} target="_blank" rel="noopener noreferrer" className={cn(variants[variant], className)} {...props}>
      {children}
      {icon && <ExternalIcon className={variant === "muted" ? undefined : "inline-block ml-1 align-[0.05em]"} />}
    </a>
  ),
);
ExternalLink.displayName = "ExternalLink";

/** The ↗ icon `ExternalLink` and `ButtonLink` use, sized for small text. */
export function ExternalIcon({ className }: { className?: string }) {
  return <SquareArrowOutUpRight aria-hidden className={cn("h-3 w-3 shrink-0", className)} />;
}
