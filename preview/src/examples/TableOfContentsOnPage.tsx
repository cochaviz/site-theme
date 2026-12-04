import { TableOfContents, useActiveHeading } from "@cochaviz/site-theme";

// The sections of this page; the one in view is highlighted as you scroll
const items = [
  { id: "examples", label: "Examples", href: "#examples" },
  { id: "props", label: "Props", href: "#props" },
];

export default function Example() {
  const activeId = useActiveHeading(items.map((item) => item.id));
  return <TableOfContents title="On this page" items={items} activeId={activeId} />;
}
