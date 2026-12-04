import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../lib/utils";

const fmt = new Intl.NumberFormat();

const TONES = {
  default: "text-foreground",
  primary: "text-primary",
  success: "text-success",
  warning: "text-warning",
  destructive: "text-destructive",
} as const;

export type StatTone = keyof typeof TONES;

/** A row of `Stat`s: a description list that wraps. Set the columns with classes. */
export function StatGroup({ className, ...props }: HTMLAttributes<HTMLDListElement>) {
  return <dl className={cn("grid grid-cols-[repeat(auto-fill,minmax(7rem,1fr))] gap-y-3", className)} {...props} />;
}

export interface StatProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  /** What is counted, in a word or two: "Loaded", "VGM". */
  label: ReactNode;
  /** The figure; numbers get thousands separators. */
  value: ReactNode;
  /** The label in full, as a tooltip, when it is an abbreviation ("Verified gross mass"). */
  title?: string;
  /** Colours the figure. Default `"default"`. */
  tone?: StatTone;
}

/**
 * One labelled figure in a `StatGroup`: a small label over a mono number, with a hairline
 * on its left, like `AccentBlock`. For the counts at the top of a dashboard or a file.
 */
export function Stat({ label, value, title, tone = "default", className, ...props }: StatProps) {
  return (
    <div className={cn("border-l border-border pl-3 pr-2", className)} title={title} {...props}>
      <dt className="whitespace-nowrap text-xs text-muted-foreground">{label}</dt>
      <dd className={cn("font-mono text-lg tabular-nums", TONES[tone])}>{typeof value === "number" ? fmt.format(value) : value}</dd>
    </div>
  );
}
