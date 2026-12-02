import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { BarButton } from "./BarButton";

/**
 * `BarButton` that switches between the light and dark theme; it names the theme it
 * switches to. Needs a `ThemeProvider` above it. Renders as "light" (the dark default)
 * until mounted, so the prerendered HTML matches the first client render.
 */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted ? resolvedTheme === "dark" : true;

  return (
    <BarButton onClick={() => setTheme(isDark ? "light" : "dark")} aria-label="Toggle theme">
      <span suppressHydrationWarning>{isDark ? "light" : "dark"}</span>
    </BarButton>
  );
}
