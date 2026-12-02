import {
  cloneElement,
  createContext,
  isValidElement,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
  type HTMLAttributes,
  type ReactElement,
  type ReactNode,
} from "react";
import { X } from "lucide-react";
import { cn } from "../lib/utils";
import { focusRing } from "../lib/styles";
import { Alert, AlertDescription } from "./Alert";
import { Button } from "./Button";

interface DialogContext {
  open: boolean;
  setOpen: (open: boolean) => void;
  titleId: string;
  descriptionId: string;
}
const Ctx = createContext<DialogContext | null>(null);
function useDialog() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("Dialog parts must be inside a Dialog");
  return ctx;
}

export interface DialogProps {
  /** Controlled open state. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Uncontrolled: open at first. */
  defaultOpen?: boolean;
  children: ReactNode;
}

/**
 * A modal window: compose `DialogTrigger` (optional), `DialogContent` with `DialogHeader`
 * (`DialogTitle`, `DialogDescription`), the body, and `DialogFooter`. It is a native
 * `<dialog>`, so focus stays inside, Escape closes it and the page behind is inert. For a
 * form in a dialog, `FormDialog` does the wiring; for a yes/no question, `useDialogs`.
 */
export function Dialog({ open: openProp, onOpenChange, defaultOpen = false, children }: DialogProps) {
  const [inner, setInner] = useState(defaultOpen);
  const open = openProp ?? inner;
  const setOpen = (next: boolean) => {
    if (openProp === undefined) setInner(next);
    onOpenChange?.(next);
  };
  const titleId = useId();
  const descriptionId = useId();
  return <Ctx.Provider value={{ open, setOpen, titleId, descriptionId }}>{children}</Ctx.Provider>;
}

/** Makes its only child (usually a `Button`) open the dialog. */
export function DialogTrigger({ children }: { children: ReactElement }) {
  const { setOpen } = useDialog();
  if (!isValidElement(children)) return children;
  const own = children.props as { onClick?: (e: unknown) => void };
  return cloneElement(children as ReactElement<Record<string, unknown>>, {
    onClick: (e: unknown) => {
      own.onClick?.(e);
      setOpen(true);
    },
  });
}

const WIDTHS = { sm: "max-w-sm", md: "max-w-md", lg: "max-w-lg", xl: "max-w-2xl", "2xl": "max-w-4xl" } as const;

export interface DialogContentProps extends HTMLAttributes<HTMLDialogElement> {
  /** Width. Default `"lg"`. */
  size?: keyof typeof WIDTHS;
  /** Show the × in the corner. Default `true`. */
  showClose?: boolean;
  /** Close on a click on the backdrop. Default `true`; false for questions that need an answer. */
  dismissible?: boolean;
}

export function DialogContent({ size = "lg", showClose = true, dismissible = true, className, children, ...props }: DialogContentProps) {
  const { open, setOpen, titleId, descriptionId } = useDialog();
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    else if (!open && el.open) el.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      onCancel={(e) => {
        e.preventDefault();
        setOpen(false);
      }}
      onClick={(e) => {
        // A click on the dialog element itself, outside its content box, is on the backdrop.
        if (!dismissible || e.target !== e.currentTarget) return;
        const r = e.currentTarget.getBoundingClientRect();
        const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
        if (!inside) setOpen(false);
      }}
      className={cn(
        "m-auto max-h-[min(85vh,48rem)] w-[calc(100%-2rem)] overflow-hidden border border-border bg-background p-0 text-foreground shadow-2xl shadow-black/30 backdrop:bg-black/60",
        WIDTHS[size],
        className,
      )}
      {...props}
    >
      {open && (
        <div className="flex max-h-[min(85vh,48rem)] flex-col">
          {children}
          {showClose && (
            <button
              type="button"
              aria-label="Close"
              onClick={() => setOpen(false)}
              className={cn("absolute right-3 top-3 p-1 text-muted-foreground transition-colors hover:text-foreground", focusRing)}
            >
              <X aria-hidden className="h-4 w-4" />
            </button>
          )}
        </div>
      )}
    </dialog>
  );
}

