import { forwardRef, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cn } from "../lib/utils";
import { focusRing } from "../lib/styles";
import { Slot } from "./Slot";

const VARIANTS = {
  /** Primary-outlined, filling on hover (`.btn-outline-primary`): the main action of a view. */
  primary: "border-primary bg-background text-primary hover:bg-primary hover:text-primary-foreground",
  /** Bordered and muted, turning primary on hover (like `BarButton`): most buttons. */
  outline: "border-border bg-background text-muted-foreground hover:border-primary hover:text-primary",
  /** No border until hovered: toolbars, rows of small actions. */
  ghost: "border-transparent bg-transparent text-muted-foreground hover:bg-muted hover:text-foreground",
  /** Red-outlined, filling on hover: confirms something that can't be undone. */
  destructive: "border-destructive bg-background text-destructive hover:bg-destructive hover:text-destructive-foreground",
  /** Quiet "Delete" or "Revoke" in a list: bordered, red on hover. */
  "destructive-outline":
    "border-border bg-background text-muted-foreground hover:border-destructive hover:text-destructive",
  /** Looks like a link. */
  link: "border-transparent bg-transparent px-0 text-primary underline-offset-4 hover:underline",
} as const;

const SIZES = {
  sm: "h-7 px-2.5 text-xs gap-1.5",
  md: "h-[1.875rem] px-3 text-xs gap-2",
  lg: "h-11 px-6 text-sm gap-2",
  icon: "h-[1.875rem] w-[1.875rem] p-0",
  "icon-sm": "h-7 w-7 p-0",
} as const;

export type ButtonVariant = keyof typeof VARIANTS;
export type ButtonSize = keyof typeof SIZES;

/** A button's classes, for an element `Button` can't render (prefer `asChild`). */
export function buttonClassName({ variant = "outline", size = "md" }: { variant?: ButtonVariant; size?: ButtonSize } = {}) {
  return cn(
    "inline-flex shrink-0 select-none items-center justify-center whitespace-nowrap border font-mono font-normal lowercase transition-colors disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 [&_svg]:h-4 [&_svg]:w-4 [&_svg]:shrink-0",
    focusRing,
    VARIANTS[variant],
    SIZES[size],
  );
}

type LinkAttributes = Pick<AnchorHTMLAttributes<HTMLAnchorElement>, "download" | "target" | "rel">;

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, LinkAttributes {
  /** Default `"outline"`. */
  variant?: ButtonVariant;
  /** Default `"md"`; `"icon"` / `"icon-sm"` are square, for a lone icon (give it an `aria-label`). */
  size?: ButtonSize;
  /** Render the only child (e.g. a router `Link`) with the button's look, instead of a `<button>`. */
  asChild?: boolean;
  /** Render an `<a href>`; `download`, `target` and `rel` go with it. */
  href?: string;
  /** Disable it and show a spinner before the label. */
  loading?: boolean;
  children?: ReactNode;
}

/**
 * Mono, square-cornered button with a lowercase label, like the sites' bar buttons and calls
 * to action. Never filled until hovered. A `<button type="button">` unless you say
 * otherwise, so it never submits a form by accident: give the one that saves `type="submit"`.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { variant, size, asChild = false, href, loading = false, download, target, rel, className, children, disabled, type, ...props },
    ref,
  ) => {
    const classes = cn(buttonClassName({ variant, size }), className);
    if (asChild) {
      return (
        <Slot ref={ref as never} className={classes} {...(props as object)}>
          {children}
        </Slot>
      );
    }
    const content = (
      <>
        {loading && (
          <span aria-hidden className="h-3.5 w-3.5 animate-spin rounded-full border-[1.5px] border-current border-r-transparent" />
        )}
        {children}
      </>
    );
    if (href !== undefined) {
      return (
        <a
          ref={ref as never}
          href={disabled || loading ? undefined : href}
          aria-disabled={disabled || loading || undefined}
          download={download}
          target={target}
          rel={rel ?? (target === "_blank" ? "noopener noreferrer" : undefined)}
          className={classes}
          // Via unknown: sites compile with strict off, where the direct cast is rejected.
          {...(props as unknown as AnchorHTMLAttributes<HTMLAnchorElement>)}
        >
          {content}
        </a>
      );
    }
    return (
      <button
        ref={ref}
        type={type ?? "button"}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        className={classes}
        {...props}
      >
        {content}
      </button>
    );
  },
);
Button.displayName = "Button";
