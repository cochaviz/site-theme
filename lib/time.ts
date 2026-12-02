/**
 * Dates as people read them in an app: `formatRelativeTime` ("3 minutes ago", "yesterday")
 * and `formatDateTime` ("13 Nov 2026, 11:00"). Both take a Date, an ISO string or epoch
 * milliseconds, and return "" for anything that isn't a date.
 */
export type DateInput = Date | string | number;

/** Milliseconds since 1970, or NaN when `value` isn't a date. */
export function toMillis(value: DateInput): number {
  if (value instanceof Date) return value.getTime();
  if (typeof value === "number") return value;
  return Date.parse(value);
}

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

const relative = new Intl.RelativeTimeFormat("en", { numeric: "auto" });

/**
 * "just now", "3 minutes ago", "in 2 hours", "yesterday". Past a week it gives the date and
 * time instead, which says more than "5 weeks ago".
 */
export function formatRelativeTime(value: DateInput, now: number = Date.now()): string {
  const t = toMillis(value);
  if (Number.isNaN(t)) return "";
  const diff = t - now;
  const abs = Math.abs(diff);
  if (abs < 45_000) return "just now";
  if (abs < HOUR) return relative.format(Math.round(diff / MINUTE), "minute");
  if (abs < DAY) return relative.format(Math.round(diff / HOUR), "hour");
  if (abs < 7 * DAY) return relative.format(Math.round(diff / DAY), "day");
  return formatDateTime(t);
}

const dateTime = new Intl.DateTimeFormat(undefined, {
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});

/** "13 Nov 2026, 11:00", in the browser's language and time zone. */
export function formatDateTime(value: DateInput): string {
  const t = toMillis(value);
  return Number.isNaN(t) ? "" : dateTime.format(t);
}
