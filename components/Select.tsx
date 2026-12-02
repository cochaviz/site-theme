import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "../lib/utils";
import { fieldBox } from "../lib/styles";

export type SelectValue = string | number | null;

export interface SelectOption<V extends SelectValue = SelectValue> {
  value: V;
  /** Plain text: a native `<option>` can't hold markup. */
  label: string;
  disabled?: boolean;
}

export interface SelectGroup<V extends SelectValue = SelectValue> {
  /** Heading of the group; without one its options stand on their own. */
  label?: string;
  options: SelectOption<V>[];
}

export interface SelectProps<V extends SelectValue> {
  value: V;
  onChange: (value: V) => void;
  /** The options… */
  options?: SelectOption<V>[];
  /** …or options in groups. */
  groups?: SelectGroup<V>[];
  /** Shown (and not choosable) while the value is none of the options. */
  placeholder?: string;
  id?: string;
  name?: string;
  disabled?: boolean;
  className?: string;
  "aria-label"?: string;
  "aria-describedby"?: string;
  "aria-invalid"?: boolean | "true" | "false";
  /** Extra content after the chevron, rarely needed. */
  children?: ReactNode;
}

/**
 * A dropdown to choose one of a list, for values that are strings, numbers or null: the
 * shape API data has. It is a native `<select>` underneath (keyboard, screen readers and
 * phones' own pickers work as usual), styled like `Input`.
 */
export function Select<V extends SelectValue>({
  value,
  onChange,
  options,
  groups,
  placeholder,
  className,
  children,
  ...props
}: SelectProps<V>) {
  const all = groups ?? [{ options: options ?? [] }];
  const flat = all.flatMap((g) => g.options);
  const index = flat.findIndex((o) => o.value === value);
  const optionEls = (opts: SelectOption<V>[], offset: number) =>
    opts.map((o, i) => (
      <option key={offset + i} value={String(offset + i)} disabled={o.disabled}>
        {o.label}
      </option>
    ));
  let offset = 0;
  return (
    <div className={cn("relative", className)}>
      <select
        value={index < 0 ? "" : String(index)}
        onChange={(e) => {
          const chosen = flat[Number(e.target.value)];
          if (chosen) onChange(chosen.value);
        }}
        className={cn(fieldBox, "h-9 cursor-pointer appearance-none pl-3 pr-9")}
        {...props}
      >
        {index < 0 && (
          <option value="" disabled>
            {placeholder ?? ""}
          </option>
        )}
        {all.map((g, gi) => {
          const els = optionEls(g.options, offset);
          offset += g.options.length;
          return g.label ? (
            <optgroup key={gi} label={g.label}>
              {els}
            </optgroup>
          ) : (
            els
          );
        })}
      </select>
      <ChevronDown aria-hidden className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      {children}
    </div>
  );
}
