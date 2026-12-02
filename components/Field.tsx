import {
  cloneElement,
  forwardRef,
  isValidElement,
  useId,
  type HTMLAttributes,
  type InputHTMLAttributes,
  type LabelHTMLAttributes,
  type ReactElement,
  type ReactNode,
} from "react";
import { Check } from "lucide-react";
import { cn } from "../lib/utils";
import { focusRing } from "../lib/styles";

/** A form control's label: small, semibold, sentence case, no colon. */
export const Label = forwardRef<HTMLLabelElement, LabelHTMLAttributes<HTMLLabelElement>>(({ className, ...props }, ref) => (
  <label ref={ref} className={cn("text-sm font-semibold leading-none text-foreground", className)} {...props} />
));
Label.displayName = "Label";

/** What `Field` wires onto its control. */
export interface FieldControlProps {
  id: string;
  "aria-describedby"?: string;
  "aria-invalid"?: true;
}

export interface FieldProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  label: ReactNode;
  /** Help under the label: format, units, where the value comes from. */
  hint?: ReactNode;
  /** What is wrong and how to fix it; marks the control invalid. */
  error?: ReactNode;
  /** Add "(optional)" after the label. */
  optional?: boolean;
  /** The control's id. Default: generated. */
  id?: string;
  /** One control element (it gets the id and aria props), or a function that spreads them. */
  children: ReactElement | ((control: FieldControlProps) => ReactNode);
}

/**
 * A control with its label, an optional hint and an error message, wired together for
 * screen readers (`id`, `aria-describedby`, `aria-invalid`).
 */
export function Field({ label, hint, error, optional = false, id: idProp, className, children, ...props }: FieldProps) {
  const generated = useId();
  const childId = isValidElement(children) ? ((children.props as { id?: string }).id ?? undefined) : undefined;
  const id = idProp ?? childId ?? generated;
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const control: FieldControlProps = {
    id,
    "aria-describedby": [hintId, errorId].filter(Boolean).join(" ") || undefined,
    "aria-invalid": error ? true : undefined,
  };
  return (
    <div className={cn("flex flex-col gap-1.5", className)} {...props}>
      <Label htmlFor={id}>
        {label}
        {optional && <span className="ml-1 font-normal text-muted-foreground">(optional)</span>}
      </Label>
      {hint && (
        <p id={hintId} className="text-xs text-muted-foreground">
          {hint}
        </p>
      )}
      {typeof children === "function" ? children(control) : cloneElement(children, control)}
      {error && (
        <p id={errorId} className="text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "onChange"> {
  onCheckedChange?: (checked: boolean) => void;
  onChange?: InputHTMLAttributes<HTMLInputElement>["onChange"];
}

/** A square checkbox (a real `<input type="checkbox">`, so forms and labels work as usual). */
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(({ className, onCheckedChange, onChange, ...props }, ref) => (
  <span className={cn("relative inline-flex h-4 w-4 shrink-0", className)}>
    <input
      ref={ref}
      type="checkbox"
      className={cn(
        "peer h-4 w-4 cursor-pointer appearance-none border border-input bg-background transition-colors checked:border-primary checked:bg-primary hover:border-primary disabled:cursor-not-allowed disabled:opacity-50",
        focusRing,
      )}
      onChange={(e) => {
        onChange?.(e);
        onCheckedChange?.(e.target.checked);
      }}
      {...props}
    />
    <Check
      aria-hidden
      strokeWidth={3}
      className="pointer-events-none absolute inset-0.5 h-3 w-3 text-primary-foreground opacity-0 peer-checked:opacity-100"
    />
  </span>
));
Checkbox.displayName = "Checkbox";

export interface CheckboxFieldProps extends Omit<CheckboxProps, "className"> {
  label: ReactNode;
  /** One line under the label. */
  hint?: ReactNode;
  className?: string;
}

/** A checkbox with its label beside it (clicking the label toggles it) and an optional hint. */
export function CheckboxField({ label, hint, id: idProp, className, ...props }: CheckboxFieldProps) {
  const generated = useId();
  const id = idProp ?? generated;
  const hintId = hint ? `${id}-hint` : undefined;
  return (
    <div className={cn("flex items-start gap-2.5", className)}>
      <Checkbox id={id} aria-describedby={hintId} className="mt-0.5" {...props} />
      <div className="flex flex-col gap-0.5">
        <label htmlFor={id} className="cursor-pointer text-sm leading-snug text-foreground">
          {label}
        </label>
        {hint && (
          <p id={hintId} className="text-xs text-muted-foreground">
            {hint}
          </p>
        )}
      </div>
    </div>
  );
}
