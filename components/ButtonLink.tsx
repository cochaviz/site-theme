import { forwardRef, type AnchorHTMLAttributes } from "react";
import { cn } from "../lib/utils";
import { ExternalIcon } from "./ExternalLink";

export interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  /** Open in a new tab and end in a ↗ icon. */
  external?: boolean;
}

/**
 * Primary-outlined mono link that fills on hover: the sites' call to action (`.btn-outline-primary`).
 * Line several up in a `flex flex-wrap gap-2` row.
 */
export const ButtonLink = forwardRef<HTMLAnchorElement, ButtonLinkProps>(
  ({ external = false, className, children, ...props }, ref) => (
    <a
      ref={ref}
      className={cn("btn-outline-primary", className)}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      {...props}
    >
      {children}
      {external && <ExternalIcon />}
    </a>
  ),
);
ButtonLink.displayName = "ButtonLink";
