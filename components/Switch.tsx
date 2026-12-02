import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "../lib/utils";
import { focusRing } from "../lib/styles";

export interface SwitchProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onChange" | "value"> {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
}

/**
 * An on/off switch for a setting that applies at once (no Save). Square, like the rest of
 * the theme. Label it with `Label htmlFor` and an `id`, or `aria-label`.
 */
export const Switch = forwardRef<HTMLButtonElement, SwitchProps>(({ checked, onCheckedChange, className, onClick, ...props }, ref) => (
  <button
    ref={ref}
    type="button"
    role="switch"
    aria-checked={checked}
    data-state={checked ? "checked" : "unchecked"}
    onClick={(e) => {
      onClick?.(e);
      if (!e.defaultPrevented) onCheckedChange(!checked);
    }}
    className={cn(
      "group inline-flex h-5 w-9 shrink-0 items-center border p-0.5 transition-colors disabled:cursor-not-allowed disabled:opacity-50",
      checked ? "border-primary bg-primary" : "border-input bg-muted hover:border-primary",
      focusRing,
      className,
    )}
    {...props}
  >
    <span
      aria-hidden
      className={cn(
        "block h-3.5 w-3.5 transition-transform",
        checked ? "translate-x-4 bg-primary-foreground" : "translate-x-0 bg-muted-foreground",
      )}
    />
  </button>
));
Switch.displayName = "Switch";
