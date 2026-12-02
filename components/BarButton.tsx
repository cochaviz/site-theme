import { forwardRef, type AnchorHTMLAttributes, type ButtonHTMLAttributes } from "react";
import { cn } from "../lib/utils";

/**
 * The look of a top-bar button, for elements `BarButton` can't render itself (such as a
 * router `Link`). Fixed width, so a row of them lines up; add `w-auto` for longer labels.
 */
export const barButtonClassName =
  "font-mono text-xs border border-border bg-background px-3 py-1.5 w-16 text-center text-muted-foreground hover:text-primary hover:border-primary transition-colors inline-flex items-center justify-center";

export type BarButtonProps =
  | ({ href: string } & AnchorHTMLAttributes<HTMLAnchorElement>)
  | ({ href?: undefined } & ButtonHTMLAttributes<HTMLButtonElement>);

/**
 * Small bordered mono button for the `TopBar`: a link when given `href`, otherwise a
 * `<button type="button">`. Give it an `aria-label` when the label is terse ("rss", "pdf").
 */
export const BarButton = forwardRef<HTMLAnchorElement & HTMLButtonElement, BarButtonProps>(
  ({ className, ...props }, ref) => {
    const classes = cn(barButtonClassName, className);
    // (Casts, not narrowing on `href`: consumers may compile without strictNullChecks.)
    if (props.href !== undefined) {
      return <a ref={ref} className={classes} {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)} />;
    }
    const { type = "button", ...rest } = props as ButtonHTMLAttributes<HTMLButtonElement>;
    return <button ref={ref} type={type} className={classes} {...rest} />;
  },
);
BarButton.displayName = "BarButton";
