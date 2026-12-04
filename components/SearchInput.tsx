import { forwardRef, type InputHTMLAttributes } from "react";
import { Search } from "lucide-react";
import { cn } from "../lib/utils";
import { fieldBox } from "../lib/styles";
import { Spinner } from "./Spinner";

export interface SearchInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "value" | "onChange" | "type" | "size"> {
  value: string;
  onValueChange: (value: string) => void;
  /** Show a spinner at the end, e.g. while a debounced search runs. */
  busy?: boolean;
  /** `"sm"`: as tall as a small `Button`, for toolbars. Default `"md"`. */
  size?: "sm" | "md";
}

/**
 * A search field: `Input` with a magnifier, a spinner while `busy`, and Escape to clear it.
 * Give it an `aria-label` (or a `Field`) that says what it searches.
 */
export const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(
  ({ value, onValueChange, busy = false, size = "md", className, onKeyDown, ...props }, ref) => (
    <div className={cn("relative", className)}>
      <Search aria-hidden className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
      <input
        ref={ref}
        type="search"
        value={value}
        onChange={(e) => onValueChange(e.target.value)}
        onKeyDown={(e) => {
          onKeyDown?.(e);
          if (!e.defaultPrevented && e.key === "Escape" && value) {
            e.preventDefault();
            onValueChange("");
          }
        }}
        className={cn(
          fieldBox,
          "pl-8 pr-8 [&::-webkit-search-cancel-button]:appearance-none",
          size === "sm" ? "h-[1.875rem] font-mono text-xs" : "h-9",
        )}
        {...props}
      />
      {busy && <Spinner size="sm" label="Searching" className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" />}
    </div>
  ),
);
SearchInput.displayName = "SearchInput";
