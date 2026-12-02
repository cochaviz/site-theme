import { createContext, useContext, type ButtonHTMLAttributes, type HTMLAttributes } from "react";
import { cn } from "../lib/utils";
import { focusRing } from "../lib/styles";

interface GroupContext {
  value: string;
  onValueChange: (value: string) => void;
  size: "sm" | "md";
}
const Ctx = createContext<GroupContext | null>(null);

export interface ToggleGroupProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange"> {
  value: string;
  onValueChange: (value: string) => void;
  /** Default `"md"`. */
  size?: "sm" | "md";
  /** Name of the choice, for screen readers. */
  "aria-label"?: string;
}

/**
 * A row of joined buttons to choose one of a few options that apply at once: a view, a
 * period, a layout. A radio group for assistive technology.
 */
export function ToggleGroup({ value, onValueChange, size = "md", className, ...props }: ToggleGroupProps) {
  return (
    <Ctx.Provider value={{ value, onValueChange, size }}>
      <div role="radiogroup" className={cn("inline-flex items-stretch", className)} {...props} />
    </Ctx.Provider>
  );
}

export interface ToggleGroupItemProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  value: string;
}

export function ToggleGroupItem({ value, className, ...props }: ToggleGroupItemProps) {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("ToggleGroupItem must be inside a ToggleGroup");
  const on = ctx.value === value;
  return (
    <button
      type="button"
      role="radio"
      aria-checked={on}
      data-state={on ? "on" : "off"}
      onClick={() => ctx.onValueChange(value)}
      className={cn(
        "-ml-px inline-flex items-center justify-center gap-1.5 border font-mono transition-colors first:ml-0 disabled:pointer-events-none disabled:opacity-50 [&_svg]:h-3.5 [&_svg]:w-3.5",
        ctx.size === "sm" ? "h-7 px-2.5 text-xs" : "h-9 px-3 text-xs",
        on
          ? "relative z-10 border-primary bg-primary/10 text-primary"
          : "border-border bg-background text-muted-foreground hover:text-foreground",
        focusRing,
        "focus-visible:relative focus-visible:z-20",
        className,
      )}
      {...props}
    />
  );
}
