import type { HTMLAttributes } from "react";
import { cn } from "../lib/utils";

export interface SectionHeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  /** Heading level. Default `"h2"`. */
  as?: "h2" | "h3" | "h4";
}

// h2 is `.section-heading` as is; lower levels are smaller, without the rule.
const LEVELS = {
  h2: "",
  h3: "text-lg pb-0 border-b-0 mb-3",
  h4: "text-base pb-0 border-b-0 mb-2",
} as const;

/**
 * Heading that opens a section (`.section-heading`): an `h2` has a rule under it; `h3` and
 * `h4` are smaller, for subsections.
 */
export function SectionHeading({ as: Tag = "h2", className, ...props }: SectionHeadingProps) {
  return <Tag className={cn("section-heading", LEVELS[Tag], className)} {...props} />;
}
