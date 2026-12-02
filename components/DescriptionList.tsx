import type { HTMLAttributes, Key, ReactNode } from "react";
import { cn } from "../lib/utils";

export interface DescriptionListItem {
  term: ReactNode;
  details: ReactNode;
  /** Literal data (a hash, an IP): the value in mono. */
  data?: boolean;
  key?: Key;
}

export interface DescriptionListProps extends HTMLAttributes<HTMLDListElement> {
  items: DescriptionListItem[];
  /**
   * `"inline"` (default): labels in a column on the left, values on the right, a hairline
   * between rows; it stacks on phones. `"stacked"`: label above value, in `columns`.
   */
  layout?: "inline" | "stacked";
  /** Columns for the stacked layout, from `sm` up. Default 2. */
  columns?: 1 | 2 | 3 | 4;
  /** `"sm"`: smaller text and tighter rows, for cards and panels. Default `"md"`. */
  size?: "sm" | "md";
}

const COLUMNS = { 1: "", 2: "sm:grid-cols-2", 3: "sm:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" } as const;

/** Label and value pairs for a detail view. Say "Unknown" or "None" rather than leaving a value empty. */
export function DescriptionList({ items, layout = "inline", columns = 2, size = "md", className, ...props }: DescriptionListProps) {
  const small = size === "sm";
  const term = cn("text-muted-foreground", small ? "text-xs" : "text-sm");
  const details = (data?: boolean) =>
    cn("min-w-0 break-words text-foreground", data ? "font-mono text-xs" : small ? "text-sm" : "text-sm", data && !small && "text-[0.8rem]");

  if (layout === "stacked") {
    return (
      <dl className={cn("grid grid-cols-1 gap-x-6", small ? "gap-y-3" : "gap-y-5", COLUMNS[columns], className)} {...props}>
        {items.map((item, i) => (
          <div key={item.key ?? i} className="flex min-w-0 flex-col gap-1">
            <dt className={term}>{item.term}</dt>
            <dd className={details(item.data)}>{item.details}</dd>
          </div>
        ))}
      </dl>
    );
  }
  return (
    <dl className={cn("divide-y divide-border border-y border-border", className)} {...props}>
      {items.map((item, i) => (
        <div
          key={item.key ?? i}
          className={cn("grid grid-cols-1 gap-1 sm:grid-cols-[minmax(8rem,14rem)_1fr] sm:gap-6", small ? "py-2" : "py-3")}
        >
          <dt className={term}>{item.term}</dt>
          <dd className={details(item.data)}>{item.details}</dd>
        </div>
      ))}
    </dl>
  );
}
