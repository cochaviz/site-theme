import { forwardRef, useRef, type HTMLAttributes } from "react";
import { cn, mergeRefs, Slot } from "@cochaviz/site-theme";

// A component that can render its child instead of its own element: the asChild pattern
const Chip = forwardRef<HTMLSpanElement, HTMLAttributes<HTMLSpanElement> & { asChild?: boolean }>(
  ({ asChild, className, ...props }, ref) => {
    const own = useRef<HTMLSpanElement>(null);
    const Comp = asChild ? Slot : "span";
    return <Comp ref={mergeRefs(ref, own)} className={cn("border border-primary px-2 py-0.5 font-mono text-xs text-primary", className)} {...props} />;
  },
);

export default function Example() {
  return (
    <div className="flex items-center gap-3">
      <Chip>a span</Chip>
      <Chip asChild>
        <a href="#" className="hover:bg-primary hover:text-primary-foreground">
          a link, with both classes
        </a>
      </Chip>
    </div>
  );
}
