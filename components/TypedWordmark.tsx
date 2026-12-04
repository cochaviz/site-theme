import { useEffect, useRef, useState } from "react";
import { cn } from "../lib/utils";

export interface TypedWordmarkProps {
  /** Shown first, in mono: the app's name. */
  from: string;
  /** Typed in its place, in bold sans: what it is. */
  to: string;
  className?: string;
}

const mono = "font-mono font-medium tracking-normal";
const cell = "col-start-1 row-start-1 whitespace-nowrap";
const cursor = "inline-block ml-1 w-[0.45em] h-[0.9em] translate-y-[0.1em] bg-primary/50 animate-[pulse_1.5s_steps(1)_infinite]";

/**
 * `TypedTitle` on one line, for an app's name in the `AppBar` (in `AppBarBrand`): every so
 * often it deletes `from` and types `to`, then back, with the same cursor and timing. Not a
 * heading, so the page keeps its own `h1`.
 *
 * Nothing around it moves: invisible copies of both strings share its grid cell, so it is
 * always as wide as the wider one. Screen readers get `from` only; with
 * prefers-reduced-motion it stays still.
 */
export function TypedWordmark({ from, to, className }: TypedWordmarkProps) {
  const [state, setState] = useState({ text: from, showingFrom: true });
  const forward = useRef(true);

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    const delay = 1500;
    const typeSpeed = 80;
    const cyclePause = 10000;
    let timeout: ReturnType<typeof setTimeout>;

    const runCycle = () => {
      const a = forward.current ? from : to;
      const b = forward.current ? to : from;
      const showingFrom = forward.current;
      let i = a.length;

      const del = () => {
        i--;
        setState({ text: a.slice(0, i), showingFrom });
        if (i > 0) {
          timeout = setTimeout(del, typeSpeed * 0.6);
          return;
        }
        let j = 0;
        const type = () => {
          j++;
          setState({ text: b.slice(0, j), showingFrom: !showingFrom });
          if (j < b.length) {
            timeout = setTimeout(type, typeSpeed);
          } else {
            forward.current = !forward.current;
            timeout = setTimeout(runCycle, cyclePause);
          }
        };
        timeout = setTimeout(type, typeSpeed * 2);
      };
      timeout = setTimeout(del, typeSpeed);
    };

    timeout = setTimeout(runCycle, delay);
    return () => clearTimeout(timeout);
  }, [from, to]);

  return (
    <span className={cn("grid leading-none text-foreground", className)}>
      <span className="sr-only">{from}</span>
      {/* reserve the width of both strings (plus the cursor) */}
      <span aria-hidden className={cn(cell, "invisible", mono)}>
        {from}
        <span className={cursor} />
      </span>
      <span aria-hidden className={cn(cell, "invisible font-sans font-bold")}>
        {to}
        <span className={cursor} />
      </span>
      <span aria-hidden className={cn(cell, state.showingFrom ? mono : "font-sans font-bold")}>
        {state.text}
        <span className={cursor} />
      </span>
    </span>
  );
}
