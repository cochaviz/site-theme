import { useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import { CircleCheck, CircleX, Info, TriangleAlert, X } from "lucide-react";
import { cn } from "../lib/utils";
import { focusRing, panel } from "../lib/styles";

export type ToastTone = "info" | "success" | "warning" | "destructive";

export interface ToastOptions {
  /** Default `"info"`. */
  tone?: ToastTone;
  /** A second line. */
  description?: ReactNode;
  /** Milliseconds before it goes; `Infinity` to stay until closed. Default 5000 (8000 for errors). */
  duration?: number;
  /** A button in the toast, e.g. Undo. */
  action?: { label: string; onClick: () => void };
}

interface Toast extends ToastOptions {
  id: number;
  message: ReactNode;
}

let toasts: Toast[] = [];
let nextId = 1;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

function dismiss(id: number) {
  toasts = toasts.filter((t) => t.id !== id);
  emit();
}

/**
 * Shows a short message in the corner: `toast("Key revoked")`, `toast.error("Couldn't save")`.
 * Works anywhere (not only in components) once a `Toaster` is rendered. Returns a function
 * that dismisses it.
 */
export function toast(message: ReactNode, options: ToastOptions = {}) {
  const id = nextId++;
  toasts = [...toasts.slice(-4), { id, message, ...options }];
  emit();
  return () => dismiss(id);
}
toast.success = (message: ReactNode, options?: Omit<ToastOptions, "tone">) => toast(message, { ...options, tone: "success" });
toast.warning = (message: ReactNode, options?: Omit<ToastOptions, "tone">) => toast(message, { ...options, tone: "warning" });
toast.error = (message: ReactNode, options?: Omit<ToastOptions, "tone">) => toast(message, { ...options, tone: "destructive" });

const ICONS = {
  info: { Icon: Info, className: "text-primary", rule: "border-l-primary" },
  success: { Icon: CircleCheck, className: "text-success", rule: "border-l-success" },
  warning: { Icon: TriangleAlert, className: "text-warning", rule: "border-l-warning" },
  destructive: { Icon: CircleX, className: "text-destructive", rule: "border-l-destructive" },
} as const;

function ToastItem({ t }: { t: Toast }) {
  const tone = t.tone ?? "info";
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const duration = t.duration ?? (tone === "destructive" ? 8000 : 5000);
    if (paused || !Number.isFinite(duration)) return;
    const timer = setTimeout(() => dismiss(t.id), duration);
    return () => clearTimeout(timer);
  }, [t.id, t.duration, tone, paused]);
  const { Icon, className, rule } = ICONS[tone];
  return (
    <li
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className={cn(panel, "pointer-events-auto flex w-full items-start gap-3 border-l-2 bg-card px-4 py-3 text-sm", rule)}
    >
      <Icon aria-hidden className={cn("mt-0.5 h-4 w-4 shrink-0", className)} />
      <div className="min-w-0 flex-1">
        <p className="font-semibold leading-snug text-foreground">{t.message}</p>
        {t.description && <div className="mt-0.5 text-muted-foreground">{t.description}</div>}
      </div>
      {t.action && (
        <button
          type="button"
          onClick={() => {
            t.action?.onClick();
            dismiss(t.id);
          }}
          className={cn("shrink-0 font-mono text-xs text-primary hover:underline", focusRing)}
        >
          {t.action.label}
        </button>
      )}
      <button
        type="button"
        aria-label="Dismiss"
        onClick={() => dismiss(t.id)}
        className={cn("shrink-0 text-muted-foreground transition-colors hover:text-foreground", focusRing)}
      >
        <X aria-hidden className="h-4 w-4" />
      </button>
    </li>
  );
}

/** Where `toast()` messages appear (bottom right; full width on phones). Render it once. */
export function Toaster() {
  const list = useSyncExternalStore(
    (l) => (listeners.add(l), () => listeners.delete(l)),
    () => toasts,
    () => toasts,
  );
  return (
    <section aria-label="Notifications" aria-live="polite" className="pointer-events-none fixed inset-x-4 bottom-4 z-[100] sm:left-auto sm:w-96">
      <ol className="flex flex-col gap-2">
        {list.map((t) => (
          <ToastItem key={t.id} t={t} />
        ))}
      </ol>
    </section>
  );
}
