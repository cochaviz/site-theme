import { cn } from "../lib/utils";
import { Button } from "./Button";
import { Select } from "./Select";

const fmt = new Intl.NumberFormat();

export interface PaginationProps {
  /** The current page, counted from 0. */
  page: number;
  onPageChange: (page: number) => void;
  /** How many items there are in all. */
  total: number;
  pageSize: number;
  /** Offer these page sizes in a "per page" dropdown (with `onPageSizeChange`). */
  pageSizes?: number[];
  onPageSizeChange?: (pageSize: number) => void;
  /** What an item is called: `["container", "containers"]`. Default `["row", "rows"]`. */
  noun?: [singular: string, plural: string];
  className?: string;
}

/**
 * The pager under a long list: which items are shown ("21–40 of 312 containers"), an optional
 * page-size dropdown, and Previous / Next. `DataTable` pages with it; use it for lists and
 * grids that aren't tables. Go back to page 0 when the list is filtered or the size changes.
 */
export function Pagination({
  page,
  onPageChange,
  total,
  pageSize,
  pageSizes,
  onPageSizeChange,
  noun = ["row", "rows"],
  className,
}: PaginationProps) {
  const pages = Math.max(1, Math.ceil(total / pageSize));
  const first = total === 0 ? 0 : page * pageSize + 1;
  const last = Math.min(total, (page + 1) * pageSize);
  return (
    <nav
      aria-label="Pages"
      className={cn("flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-muted-foreground", className)}
    >
      <span aria-live="polite">
        {fmt.format(first)}–{fmt.format(last)} of {fmt.format(total)} {total === 1 ? noun[0] : noun[1]}
      </span>
      <div className="flex flex-wrap items-center gap-2">
        {pageSizes && onPageSizeChange && (
          <label className="flex items-center gap-2">
            per page
            <Select
              value={pageSize}
              onChange={(size) => onPageSizeChange(size)}
              options={pageSizes.map((n) => ({ value: n, label: String(n) }))}
              // as tall as the small buttons beside it
              className="w-[4.5rem] [&>select]:h-7 [&>select]:pl-2 [&>select]:pr-7 [&>select]:font-mono [&>select]:text-xs [&>svg]:right-2 [&>svg]:h-3.5 [&>svg]:w-3.5"
            />
          </label>
        )}
        <Button size="sm" disabled={page <= 0} onClick={() => onPageChange(page - 1)}>
          Previous
        </Button>
        <Button size="sm" disabled={page >= pages - 1} onClick={() => onPageChange(page + 1)}>
          Next
        </Button>
      </div>
    </nav>
  );
}
