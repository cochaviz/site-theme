import { useEffect } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { TableOfContents, ThemeToggle, TopBar } from "@cochaviz/site-theme";
import { groups, pages } from "@preview/docs/registry";

const items = [
  { id: "overview", label: "Overview", href: "/" },
  { id: "foundations", label: "Foundations", href: "/foundations" },
];
const contentsGroups = groups.map((group) => ({
  title: group,
  items: pages
    .filter((p) => p.group === group)
    .map((p) => ({ id: p.slug, label: p.name, href: `/components/${p.slug}` })),
}));

/** Sidebar (a collapsible list on mobile) and the current page. */
export function Shell() {
  const { pathname } = useLocation();
  // (A block body: an effect must return nothing or a cleanup function.)
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const contents = <TableOfContents items={items} groups={contentsGroups} router />;

  return (
    <>
      <TopBar>
        <ThemeToggle />
      </TopBar>
      <div className="mx-auto max-w-6xl px-6 md:px-10 pt-20 md:pt-14 pb-24 md:flex md:gap-14">
        <aside className="md:w-52 shrink-0">
          <Link to="/" className="font-mono text-lg font-medium text-foreground hover:text-primary transition-colors">
            site-theme
          </Link>
          <div className="hidden md:block md:sticky md:top-14 mt-8 max-h-[calc(100vh-5rem)] overflow-y-auto">
            {contents}
          </div>
          <details className="md:hidden mt-4 mb-8 border border-border px-4 py-2 [&[open]]:pb-4">
            <summary className="cursor-pointer text-sm font-semibold text-foreground py-1">Contents</summary>
            <div className="mt-4">{contents}</div>
          </details>
        </aside>
        <main className="min-w-0 flex-1 max-w-3xl md:pt-12">
          <Outlet />
        </main>
      </div>
    </>
  );
}
