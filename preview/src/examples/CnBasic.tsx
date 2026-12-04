import { cn } from "@cochaviz/site-theme";

// Joins classes like clsx, then lets later Tailwind classes win (tailwind-merge)
export default function Example() {
  const active = true;
  const classes = cn("px-2 text-sm text-muted-foreground", active && "text-primary", "px-4");
  return <code className="font-mono text-sm">{classes}</code>;
}
