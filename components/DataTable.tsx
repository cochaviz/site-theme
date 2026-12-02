import { useEffect, useMemo, useState, type HTMLAttributes, type Key, type ReactNode } from "react";
import { ArrowDown, ArrowUp, ChevronsUpDown } from "lucide-react";
import { cn } from "../lib/utils";
import { focusRing } from "../lib/styles";
import { Button } from "./Button";
import { Skeleton } from "./Skeleton";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "./Table";
import { Tooltip } from "./Tooltip";

export type DataTableValue = string | number | bigint | boolean | Date | null | undefined;

export interface DataTableColumn<T> {
  /** Unique id; also the sort key. */
  id: string;
  header: ReactNode;
  /** What the column means, in a tooltip on the header. */
  description?: ReactNode;
  /** The value to sort by (and to show, without `cell`). */
  accessor?: (row: T) => DataTableValue;
  /** Renders the cell. Default: the accessor's value as text. */
  cell?: (row: T, index: number) => ReactNode;
  /** Default: true when there is an accessor. */
  sortable?: boolean;
  /** The first click sorts descending. Default: true for numeric columns. */
  descFirst?: boolean;
  /** Right-aligned, with tabular figures. */
  numeric?: boolean;
  /** Literal data (hashes, IPs): mono. */
  data?: boolean;
  /** Classes for this column's cells. */
  className?: string;
  /** Classes for this column's header cell. */
  headClassName?: string;
}

export interface DataTableSort {
  id: string;
  desc: boolean;
}

export interface DataTableProps<T> extends Omit<HTMLAttributes<HTMLTableElement>, "children"> {
  columns: DataTableColumn<T>[];
  rows: readonly T[];
  rowKey: (row: T, index: number) => Key;
  /** Placeholder rows (under the header) while the data loads. */
  loading?: boolean;
  /** `"sm"`: dense rows. Default `"md"`. */
  size?: "sm" | "md";
  /** Classes for the table's scrolling frame. */
  containerClassName?: string;
  /** Initial sort (uncontrolled). */
  defaultSort?: DataTableSort | null;
  /** Current sort (controlled), with `onSortChange`. */
  sort?: DataTableSort | null;
  onSortChange?: (sort: DataTableSort | null) => void;
  /** The rows come sorted (by a server): a header click only calls `onSortChange`. */
  manualSort?: boolean;
  /** `"pages"` (default): previous / next. `"more"`: a Show more button. `false`: every row. */
  paging?: "pages" | "more" | false;
  /** Rows per page, or added per Show more. Default 25. */
  pageSize?: number;
  caption?: ReactNode;
  /** Shown in a full-width row when there are no rows. */
  empty?: ReactNode;
  /** What a row is called in the pager: `["sample", "samples"]`. */
  noun?: [singular: string, plural: string];
  rowClassName?: (row: T, index: number) => string | undefined;
  /** Makes rows clickable and focusable (Enter opens). */
  onRowClick?: (row: T, index: number) => void;
  /** Rows come page by page from a server: a Load more button calls this. `paging` is then ignored. */
  onLoadMore?: () => void;
  hasMore?: boolean;
  loadingMore?: boolean;
  /** The number of rows in all, when known (with `onLoadMore`). */
  total?: number;
}

function compare(a: DataTableValue, b: DataTableValue): number {
  const av = a instanceof Date ? a.getTime() : a;
  const bv = b instanceof Date ? b.getTime() : b;
  if (typeof av === "string" && typeof bv === "string") return av.localeCompare(bv, undefined, { numeric: true, sensitivity: "base" });
  return av! < bv! ? -1 : av! > bv! ? 1 : 0;
}

/** Stable sort; empty values last in both directions. */
export function sortRows<T>(rows: readonly T[], accessor: (row: T) => DataTableValue, desc: boolean): T[] {
  return rows
    .map((row, i) => ({ row, i, v: accessor(row) }))
    .sort((x, y) => {
      const xe = x.v == null || x.v === "";
      const ye = y.v == null || y.v === "";
      if (xe || ye) return xe === ye ? x.i - y.i : xe ? 1 : -1;
      return (desc ? -compare(x.v, y.v) : compare(x.v, y.v)) || x.i - y.i;
    })
    .map((x) => x.row);
}

const fmt = new Intl.NumberFormat();

/**
 * A table with sortable columns and paging, for rows already in memory (or loaded page by
 * page with `onLoadMore`). A column sorts when it has an `accessor`: click its header, click
 * again to reverse. Changing the sort or the number of rows goes back to the first page.
 */
