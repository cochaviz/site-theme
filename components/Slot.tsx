import {
  Children,
  cloneElement,
  forwardRef,
  isValidElement,
  type HTMLAttributes,
  type ReactElement,
  type ReactNode,
  type Ref,
} from "react";
import { cn } from "../lib/utils";

/** Calls every ref with the node: for a component that needs its own ref and the caller's. */
export function mergeRefs<T>(...refs: (Ref<T> | undefined)[]) {
  return (node: T | null) => {
    for (const ref of refs) {
      if (typeof ref === "function") ref(node);
      else if (ref) (ref as { current: T | null }).current = node;
    }
  };
}

type AnyProps = Record<string, unknown>;

/**
 * Renders its only child with its own props merged in, for `asChild`: `<Button asChild><Link
 * to="/">Home</Link></Button>` is a router link that looks like a button. Classes are merged
 * with `cn()`, event handlers both run (the child's first), and refs both get the node.
 */
export const Slot = forwardRef<HTMLElement, HTMLAttributes<HTMLElement> & { children?: ReactNode }>(
  ({ children, ...props }, ref) => {
    const child = Children.only(children);
    if (!isValidElement(child)) return null;
    const own = child.props as AnyProps;
    const merged: AnyProps = { ...props, ...own };
    for (const key of Object.keys(props)) {
      const outer = (props as AnyProps)[key];
      const inner = own[key];
      if (/^on[A-Z]/.test(key) && typeof outer === "function" && typeof inner === "function") {
        merged[key] = (...args: unknown[]) => {
          (inner as (...a: unknown[]) => void)(...args);
          (outer as (...a: unknown[]) => void)(...args);
        };
      }
    }
    merged.className = cn(props.className, own.className as string | undefined);
    if (props.style || own.style) merged.style = { ...props.style, ...(own.style as object) };
    // React 19 passes ref as a prop, React 18 keeps it on the element.
    const childRef = (own.ref ?? (child as unknown as { ref?: Ref<HTMLElement> }).ref) as Ref<HTMLElement> | undefined;
    merged.ref = mergeRefs(ref, childRef);
    return cloneElement(child as ReactElement<AnyProps>, merged);
  },
);
Slot.displayName = "Slot";
