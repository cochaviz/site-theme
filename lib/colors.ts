import { useEffect, useMemo, useState } from "react";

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

/** A `themeColor` ("hsl(h s% l%)") with an alpha: `withAlpha(themeColor("border"), 0.6)`. */
export function withAlpha(colour: string, alpha: number): string {
  return colour.replace(/\)$/, ` / ${alpha})`);
}

function toRgb(c: string): number[] | null {
  const hex = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(c.trim());
  if (hex) return [hex[1], hex[2], hex[3]].map((x) => parseInt(x as string, 16));
  const hsl = /^hsl\(\s*([\d.]+)(?:deg)?[\s,]+([\d.]+)%[\s,]+([\d.]+)%/i.exec(c.trim());
  if (!hsl) return null;
  const h = Number(hsl[1]) / 360;
  const s = Number(hsl[2]) / 100;
  const l = Number(hsl[3]) / 100;
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  const channel = (t: number) => {
    t = (t + 1) % 1;
    const v = t < 1 / 6 ? p + (q - p) * 6 * t : t < 1 / 2 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p;
    return Math.round(v * 255);
  };
  return [channel(h + 1 / 3), channel(h), channel(h - 1 / 3)];
}

/**
 * `share` (0–1) of `colour` over `background`, as an opaque "#rrggbb": a pale fill that
 * lines behind it mustn't show through (unlike `withAlpha`). Takes "#rrggbb" or the
 * "hsl(h s% l%)" that `themeColor` gives; returns `background` for anything else.
 */
export function mixColors(colour: string, background: string, share: number): string {
  const a = toRgb(colour);
  const b = toRgb(background);
  if (!a || !b) return background;
  return `#${a.map((x, i) => Math.round(x * share + (b[i] as number) * (1 - share)).toString(16).padStart(2, "0")).join("")}`;
}

/**
 * An Apache ECharts theme from the tokens in effect now: the chart colours, Lato text in the
 * foreground colour, square tooltips on the card ground. A plain object (the theme doesn't
 * depend on echarts): `echarts.init(el, chartTheme())`. Canvas can't read CSS variables, so
 * make it again after the theme switches; `useChartTheme` does.
 */
export function chartTheme(): Record<string, unknown> {
  const foreground = themeColor("foreground");
  const font = typeof document !== "undefined" ? getComputedStyle(document.body).fontFamily : "Lato, sans-serif";
  return {
    backgroundColor: "transparent",
    color: Array.from({ length: CHART_COLOR_COUNT }, (_, i) => chartColor(i)),
    textStyle: { fontFamily: font, color: foreground },
    tooltip: {
      backgroundColor: themeColor("card"),
      borderColor: themeColor("border"),
      borderRadius: 0,
      textStyle: { color: foreground },
    },
  };
}

/**
 * `chartTheme()`, made again when `<html>` switches between light and dark. Use it as an
 * effect dependency, so the chart is re-initialised with it.
 */
export function useChartTheme(): Record<string, unknown> {
  const scheme = useThemeChange();
  return useMemo(() => ({ ...chartTheme(), scheme }), [scheme]);
}