export function DataTable<T>({
  columns,
  rows,
  rowKey,
  loading = false,
  size = "md",
  containerClassName,
  defaultSort = null,
  sort: sortProp,
  onSortChange,
  manualSort = false,
  paging = "pages",
  pageSize = 25,
  caption,
  empty,
  noun = ["row", "rows"],
  rowClassName,
  onRowClick,
  onLoadMore,
  hasMore = false,
  loadingMore = false,
  total,
  className,
  ...props
}: DataTableProps<T>) {
  const [innerSort, setInnerSort] = useState<DataTableSort | null>(defaultSort);
  const sort = sortProp !== undefined ? sortProp : innerSort;
  const [page, setPage] = useState(0);
  const [shown, setShown] = useState(pageSize);

  useEffect(() => {
    setPage(0);
    setShown(pageSize);
  }, [sort?.id, sort?.desc, rows.length, pageSize]);

  const sorted = useMemo(() => {
    if (!sort || manualSort) return rows;
    const accessor = columns.find((c) => c.id === sort.id)?.accessor;
    return accessor ? sortRows(rows, accessor, sort.desc) : rows;
  }, [rows, sort, manualSort, columns]);

  const server = onLoadMore !== undefined;
  const mode = server ? false : paging;
  const pages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const visible =
    mode === "pages" ? sorted.slice(page * pageSize, (page + 1) * pageSize) : mode === "more" ? sorted.slice(0, shown) : sorted;

  const toggle = (col: DataTableColumn<T>) => {
    const descFirst = col.descFirst ?? col.numeric ?? false;
    const next: DataTableSort | null =
      sort?.id !== col.id ? { id: col.id, desc: descFirst } : sort.desc === descFirst ? { id: col.id, desc: !descFirst } : null;
    if (sortProp === undefined) setInnerSort(next);
    onSortChange?.(next);
  };

  const cellPad = size === "sm" ? "py-1.5" : "py-2.5";
  const word = (n: number) => (n === 1 ? noun[0] : noun[1]);

  return (
    <div className="flex flex-col gap-3">
      <Table className={className} containerClassName={containerClassName} aria-busy={loading || undefined} {...props}>
        {caption && <TableCaption>{caption}</TableCaption>}
        <TableHeader>
          <TableRow className="border-b-0">
            {columns.map((col) => {
              const sortable = col.sortable ?? !!col.accessor;
              const active = sort?.id === col.id;
              const label = col.description ? (
                <Tooltip content={col.description}>
                  <span tabIndex={sortable ? undefined : 0} className="cursor-help underline decoration-dotted underline-offset-4">
                    {col.header}
                  </span>
                </Tooltip>
              ) : (
                col.header
              );
              return (
                <TableHead
                  key={col.id}
                  aria-sort={active ? (sort.desc ? "descending" : "ascending") : sortable ? "none" : undefined}
                  className={cn(col.numeric && "text-right", col.headClassName)}
                >
                  {sortable ? (
                    <button
                      type="button"
                      onClick={() => toggle(col)}
                      className={cn(
                        "-mx-1 inline-flex items-center gap-1 px-1 uppercase tracking-wider transition-colors hover:text-foreground",
                        active && "text-foreground",
                        col.numeric && "flex-row-reverse",
                        focusRing,
                      )}
                    >
                      {label}
                      {active ? (
                        sort.desc ? (
                          <ArrowDown aria-hidden className="h-3 w-3 text-primary" />
                        ) : (
                          <ArrowUp aria-hidden className="h-3 w-3 text-primary" />
                        )
                      ) : (
                        <ChevronsUpDown aria-hidden className="h-3 w-3 opacity-40" />
                      )}
                    </button>
                  ) : (
                    label
                  )}
                </TableHead>
              );
            })}
          </TableRow>
        </TableHeader>
        <TableBody>
          {loading ? (
            Array.from({ length: 5 }, (_, i) => (
              <TableRow key={i}>
                {columns.map((col, j) => (
                  <TableCell key={col.id} className={cellPad}>
                    <Skeleton className={cn("h-4", ["w-24", "w-40", "w-16", "w-32"][(i + j) % 4], col.numeric && "ml-auto")} />
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : visible.length === 0 ? (
            <TableRow>
              <TableCell colSpan={columns.length} className="p-0">
                {empty ?? <p className="px-3 py-8 text-center text-sm text-muted-foreground">Nothing to show</p>}
              </TableCell>
            </TableRow>
          ) : (
            visible.map((row, i) => {
              const index = mode === "pages" ? page * pageSize + i : i;
              return (
                <TableRow
                  key={rowKey(row, index)}
                  tabIndex={onRowClick ? 0 : undefined}
                  onClick={onRowClick ? () => onRowClick(row, index) : undefined}
                  onKeyDown={
                    onRowClick
                      ? (e) => {
                          if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) {
                            e.preventDefault();
                            onRowClick(row, index);
                          }
                        }
                      : undefined
                  }
                  className={cn(onRowClick && cn("cursor-pointer hover:bg-muted/50", focusRing), rowClassName?.(row, index))}
                >
                  {columns.map((col) => (
                    <TableCell
                      key={col.id}
                      className={cn(cellPad, col.numeric && "text-right tabular-nums", col.data && "font-mono text-xs", col.className)}
                    >
                      {col.cell ? col.cell(row, index) : String(col.accessor?.(row) ?? "")}
                    </TableCell>
                  ))}
                </TableRow>
              );
            })
          )}
        </TableBody>
      </Table>

      {!loading && server && (rows.length > 0 || hasMore) && (
        <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-muted-foreground">
          <span>
            {fmt.format(rows.length)} {total !== undefined ? `of ${fmt.format(total)} ` : ""}
            {word(total ?? rows.length)}
          </span>
          {hasMore && (
            <Button size="sm" onClick={onLoadMore} loading={loadingMore}>
              Load more
            </Button>
          )}
        </div>
      )}
      {!loading && mode === "pages" && sorted.length > pageSize && (
        <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-muted-foreground">
          <span>
            {fmt.format(page * pageSize + 1)}–{fmt.format(Math.min(sorted.length, (page + 1) * pageSize))} of {fmt.format(sorted.length)}{" "}
            {word(sorted.length)}
          </span>
          <div className="flex gap-2">
            <Button size="sm" disabled={page === 0} onClick={() => setPage(page - 1)}>
              Previous
            </Button>
            <Button size="sm" disabled={page >= pages - 1} onClick={() => setPage(page + 1)}>
              Next
            </Button>
          </div>
        </div>
      )}
      {!loading && mode === "more" && sorted.length > shown && (
        <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-muted-foreground">
          <span>
            {fmt.format(shown)} of {fmt.format(sorted.length)} {word(sorted.length)}
          </span>
          <Button size="sm" onClick={() => setShown(shown + pageSize)}>
            Show more
          </Button>
        </div>
      )}
    </div>
  );
}
