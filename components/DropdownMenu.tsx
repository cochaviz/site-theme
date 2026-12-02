import {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from "react";
import { cn } from "../lib/utils";
import { focusRing, panel } from "../lib/styles";
import { place, popoverAttr, type Align } from "../lib/popover";
import { mergeRefs, Slot } from "./Slot";

interface MenuContext {
  open: boolean;
  setOpen: (open: boolean, focus?: "first" | "last" | "trigger") => void;
  triggerRef: React.MutableRefObject<HTMLElement | null>;
  menuId: string;
  triggerId: string;
  focusTarget: React.MutableRefObject<"first" | "last" | null>;
  /** When the browser last closed the menu itself (a click outside, which may be on the trigger). */
  dismissedAt: React.MutableRefObject<number>;
}

const Ctx = createContext<MenuContext | null>(null);
function useMenu() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("DropdownMenu parts must be inside a DropdownMenu");
  return ctx;
}

/**
 * A menu of actions or links that opens from a button: compose `DropdownMenuTrigger`,
 * `DropdownMenuContent` and `DropdownMenuItem`s (with `DropdownMenuLabel` and
 * `DropdownMenuSeparator`). Arrow keys move through the items, typing a letter jumps to an
 * item, Escape or a click outside closes it and focus returns to the trigger.
 */
export function DropdownMenu({ children }: { children: ReactNode }) {
  const [open, setOpenState] = useState(false);
  const triggerRef = useRef<HTMLElement | null>(null);
  const focusTarget = useRef<"first" | "last" | null>(null);
  const dismissedAt = useRef(0);
  const menuId = useId();
  const triggerId = useId();
  const setOpen = useCallback((next: boolean, focus?: "first" | "last" | "trigger") => {
    focusTarget.current = next ? (focus === "last" ? "last" : "first") : null;
    setOpenState(next);
    if (!next && focus === "trigger") triggerRef.current?.focus();
  }, []);
  return <Ctx.Provider value={{ open, setOpen, triggerRef, menuId, triggerId, focusTarget, dismissedAt }}>{children}</Ctx.Provider>;
}

export interface DropdownMenuTriggerProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Use the only child (e.g. a `Button`) as the trigger. */
  asChild?: boolean;
}

export const DropdownMenuTrigger = forwardRef<HTMLButtonElement, DropdownMenuTriggerProps>(
  ({ asChild = false, onClick, onKeyDown, className, ...props }, ref) => {
    const { open, setOpen, triggerRef, menuId, triggerId, dismissedAt } = useMenu();
    const shared = {
      id: triggerId,
      "aria-haspopup": "menu" as const,
      "aria-expanded": open,
      "aria-controls": open ? menuId : undefined,
      "data-state": open ? "open" : "closed",
      onClick: (e: MouseEvent<HTMLButtonElement>) => {
        onClick?.(e);
        // A click on the trigger of an open menu first closes it as a click outside.
        if (!e.defaultPrevented && Date.now() - dismissedAt.current > 250) setOpen(!open);
      },
      onKeyDown: (e: KeyboardEvent<HTMLButtonElement>) => {
        onKeyDown?.(e);
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
          e.preventDefault();
          setOpen(true, e.key === "ArrowUp" ? "last" : "first");
        }
      },
    };
    if (asChild) return <Slot ref={mergeRefs(ref, triggerRef) as never} className={className} {...shared} {...(props as object)} />;
    return (
      <button
        ref={mergeRefs(ref, triggerRef)}
        type="button"
        className={cn("inline-flex items-center", focusRing, className)}
        {...shared}
        {...props}
      />
    );
  },
);
DropdownMenuTrigger.displayName = "DropdownMenuTrigger";

export interface DropdownMenuContentProps extends HTMLAttributes<HTMLDivElement> {
  /** Edge of the trigger to line up with. Default `"start"`. */
  align?: Align;
}

const itemSelector = '[role="menuitem"]:not([aria-disabled="true"])';

