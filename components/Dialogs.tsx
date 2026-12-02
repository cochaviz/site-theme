import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";
import { Button } from "./Button";
import { Dialog, DialogBody, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "./Dialog";
import { Field } from "./Field";
import { Input } from "./Input";

export interface ConfirmOptions {
  title: ReactNode;
  description?: ReactNode;
  /** The confirming button's label: what happens ("Revoke key"). Default `"Delete"`. */
  action?: ReactNode;
  /** Default `"Cancel"`. */
  cancelLabel?: ReactNode;
  /** `"destructive"` (default) for actions that can't be undone, `"primary"` for others. */
  tone?: "destructive" | "primary";
}

export interface PromptOptions {
  title: ReactNode;
  /** The field's label. */
  label: ReactNode;
  /** The text to start from. */
  value?: string;
  description?: ReactNode;
  placeholder?: string;
  /** Default `"Save"`. */
  submitLabel?: ReactNode;
  /** Default 200. */
  maxLength?: number;
}

export interface Dialogs {
  /** Resolves true for the action, false for Cancel or Escape. */
  confirm: (options: ConfirmOptions) => Promise<boolean>;
  /** Resolves to the trimmed text, or null when cancelled. */
  prompt: (options: PromptOptions) => Promise<string | null>;
}

type Request =
  | { kind: "confirm"; options: ConfirmOptions; resolve: (v: boolean) => void }
  | { kind: "prompt"; options: PromptOptions; resolve: (v: string | null) => void };

const Ctx = createContext<Dialogs | null>(null);

/** `confirm()` and `prompt()` of the nearest `DialogsProvider`. */
export function useDialogs(): Dialogs {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useDialogs needs a DialogsProvider above it");
  return ctx;
}

/**
 * Confirmation and one-line prompt dialogs you can await, like `window.confirm` and
 * `window.prompt` in the theme's style. Put it once near the root; then
 * `if (await confirm({ title: "Revoke this key?", action: "Revoke key" })) …`.
 * One dialog at a time: a second call waits for the first to be answered.
 */
export function DialogsProvider({ children }: { children: ReactNode }) {
  const queue = useRef<Request[]>([]);
  const [current, setCurrent] = useState<Request | null>(null);
  const [text, setText] = useState("");

  const showing = useRef<Request | null>(null);

  const show = useCallback((req: Request | null) => {
    showing.current = req;
    setCurrent(req);
    if (req?.kind === "prompt") setText(req.options.value ?? "");
  }, []);

  const next = useCallback(() => show(queue.current.shift() ?? null), [show]);

  const enqueue = useCallback(
    (req: Request) => {
      if (showing.current) queue.current.push(req);
      else show(req);
    },
    [show],
  );

  const api = useRef<Dialogs>({
    confirm: (options) => new Promise((resolve) => enqueue({ kind: "confirm", options, resolve })),
    prompt: (options) => new Promise((resolve) => enqueue({ kind: "prompt", options, resolve })),
  }).current;

  const answer = (value: boolean | string | null) => {
    if (!current) return;
    if (current.kind === "confirm") current.resolve(value === true);
    else current.resolve(typeof value === "string" ? value : null);
    next();
  };

  return (
    <Ctx.Provider value={api}>
      {children}
      <Dialog open={current !== null} onOpenChange={(open) => !open && answer(current?.kind === "confirm" ? false : null)}>
        {current?.kind === "confirm" && (
          <DialogContent size="md" dismissible={false} showClose={false} role="alertdialog">
            <DialogHeader>
              <DialogTitle>{current.options.title}</DialogTitle>
              {current.options.description && <DialogDescription>{current.options.description}</DialogDescription>}
            </DialogHeader>
            <DialogFooter className="mt-4">
              <Button variant="ghost" onClick={() => answer(false)}>
                {current.options.cancelLabel ?? "Cancel"}
              </Button>
              <Button autoFocus variant={current.options.tone === "primary" ? "primary" : "destructive"} onClick={() => answer(true)}>
                {current.options.action ?? "Delete"}
              </Button>
            </DialogFooter>
          </DialogContent>
        )}
        {current?.kind === "prompt" && (
          <DialogContent size="md">
            <form
              className="flex flex-col"
              onSubmit={(e) => {
                e.preventDefault();
                if (text.trim()) answer(text.trim());
              }}
            >
              <DialogHeader>
                <DialogTitle>{current.options.title}</DialogTitle>
                {current.options.description && <DialogDescription>{current.options.description}</DialogDescription>}
              </DialogHeader>
              <DialogBody>
                <Field label={current.options.label}>
                  <Input
                    autoFocus
                    required
                    value={text}
                    maxLength={current.options.maxLength ?? 200}
                    placeholder={current.options.placeholder}
                    onChange={(e) => setText(e.target.value)}
                  />
                </Field>
              </DialogBody>
              <DialogFooter>
                <Button variant="ghost" onClick={() => answer(null)}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary" disabled={!text.trim()}>
                  {current.options.submitLabel ?? "Save"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        )}
      </Dialog>
    </Ctx.Provider>
  );
}
