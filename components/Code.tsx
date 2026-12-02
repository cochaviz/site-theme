import { useEffect, useRef, useState, type HTMLAttributes, type ReactNode } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "../lib/utils";
import { focusRing } from "../lib/styles";

/** Inline literal code or data in running text: a command, a filter, a hash. Slightly rounded, as in the posts. */
export function Code({ className, ...props }: HTMLAttributes<HTMLElement>) {
  return (
    <code
      className={cn(
        "rounded border border-[hsl(var(--code-border))] bg-[hsl(var(--code-bg))] px-1.5 py-0.5 font-mono text-[0.875em] text-foreground",
        className,
      )}
      {...props}
    />
  );
}

/**
 * Copies `text` to the clipboard; false when the browser refused. `navigator.clipboard`
 * needs a secure context (HTTPS or localhost): elsewhere it falls back to a hidden textarea.
 */
export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.append(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    return ok;
  } catch {
    return false;
  }
}

export interface CopyButtonProps {
  /** The text to copy, or a function that returns it at click time. */
  value: string | (() => string);
  /** Accessible name. Default `"Copy"`. */
  label?: string;
  /** Called after copying, e.g. to show a toast instead of the tick. */
  onCopied?: () => void;
  className?: string;
}

/** A small icon button that copies a value and shows a tick for a moment. */
export function CopyButton({ value, label = "Copy", onCopied, className }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  return (
    <button
      type="button"
      aria-label={copied ? "Copied" : label}
      title={copied ? "Copied" : label}
      onClick={async () => {
        if (await copyText(typeof value === "function" ? value() : value)) {
          setCopied(true);
          onCopied?.();
          clearTimeout(timer.current);
          timer.current = setTimeout(() => setCopied(false), 1500);
        }
      }}
      className={cn(
        "inline-flex h-7 w-7 items-center justify-center text-[hsl(var(--code-muted))] transition-colors hover:text-primary",
        focusRing,
        className,
      )}
    >
      {copied ? <Check aria-hidden className="h-3.5 w-3.5 text-success" /> : <Copy aria-hidden className="h-3.5 w-3.5" />}
    </button>
  );
}

export interface CodeBlockProps extends Omit<HTMLAttributes<HTMLPreElement>, "title"> {
  /** A caption above the block: a file name, a tool. */
  title?: ReactNode;
  /** Show a copy button; it copies the block's text. */
  copy?: boolean;
  /** Classes for the outer frame (the `<pre>` takes `className`). */
  frameClassName?: string;
}

/** A block of literal code or output, in mono on the code ground, optionally with a copy button. */
export function CodeBlock({ title, copy = false, className, frameClassName, children, ...props }: CodeBlockProps) {
  const pre = useRef<HTMLPreElement>(null);
  const copyButton = copy && <CopyButton value={() => pre.current?.textContent ?? ""} label="Copy code" />;
  return (
    <div className={cn("border border-[hsl(var(--code-border))] bg-[hsl(var(--code-bg))]", frameClassName)}>
      {title && (
        <div className="flex items-center justify-between gap-2 border-b border-[hsl(var(--code-border))] py-0.5 pl-4 pr-1">
          <span className="truncate font-mono text-xs uppercase tracking-wide text-[hsl(var(--code-muted))]">{title}</span>
          {copyButton}
        </div>
      )}
      <div className="relative">
        {!title && copy && <div className="absolute right-1 top-1">{copyButton}</div>}
        <pre ref={pre} className={cn("overflow-x-auto p-4 font-mono text-sm leading-relaxed text-foreground", !title && copy && "pr-10", className)} {...props}>
          {children}
        </pre>
      </div>
    </div>
  );
}
