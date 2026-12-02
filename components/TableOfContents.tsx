import type { MouseEvent, ReactNode } from "react";
import { cn } from "../lib/utils";
import { NavLink } from "./NavLink";

export interface TableOfContentsItem {
  id: string;
  label: ReactNode;
  /** `"#heading-id"` on the same page, or a path. */
  href: string;
  /** Nesting depth, from 1 (default); deeper items are indented. */
  level?: number;
}

export interface TableOfContentsGroup {
  title: ReactNode;
  items: TableOfContentsItem[];
}

export interface TableOfContentsProps {
  /** Heading above the list, e.g. "On this page". */
  title?: ReactNode;
  items?: TableOfContentsItem[];
  /** Further lists, each under its own small heading (after `items`). */
  groups?: TableOfContentsGroup[];
  /**
   * Id of the highlighted item: the section in view (see `useActiveHeading`). Not needed
   * with `router`.
   */
  activeId?: string;
  /** Hrefs are routes: link with React Router, and highlight the current one. */
  router?: boolean;
  /** Called on a click, e.g. to scroll smoothly without changing the URL. */
  onItemClick?: (item: TableOfContentsItem, event: MouseEvent<HTMLAnchorElement>) => void;
  className?: string;
}

const itemClass = "block text-left text-muted-foreground hover:text-foreground transition-colors line-clamp-2";
const activeClass = "text-primary font-medium hover:text-primary";

function List({ items, activeId, router, onItemClick }: Omit<TableOfContentsProps, "items"> & { items: TableOfContentsItem[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item.id} style={{ paddingLeft: `${((item.level ?? 1) - 1) * 0.75}rem` }}>
          {router ? (
            <NavLink to={item.href} end className={itemClass} activeClassName={activeClass} onClick={(e) => onItemClick?.(item, e)}>
              {item.label}
            </NavLink>
          ) : (
            <a
              href={item.href}
              aria-current={item.id === activeId ? "location" : undefined}
              className={cn(itemClass, item.id === activeId && activeClass)}
              onClick={(e) => onItemClick?.(item, e)}
            >
              {item.label}
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}

/**
 * List of links to the sections of a page (with the one in view highlighted), or to the
 * pages of a site, optionally in titled groups. Positioning is up to you: e.g. `sticky
 * top-24` in a sidebar.
 */
export function TableOfContents({ title, items, groups, className, ...rest }: TableOfContentsProps) {
  return (
    <nav aria-label={typeof title === "string" ? title : "Contents"} className={cn("text-sm", className)}>
      {title && <p className="font-semibold text-foreground mb-4">{title}</p>}
      {items && <List items={items} {...rest} />}
      {groups?.map((group, i) => (
        <div key={i} className={cn((items || i > 0) && "mt-6")}>
          <p className="font-semibold text-foreground mb-2">{group.title}</p>
          <List items={group.items} {...rest} />
        </div>
      ))}
    </nav>
  );
}
