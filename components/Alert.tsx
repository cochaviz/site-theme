import type { HTMLAttributes, ReactNode } from "react";
import { CircleCheck, CircleX, Info, TriangleAlert } from "lucide-react";
import { cn } from "../lib/utils";

const TONES = {
  info: { box: "border-primary bg-primary/5", icon: "text-primary", Icon: Info },
  warning: { box: "border-warning bg-warning/5", icon: "text-warning", Icon: TriangleAlert },
  destructive: { box: "border-destructive bg-destructive/5", icon: "text-destructive", Icon: CircleX },
  success: { box: "border-success bg-success/5", icon: "text-success", Icon: CircleCheck },
} as const;

export type AlertTone = keyof typeof TONES;

export interface AlertProps extends HTMLAttributes<HTMLDivElement> {
  /** Default `"info"`. */
  tone?: AlertTone;
  /** Replace the tone's icon, or `null` for none. */
  icon?: ReactNode | null;
  /** A button or link on the right: the way to act on it. */
  action?: ReactNode;
}

/**
 * A message set into the page, with a tone-coloured rule on its left (like `AccentBlock`) and
 * an icon: a failed load, a warning about what an action does, a key to copy once. Errors
 * and warnings are announced to screen readers (`role="alert"`).
 */
export function Alert({ tone = "info", icon, action, className, children, ...props }: AlertProps) {
  const t = TONES[tone];
  return (
    <div
      role={tone === "destructive" || tone === "warning" ? "alert" : "status"}
      className={cn("flex gap-3 border-l-2 px-4 py-3 text-sm", t.box, className)}
      {...props}
    >
      {icon !== null && <span className={cn("mt-0.5 shrink-0 [&_svg]:h-4 [&_svg]:w-4", t.icon)}>{icon ?? <t.Icon aria-hidden />}</span>}
      <div className="min-w-0 flex-1 space-y-1">{children}</div>
      {action && <div className="shrink-0 self-center">{action}</div>}
    </div>
  );
}

/** The alert's heading: one short line. */
export function AlertTitle({ className, ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn("font-semibold leading-snug text-foreground", className)} {...props} />;
}

/** The alert's text. */
export function AlertDescription({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("leading-relaxed text-muted-foreground", className)} {...props} />;
}
