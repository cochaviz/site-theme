import {
  createContext,
  useContext,
  useId,
  useState,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type KeyboardEvent,
} from "react";
import { cn } from "../lib/utils";
import { focusRing } from "../lib/styles";

interface TabsContext {
  value: string;
  setValue: (value: string) => void;
  baseId: string;
}
const Ctx = createContext<TabsContext | null>(null);
function useTabs() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("Tabs parts must be inside Tabs");
  return ctx;
}

export interface TabsProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Controlled: the selected tab's value. */
  value?: string;
  onValueChange?: (value: string) => void;
  /** Uncontrolled: the tab selected at first. */
  defaultValue?: string;
}

/**
 * Views of one thing, one at a time: `TabsList` with a `TabsTrigger` per view, and a
 * `TabsContent` for each (or none, when the tabs only filter something else). Arrow keys
 * move between the tabs. Mono labels in sentence case, the selected one underlined in
 * primary.
 */
export function Tabs({ value: valueProp, onValueChange, defaultValue = "", className, ...props }: TabsProps) {
  const [inner, setInner] = useState(defaultValue);
  const value = valueProp ?? inner;
  const setValue = (v: string) => {
    if (valueProp === undefined) setInner(v);
    onValueChange?.(v);
  };
  const baseId = useId();
  return (
    <Ctx.Provider value={{ value, setValue, baseId }}>
      <div className={className} {...props} />
    </Ctx.Provider>
  );
}

export function TabsList({ className, onKeyDown, ...props }: HTMLAttributes<HTMLDivElement>) {
  const move = (e: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(e);
    const tabs = Array.from(e.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]:not(:disabled)'));
    const i = tabs.indexOf(document.activeElement as HTMLButtonElement);
    if (i < 0) return;
    const to =
      e.key === "ArrowRight" ? tabs[(i + 1) % tabs.length] : e.key === "ArrowLeft" ? tabs[(i - 1 + tabs.length) % tabs.length] : e.key === "Home" ? tabs[0] : e.key === "End" ? tabs[tabs.length - 1] : null;
    if (to) {
      e.preventDefault();
      to.focus();
      to.click();
    }
  };
  return (
    <div
      role="tablist"
      onKeyDown={move}
      className={cn("flex items-center gap-5 overflow-x-auto pb-2", className)}
      {...props}
    />
  );
}

export interface TabsTriggerProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  value: string;
}

export function TabsTrigger({ value, className, onClick, ...props }: TabsTriggerProps) {
  const tabs = useTabs();
  const selected = tabs.value === value;
  return (
    <button
      type="button"
      role="tab"
      id={`${tabs.baseId}-tab-${value}`}
      aria-selected={selected}
      aria-controls={`${tabs.baseId}-panel-${value}`}
      tabIndex={selected ? 0 : -1}
      data-state={selected ? "active" : "inactive"}
      onClick={(e) => {
        onClick?.(e);
        if (!e.defaultPrevented) tabs.setValue(value);
      }}
      className={cn(
        // Mono in sentence case (no caps, like the headings), underlined in primary while selected.
        "inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap py-1 font-mono text-sm text-muted-foreground transition-colors hover:text-foreground disabled:pointer-events-none disabled:opacity-50 [&_svg]:h-3.5 [&_svg]:w-3.5",
        selected && "text-foreground underline decoration-primary decoration-2 underline-offset-[6px]",
        focusRing,
        className,
      )}
      {...props}
    />
  );
}

export interface TabsContentProps extends HTMLAttributes<HTMLDivElement> {
  value: string;
  /** Keep it rendered (hidden) while another tab is selected, to keep its state. */
  keepMounted?: boolean;
}

export function TabsContent({ value, keepMounted = false, className, ...props }: TabsContentProps) {
  const tabs = useTabs();
  const selected = tabs.value === value;
  if (!selected && !keepMounted) return null;
  return (
    <div
      role="tabpanel"
      id={`${tabs.baseId}-panel-${value}`}
      aria-labelledby={`${tabs.baseId}-tab-${value}`}
      hidden={!selected}
      className={cn("pt-6", className)}
      {...props}
    />
  );
}
