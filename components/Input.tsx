import { forwardRef, type InputHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { cn } from "../lib/utils";
import { fieldBox } from "../lib/styles";

/** A one-line text field. Label it with `Field` (or `Label` and an `id`), or `aria-label`. */
export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(({ className, type = "text", ...props }, ref) => (
  <input
    ref={ref}
    type={type}
    className={cn(
      fieldBox,
      "h-9 px-3 file:mr-3 file:border-0 file:bg-transparent file:font-mono file:text-xs file:text-foreground",
      className,
    )}
    {...props}
  />
));
Input.displayName = "Input";

/** A multi-line text field, resizable vertically. */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>>(({ className, ...props }, ref) => (
  <textarea ref={ref} className={cn(fieldBox, "min-h-20 resize-y px-3 py-2 leading-relaxed", className)} {...props} />
));
Textarea.displayName = "Textarea";
