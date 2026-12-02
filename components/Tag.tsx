import type { HTMLAttributes } from "react";
import { cn } from "../lib/utils";

// Outlined in the tone, never tinted: like the sites' outlined buttons. `solid` fills it.
const TONES = {
  neutral: { soft: "border-border text-muted-foreground", solid: "border-foreground bg-foreground text-background" },
  primary: { soft: "border-primary/60 text-primary", solid: "border-primary bg-primary text-primary-foreground" },
  outline: { soft: "border-border text-foreground", solid: "border-foreground text-foreground" },
  warning: { soft: "border-warning/60 text-warning", solid: "border-warning bg-warning text-warning-foreground" },
  destructive: { soft: "border-destructive/60 text-destructive", solid: "border-destructive bg-destructive text-destructive-foreground" },
  success: { soft: "border-success/60 text-success", solid: "border-success bg-success text-success-foreground" },
} as const;

export type TagTone = keyof typeof TONES;

export interface TagProps extends HTMLAttributes<HTMLSpanElement> {
  /**
   * Default `"neutral"`. `primary` for what an item mainly is, `outline` for types and
   * kinds, `warning` / `destructive` / `success` for states.
   */
  tone?: TagTone;
  /** Filled: the top of a scale ("Malicious" beside "Suspicious"), not just a louder tag. */
  solid?: boolean;
}

/**
 * Small mono label for a state that needs colour (a verdict, a role), outlined in one of the
 * status tones. Lowercase, one to three words. For a quiet status ("revoked", "draft") use
 * the dashed `Badge`; for kinds and categories, plain mono text or `#tags` read better.
 */
export function Tag({ tone = "neutral", solid = false, className, ...props }: TagProps) {
  return (
    <span
      className={cn(
        "inline-flex h-5 shrink-0 items-center gap-1 whitespace-nowrap border px-1.5 font-mono text-xs lowercase leading-none [&_svg]:h-3 [&_svg]:w-3",
        TONES[tone][solid ? "solid" : "soft"],
        className,
      )}
      {...props}
    />
  );
}
