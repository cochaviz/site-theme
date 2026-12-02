import { useEffect, useState, type HTMLAttributes } from "react";
import { formatDateTime, formatRelativeTime, toMillis, type DateInput } from "../lib/time";

export interface RelativeTimeProps extends Omit<HTMLAttributes<HTMLTimeElement>, "children"> {
  /** A Date, ISO string or epoch milliseconds; null or undefined shows `fallback`. */
  value: DateInput | null | undefined;
  /** Shown without a value. Default `"Never"`. */
  fallback?: string;
}

/**
 * "3 minutes ago" in a `<time>` element, with the exact date and time on hover. Keeps
 * itself current (every 30 seconds).
 */
export function RelativeTime({ value, fallback = "Never", ...props }: RelativeTimeProps) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 30_000);
    return () => clearInterval(t);
  }, []);
  const ms = value == null ? NaN : toMillis(value);
  if (Number.isNaN(ms)) return <span className="text-muted-foreground">{fallback}</span>;
  return (
    <time dateTime={new Date(ms).toISOString()} title={formatDateTime(ms)} {...props}>
      {formatRelativeTime(ms, now)}
    </time>
  );
}
