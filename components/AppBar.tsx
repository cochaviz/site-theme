import { forwardRef, type AnchorHTMLAttributes, type ReactNode } from "react";
import { cn } from "../lib/utils";
import { focusRing } from "../lib/styles";
import { Slot } from "./Slot";

export interface AppBarProps {
  /** The app's name or mark, usually a link home (see `AppBarBrand`). */
  brand: ReactNode;
  /** The main navigation: `AppBarLink`s (or menus styled with `appBarLinkClassName`). */
  children?: ReactNode;
  /** On the right: the `ThemeToggle`, the user's menu. */
  actions?: ReactNode;
  /** Classes for the bar's inner row, e.g. its width (default `max-w-7xl`). */
  className?: string;
}

/**
 * The top bar of an app (where a content site has the `TopBar`): the name on the left, the
 * main navigation next to it (mono links, sentence case), and bar buttons on the right. Sticky,
 * on the page's own ground with no rule, like baplparse's header. On phones the navigation
 * moves to a second row that scrolls sideways.
 */
export function AppBar({ brand, children, actions, className }: AppBarProps) {
  return (
    <header className="sticky top-0 z-40 bg-background">
      <div className={cn("mx-auto flex w-full max-w-7xl flex-wrap items-center gap-x-6 px-4 sm:px-6", className)}>
        <div className="flex h-14 shrink-0 items-center">{brand}</div>
        {children && (
          <nav
            aria-label="Main"
            className="order-last -mx-4 flex w-[calc(100%+2rem)] items-center gap-5 overflow-x-auto px-4 pb-3 sm:order-none sm:mx-0 sm:h-14 sm:w-auto sm:px-0 sm:pb-0"
          >
            {children}
          </nav>
        )}
        <div className="ml-auto flex h-14 items-center gap-2">{actions}</div>
      </div>
    </header>
  );
}

export interface AppBarBrandProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Use the only child (e.g. a router `Link`) as the link. */
  asChild?: boolean;
}

/** The app's name in mono, as a link home. */
export const AppBarBrand = forwardRef<HTMLAnchorElement, AppBarBrandProps>(({ asChild = false, className, ...props }, ref) => {
  const classes = cn("font-mono text-base font-medium tracking-tight text-foreground transition-colors hover:text-primary", focusRing, className);
  if (asChild) return <Slot ref={ref as never} className={classes} {...(props as object)} />;
  return <a ref={ref} className={classes} {...props} />;
});
AppBarBrand.displayName = "AppBarBrand";

/** The classes of an `AppBarLink`, for an element that can't be one (a menu trigger). */
export function appBarLinkClassName(active = false) {
  return cn(
    // Mono in sentence case (no caps, like the headings), underlined in primary when active.
    "inline-flex shrink-0 items-center gap-1 whitespace-nowrap font-mono text-sm text-muted-foreground transition-colors hover:text-foreground [&_svg]:h-3.5 [&_svg]:w-3.5",
    active && "text-foreground underline decoration-primary decoration-2 underline-offset-[6px]",
    focusRing,
  );
}

export interface AppBarLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** The current section: underlined in primary, and `aria-current="page"`. */
  active?: boolean;
  /** Use the only child (e.g. a router `Link`) as the link. */
  asChild?: boolean;
}

/** A link in the `AppBar`'s navigation. */
export const AppBarLink = forwardRef<HTMLAnchorElement, AppBarLinkProps>(({ active = false, asChild = false, className, ...props }, ref) => {
  const shared = { className: cn(appBarLinkClassName(active), className), "aria-current": active ? ("page" as const) : undefined };
  if (asChild) return <Slot ref={ref as never} {...shared} {...(props as object)} />;
  return <a ref={ref} {...shared} {...props} />;
});
AppBarLink.displayName = "AppBarLink";
