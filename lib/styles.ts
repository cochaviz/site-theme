// Internal: class strings several components share.

/** Keyboard focus: a ring-coloured outline, only for keyboard (focus-visible) focus. */
export const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

/** The bordered box of a text field (Input, Textarea, Select). */
export const fieldBox =
  "w-full border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground transition-colors hover:border-muted-foreground/60 focus-visible:border-primary focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 aria-[invalid=true]:border-destructive";

/** A floating panel: menus, tooltips, dialogs. */
export const panel = "border border-border bg-popover text-popover-foreground shadow-lg shadow-black/10";
