import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../lib/utils";
import { focusRing } from "../lib/styles";

/**
 * The key to a chart or graph: a wrapping row of `LegendItem`s. Give it an `aria-label`
 * that says what clicking does when the items toggle ("click an entry to hide or show it").
 */
export function Legend({ className, ...props }: HTMLAttributes<HTMLUListElement>) {
  return <ul className={cn("flex flex-wrap items-center gap-x-3 gap-y-1 text-sm", className)} {...props} />;
}

export interface LegendItemProps {
  /** The mark: a `Glyph`, or any 12px swatch. */
  swatch: ReactNode;
  label: ReactNode;
  /** How many there are, after the label. */
  count?: number;
  /** Makes the entry a toggle that hides or shows what it stands for. */
  onToggle?: () => void;
  /** Hidden now (with `onToggle`): faded and struck through. */
  hidden?: boolean;
  /** The label as text, for the toggle's title ("Hide …" / "Show …"). Default: `label` when it's a string. */
  name?: string;
  className?: string;
}

/** One entry of a `Legend`: swatch, label and count; a toggle when given `onToggle`. */
export function LegendItem({ swatch, label, count, onToggle, hidden = false, name, className }: LegendItemProps) {
  const content = (
    <>
      {swatch}
      <span className={cn("truncate", hidden && "line-through")}>{label}</span>
      {count !== undefined && <span className="text-muted-foreground">{count}</span>}
    </>
  );
  const text = name ?? (typeof label === "string" ? label : undefined);
  return (
    <li>
      {onToggle ? (
        <button
          type="button"
          aria-pressed={!hidden}
          title={text ? `${hidden ? "Show" : "Hide"} ${text}` : undefined}
          onClick={onToggle}
          className={cn(
            "-mx-1 flex max-w-[16rem] items-center gap-1.5 px-1 py-0.5 transition-colors hover:bg-muted",
            hidden && "opacity-45",
            focusRing,
            className,
          )}
        >
          {content}
        </button>
      ) : (
        <span className={cn("flex max-w-[16rem] items-center gap-1.5 py-0.5", className)}>{content}</span>
      )}
    </li>
  );
}
