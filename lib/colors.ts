import { useEffect, useState } from "react";

/**
 * Token colours for code that can't use CSS variables, such as a canvas chart:
 * `themeColor("primary")` is the resolved colour of `--primary` ("hsl(270 60% 63%)").
 * `el` decides which theme applies (default `<html>`). Read again after the theme changes:
 * `useThemeChange()` gives a value that changes with it.
 */
export function themeColor(token: string, el?: Element | null): string {
  const target = el ?? (typeof document !== "undefined" ? document.documentElement : null);
  if (!target) return "";
  const value = getComputedStyle(target).getPropertyValue(`--${token.replace(/^--/, "")}`).trim();
  return value ? `hsl(${value})` : "";
}

/** Number of categorical chart colours (`--chart-1` … `--chart-8`). */
export const CHART_COLOR_COUNT = 8;

/** Categorical colour `index` (0-based, wrapping), resolved for `el`'s theme. */
export function chartColor(index: number, el?: Element | null): string {
  return themeColor(`chart-${(index % CHART_COLOR_COUNT) + 1}`, el);
}

/**
 * The current theme, "light" or "dark", re-rendering when `<html>` switches between them.
 * Use it as an effect dependency to redraw with `themeColor` after a switch.
 */
export function useThemeChange(): "light" | "dark" {
  const read = () =>
    typeof document !== "undefined" && document.documentElement.classList.contains("dark") ? "dark" : "light";
  const [theme, setTheme] = useState<"light" | "dark">(read);
  useEffect(() => {
    const observer = new MutationObserver(() => setTheme(read()));
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);
  return theme;
}
