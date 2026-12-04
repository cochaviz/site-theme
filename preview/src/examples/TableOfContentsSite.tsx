import { TableOfContents } from "@cochaviz/site-theme";

// Pages of a site, in groups; with `router`, the current route is highlighted
export default function Example() {
  return (
    <TableOfContents
      router
      items={[{ id: "overview", label: "Overview", href: "/" }]}
      groups={[
        {
          title: "Actions & links",
          items: [
            { id: "nav-link", label: "NavLink", href: "/components/nav-link" },
            { id: "table-of-contents", label: "TableOfContents", href: "/components/table-of-contents" },
          ],
        },
      ]}
    />
  );
}
