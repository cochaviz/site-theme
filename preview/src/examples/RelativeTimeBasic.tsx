import { formatDateTime, formatRelativeTime, RelativeTime } from "@cochaviz/site-theme";

const now = Date.now();

export default function Example() {
  return (
    <ul className="space-y-1 font-mono text-sm">
      <li>
        <RelativeTime value={now - 90_000} /> <span className="text-muted-foreground">(hover for the date)</span>
      </li>
      <li>
        <RelativeTime value={null} />
      </li>
      <li>{formatRelativeTime(now - 26 * 3_600_000)}</li>
      <li>{formatRelativeTime(now + 2 * 3_600_000)}</li>
      <li>{formatDateTime("2026-11-13T10:00:00Z")}</li>
    </ul>
  );
}
