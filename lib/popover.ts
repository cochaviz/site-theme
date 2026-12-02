// Internal: floating content (menus, tooltips) in the browser's top layer, placed next to
// its trigger. Positions are set through element.style, which a strict Content-Security-
// Policy allows (unlike <style> elements or style="" in HTML).

export type Side = "top" | "bottom";
export type Align = "start" | "center" | "end";

/** Props that make an element a popover; spread on it (the attribute isn't in React 18's types). */
export function popoverAttr(mode: "auto" | "manual") {
  return { popover: mode } as Record<string, string>;
}

const GAP = 6;
const MARGIN = 8;

/**
 * Places `floating` (position: fixed, in the top layer) beside `anchor`: on `side`, flipping
 * to the other side when there is no room, aligned to `align`, and kept inside the window.
 */
export function place(anchor: Element, floating: HTMLElement, side: Side = "bottom", align: Align = "start") {
  const a = anchor.getBoundingClientRect();
  const f = floating.getBoundingClientRect();
  const vw = window.innerWidth;
  const vh = window.innerHeight;

  let top = side === "bottom" ? a.bottom + GAP : a.top - f.height - GAP;
  if (side === "bottom" && top + f.height > vh - MARGIN && a.top - f.height - GAP >= MARGIN) {
    top = a.top - f.height - GAP;
  } else if (side === "top" && top < MARGIN && a.bottom + GAP + f.height <= vh - MARGIN) {
    top = a.bottom + GAP;
  }

  let left = align === "start" ? a.left : align === "end" ? a.right - f.width : a.left + a.width / 2 - f.width / 2;
  left = Math.min(Math.max(left, MARGIN), Math.max(MARGIN, vw - f.width - MARGIN));
  top = Math.min(Math.max(top, MARGIN), Math.max(MARGIN, vh - f.height - MARGIN));

  floating.style.position = "fixed";
  floating.style.margin = "0";
  floating.style.inset = "auto";
  floating.style.top = `${Math.round(top)}px`;
  floating.style.left = `${Math.round(left)}px`;
}
