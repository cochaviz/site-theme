import { useRef, useState, type HTMLAttributes, type ReactNode } from "react";
import { Upload } from "lucide-react";
import { cn } from "../lib/utils";
import { focusRing } from "../lib/styles";

/** Whether `file` matches an accept list such as ".pdf,image/*,video/mp4". */
export function fileMatchesAccept(file: File, accept: string | undefined): boolean {
  if (!accept) return true;
  const name = file.name.toLowerCase();
  const type = file.type.toLowerCase();
  return accept
    .split(",")
    .map((a) => a.trim().toLowerCase())
    .filter(Boolean)
    .some((a) => (a.startsWith(".") ? name.endsWith(a) : a.endsWith("/*") ? type.startsWith(a.slice(0, -1)) : type === a));
}

export interface FileDropZoneProps extends Omit<HTMLAttributes<HTMLDivElement>, "onDrop" | "children" | "title"> {
  /** Called with the accepted files, from a drop or the file picker. */
  onFiles: (files: File[]) => void;
  /** Called with dropped files that don't match `accept`. */
  onReject?: (files: File[]) => void;
  /** As for `<input type="file">`: ".pdf,image/*". Applied to dropped files too. */
  accept?: string;
  /** Allow several files at once. Default `true`. */
  multiple?: boolean;
  disabled?: boolean;
  /** The main line. Default "Drop files here, or choose files". */
  title?: ReactNode;
  /** Which files are welcome. */
  hint?: ReactNode;
}

/**
 * A dashed area to drop files on, that also opens the file picker when clicked or activated
 * from the keyboard (it is a button for assistive technology).
 */
export function FileDropZone({
  onFiles,
  onReject,
  accept,
  multiple = true,
  disabled = false,
  title,
  hint,
  className,
  ...props
}: FileDropZoneProps) {
  const input = useRef<HTMLInputElement>(null);
  const [over, setOver] = useState(false);
  const depth = useRef(0);

  const take = (list: FileList | null) => {
    const files = Array.from(list ?? []).slice(0, multiple ? undefined : 1);
    const ok = files.filter((f) => fileMatchesAccept(f, accept));
    const rejected = files.filter((f) => !fileMatchesAccept(f, accept));
    if (ok.length) onFiles(ok);
    if (rejected.length) onReject?.(rejected);
  };

  return (
    <div
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-disabled={disabled || undefined}
      onClick={() => !disabled && input.current?.click()}
      onKeyDown={(e) => {
        if (!disabled && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          input.current?.click();
        }
      }}
      onDragEnter={(e) => {
        if (disabled) return;
        e.preventDefault();
        depth.current += 1;
        setOver(true);
      }}
      onDragOver={(e) => {
        if (!disabled) e.preventDefault();
      }}
      onDragLeave={() => {
        depth.current = Math.max(0, depth.current - 1);
        if (depth.current === 0) setOver(false);
      }}
      onDrop={(e) => {
        e.preventDefault();
        depth.current = 0;
        setOver(false);
        if (!disabled) take(e.dataTransfer.files);
      }}
      className={cn(
        "flex cursor-pointer flex-col items-center justify-center gap-2 border border-dashed px-6 py-10 text-center transition-colors",
        over ? "border-primary bg-primary/5" : "border-muted-foreground/40 bg-card hover:border-primary/60",
        disabled && "cursor-not-allowed opacity-50",
        focusRing,
        className,
      )}
      {...props}
    >
      <Upload aria-hidden className={cn("h-6 w-6", over ? "text-primary" : "text-muted-foreground")} />
      <p className="text-sm font-semibold text-foreground">{title ?? "Drop files here, or choose files"}</p>
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
      <input
        ref={input}
        type="file"
        tabIndex={-1}
        className="hidden"
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        onChange={(e) => {
          take(e.target.files);
          e.target.value = "";
        }}
      />
    </div>
  );
}
