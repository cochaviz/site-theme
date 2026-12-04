import { useHideOnScroll } from "@cochaviz/site-theme";

// What TopBar is built on. Narrow the window and scroll down, then up.
export default function Example() {
  const hidden = useHideOnScroll();
  return (
    <p className="font-mono text-sm">
      hidden: <span className="text-primary">{String(hidden)}</span>
    </p>
  );
}
