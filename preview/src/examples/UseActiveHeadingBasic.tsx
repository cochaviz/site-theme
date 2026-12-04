import { useActiveHeading } from "@cochaviz/site-theme";

// Which of this page's sections is in view. Scroll down to the props.
export default function Example() {
  const active = useActiveHeading(["examples", "props"]);
  return (
    <p className="font-mono text-sm">
      active: <span className="text-primary">{active === "" ? '""' : active}</span>
    </p>
  );
}