export function DropdownMenuContent({ align = "start", className, children, onKeyDown, ...props }: DropdownMenuContentProps) {
  const { open, setOpen, triggerRef, menuId, triggerId, focusTarget, dismissedAt } = useMenu();
  const menu = useRef<HTMLDivElement>(null);
  const typed = useRef({ text: "", at: 0 });

  const items = () => Array.from(menu.current?.querySelectorAll<HTMLElement>(itemSelector) ?? []);

  useLayoutEffect(() => {
    const el = menu.current;
    if (!el) return;
    if (open) {
      if (!el.matches(":popover-open")) el.showPopover?.();
      if (triggerRef.current) place(triggerRef.current, el, "bottom", align);
      const list = items();
      (focusTarget.current === "last" ? list[list.length - 1] : list[0])?.focus();
    } else if (el.matches(":popover-open")) {
      el.hidePopover?.();
    }
  }, [open, align, triggerRef, focusTarget]);

  // The browser closes an auto popover on Escape or a click outside: follow it.
  useEffect(() => {
    const el = menu.current;
    if (!el) return;
    const onToggle = (e: Event) => {
      if ((e as ToggleEvent).newState === "closed") {
        dismissedAt.current = Date.now();
        setOpen(false);
      }
    };
    el.addEventListener("toggle", onToggle);
    return () => el.removeEventListener("toggle", onToggle);
  }, [setOpen, dismissedAt]);

  useEffect(() => {
    if (!open) return;
    const reposition = () => menu.current && triggerRef.current && place(triggerRef.current, menu.current, "bottom", align);
    window.addEventListener("resize", reposition);
    window.addEventListener("scroll", reposition, true);
    return () => {
      window.removeEventListener("resize", reposition);
      window.removeEventListener("scroll", reposition, true);
    };
  }, [open, align, triggerRef]);

  const handleKey = (e: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(e);
    const list = items();
    const i = list.indexOf(document.activeElement as HTMLElement);
    const go = (n: number) => list[(n + list.length) % list.length]?.focus();
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        go(i + 1);
        break;
      case "ArrowUp":
        e.preventDefault();
        go(i - 1);
        break;
      case "Home":
        e.preventDefault();
        go(0);
        break;
      case "End":
        e.preventDefault();
        go(list.length - 1);
        break;
      case "Escape":
        e.preventDefault();
        setOpen(false, "trigger");
        break;
      case "Tab":
        setOpen(false);
        break;
      default:
        if (e.key.length === 1 && /\S/.test(e.key)) {
          const now = Date.now();
          typed.current.text = (now - typed.current.at < 600 ? typed.current.text : "") + e.key.toLowerCase();
          typed.current.at = now;
          list.find((el) => el.textContent?.trim().toLowerCase().startsWith(typed.current.text))?.focus();
        }
    }
  };

  return (
    <div
      ref={menu}
      id={menuId}
      role="menu"
      aria-labelledby={triggerId}
      {...popoverAttr("auto")}
      onKeyDown={handleKey}
      className={cn(panel, "min-w-44 p-1", !open && "hidden", className)}
      {...props}
    >
      {open && children}
    </div>
  );
}

export interface DropdownMenuItemProps extends Omit<HTMLAttributes<HTMLElement>, "onSelect"> {
  /** Called when the item is chosen (click, Enter or Space); the menu then closes. */
  onSelect?: () => void;
  disabled?: boolean;
  /** Use the only child (e.g. a router `Link`) as the item. */
  asChild?: boolean;
  /** Red, for an item that deletes or revokes. */
  destructive?: boolean;
}

export const DropdownMenuItem = forwardRef<HTMLElement, DropdownMenuItemProps>(
  ({ onSelect, disabled = false, asChild = false, destructive = false, className, onClick, onKeyDown, ...props }, ref) => {
    const { setOpen } = useMenu();
    const choose = () => {
      if (disabled) return;
      onSelect?.();
      setOpen(false, "trigger");
    };
    const shared = {
      ref,
      role: "menuitem",
      tabIndex: -1,
      "aria-disabled": disabled || undefined,
      className: cn(
        "flex w-full cursor-pointer select-none items-center gap-2 px-2.5 py-1.5 text-left text-sm text-foreground outline-none transition-colors focus:bg-muted hover:bg-muted [&_svg]:h-4 [&_svg]:w-4 [&_svg]:shrink-0 [&_svg]:text-muted-foreground",
        disabled && "cursor-default opacity-50 hover:bg-transparent",
        destructive && "text-destructive [&_svg]:text-destructive",
        className,
      ),
      onClick: (e: MouseEvent<HTMLElement>) => {
        onClick?.(e as never);
        if (disabled) {
          e.preventDefault();
          return;
        }
        if (!e.defaultPrevented) choose();
      },
      onKeyDown: (e: KeyboardEvent<HTMLElement>) => {
        onKeyDown?.(e as never);
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          if (asChild && !disabled) (e.currentTarget as HTMLElement).click();
          else choose();
        }
      },
    };
    if (asChild) return <Slot {...shared} {...(props as object)} />;
    return <div {...(shared as object)} {...props} />;
  },
);
DropdownMenuItem.displayName = "DropdownMenuItem";

/** A non-interactive heading inside the menu (e.g. who is signed in). */
export function DropdownMenuLabel({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("px-2.5 py-1.5 text-xs text-muted-foreground", className)} {...props} />;
}

export function DropdownMenuSeparator({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div role="separator" className={cn("-mx-1 my-1 border-t border-border", className)} {...props} />;
}