export function DialogHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex flex-col gap-1.5 px-6 pb-2 pr-12 pt-6", className)} {...props} />;
}

export function DialogTitle({ className, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  const { titleId } = useDialog();
  return <h2 id={titleId} className={cn("text-lg font-semibold leading-tight", className)} {...props} />;
}

export function DialogDescription({ className, ...props }: HTMLAttributes<HTMLParagraphElement>) {
  const { descriptionId } = useDialog();
  return <p id={descriptionId} className={cn("text-sm text-muted-foreground", className)} {...props} />;
}

/** The dialog's own content area; scrolls when tall. */
export function DialogBody({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("min-h-0 flex-1 overflow-y-auto px-6 py-4", className)} {...props} />;
}

/** Buttons at the bottom, right-aligned (the main one last). */
export function DialogFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("flex flex-wrap items-center justify-end gap-2 border-t border-border bg-card px-6 py-3", className)}
      {...props}
    />
  );
}

/** Closes the dialog it's in: for a button of your own in a footer. */
export function useDialogClose() {
  const { setOpen } = useDialog();
  return () => setOpen(false);
}

export interface FormDialogProps {
  title: ReactNode;
  /** One sentence under the title. */
  description?: ReactNode;
  /** The fields. */
  children: ReactNode;
  /**
   * Saves the form. It closes the dialog when it returns; when it throws, the error is
   * shown and the dialog stays open; returning `false` stays open quietly. Without it the
   * dialog only has a Close button: a dialog to read.
   */
  onSubmit?: () => unknown;
  /** Default `"Save"`. Say what happens: "Create key", not "OK". */
  submitLabel?: ReactNode;
  /** Default `"Cancel"`. */
  cancelLabel?: ReactNode;
  /** `"destructive"` for a submit that deletes or refuses something. Default `"primary"`. */
  submitVariant?: "primary" | "destructive";
  submitDisabled?: boolean;
  /** An element that opens the dialog (uncontrolled use). */
  trigger?: ReactElement;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  size?: DialogContentProps["size"];
  className?: string;
}

/**
 * A form in a dialog: title, fields, and Cancel and a submit button in a footer that stays in
 * view. Enter submits once the browser has checked `required` and the like; the submit
 * button shows a spinner while `onSubmit` runs, and a thrown error is shown above it.
 */
export function FormDialog({
  title,
  description,
  children,
  onSubmit,
  submitLabel = "Save",
  cancelLabel = "Cancel",
  submitVariant = "primary",
  submitDisabled = false,
  trigger,
  open: openProp,
  onOpenChange,
  size,
  className,
}: FormDialogProps) {
  const [inner, setInner] = useState(false);
  const open = openProp ?? inner;
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const setOpen = (next: boolean) => {
    if (busy && !next) return;
    if (openProp === undefined) setInner(next);
    if (!next) setError(null);
    onOpenChange?.(next);
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!onSubmit) return setOpen(false);
    setBusy(true);
    setError(null);
    try {
      const result = await onSubmit();
      setBusy(false);
      if (result !== false) setOpen(false);
    } catch (err) {
      setBusy(false);
      setError(err instanceof Error ? err.message : String(err));
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {trigger && <DialogTrigger>{trigger}</DialogTrigger>}
      <DialogContent size={size} className={className}>
        <form onSubmit={submit} className="flex min-h-0 flex-1 flex-col">
          <DialogHeader>
            <DialogTitle>{title}</DialogTitle>
            {description && <DialogDescription>{description}</DialogDescription>}
          </DialogHeader>
          <DialogBody className="flex flex-col gap-4">
            {children}
            {error && (
              <Alert tone="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
          </DialogBody>
          <DialogFooter>
            {onSubmit ? (
              <>
                <Button variant="ghost" onClick={() => setOpen(false)} disabled={busy}>
                  {cancelLabel}
                </Button>
                <Button type="submit" variant={submitVariant} loading={busy} disabled={submitDisabled}>
                  {submitLabel}
                </Button>
              </>
            ) : (
              <Button type="submit">Close</Button>
            )}
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
