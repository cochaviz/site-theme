import {
  Children,
  cloneElement,
  isValidElement,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ReactElement,
  type ReactNode,
} from "react";
import { cn } from "../lib/utils";
import { panel } from "../lib/styles";
import { place, popoverAttr, type Align, type Side } from "../lib/popover";
import { mergeRefs } from "./Slot";

export interface TooltipProps {
  /** What the tooltip says. */
  content: ReactNode;
  /** One focusable element (a button, a link) that shows the tooltip on hover and focus. */
  children: ReactElement;
  /** Default `"top"`; flips when there is no room. */
  side?: Side;
  /** Default `"center"`. */
  align?: Align;
  /** Milliseconds of hover before it shows. Default 300. */
  delay?: number;
  /** Classes for the tooltip panel (e.g. `max-w-xl`). */
  className?: string;
}

function focusVisible(el: HTMLElement) {
  try {
    return el.matches(":focus-visible");
  } catch {
    return true;
  }
}

/**
 * A short explanation that appears beside an element on hover or keyboard focus, and goes
 * on Escape or a click (and stays away when focus comes back to the element, e.g. from a
 * dialog the click opened). Supplementary only: it isn't reachable on touch screens, so don't hide
 * anything essential in it. The trigger is described by it for screen readers.
 */
export function Tooltip({ content, children, side = "top", align = "center", delay = 300, className }: TooltipProps) {
  const id = useId();
  const trigger = useRef<HTMLElement | null>(null);
  const tip = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [open, setOpen] = useState(false);
  // Set by a click on the trigger: the focus it gets back afterwards (when the dialog it opened
  // closes) shouldn't reopen the tooltip.
  const clicked = useRef(false);

  const show = useCallback(
    (now = false) => {
      clearTimeout(timer.current);
      if (now) setOpen(true);
      else timer.current = setTimeout(() => setOpen(true), delay);
    },
    [delay],
  );
  const hide = useCallback(() => {
    clearTimeout(timer.current);
    setOpen(false);
  }, []);

  useLayoutEffect(() => {
    const el = tip.current;
    if (!el || !trigger.current) return;
    if (open) {
      if (!el.matches(":popover-open")) el.showPopover?.();
      place(trigger.current, el, side, align);
    } else if (el.matches(":popover-open")) {
      el.hidePopover?.();
    }
  }, [open, side, align]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && hide();
    const onScroll = () => hide();
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, true);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll, true);
    };
  }, [open, hide]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const child = Children.only(children);
  if (!isValidElement(child)) return child;
  const own = child.props as Record<string, (...a: unknown[]) => void> & { "aria-describedby"?: string };
  const call = (name: string, ...args: unknown[]) => own[name]?.(...args);
  const childRef = ((child.props as { ref?: unknown }).ref ?? (child as unknown as { ref?: unknown }).ref) as never;

  return (
    <>
      {cloneElement(child as ReactElement<Record<string, unknown>>, {
        ref: mergeRefs(trigger, childRef),
        "aria-describedby": [own["aria-describedby"], open ? id : undefined].filter(Boolean).join(" ") || undefined,
        onMouseEnter: (e: unknown) => {
          call("onMouseEnter", e);
          clicked.current = false;
          show();
        },
        onMouseLeave: (e: unknown) => (call("onMouseLeave", e), hide()),
        onFocus: (e: { currentTarget: HTMLElement }) => {
          call("onFocus", e);
          const returning = clicked.current;
          clicked.current = false;
          // keyboard focus only: a mouse already shows it on hover
          if (!returning && focusVisible(e.currentTarget)) show(true);
        },
        onBlur: (e: unknown) => (call("onBlur", e), hide()),
        onClick: (e: unknown) => {
          call("onClick", e);
          clicked.current = true;
          hide();
        },
      })}
      <div
        ref={tip}
        id={id}
        role="tooltip"
        {...popoverAttr("manual")}
        // Reset what it inherits from where it sits in the DOM (e.g. a table header's caps and mono).
        className={cn(panel, "pointer-events-none max-w-xs whitespace-normal px-2.5 py-1.5 text-left font-sans text-xs font-normal normal-case leading-snug tracking-normal", !open && "hidden", className)}
      >
        {/* Only while open: a page can have hundreds of tooltips (a grid's cells) */}
        {open && content}
      </div>
    </>
  );
}
