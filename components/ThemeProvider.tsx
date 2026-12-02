import type { ReactNode } from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";

/**
 * Wrap the app in this (in the router layout). Dark by default, follows the system when chosen. Transitions are suspended while the
 * theme switches: otherwise every element's colour transition (see base.css) runs at
 * once and nested text visibly lags behind the background.
 *
 * Under a Content-Security-Policy without 'unsafe-inline', pass the page's `nonce`: the
 * `<style>` that suspends transitions carries it.
 */
export function ThemeProvider({ children, nonce }: { children: ReactNode; nonce?: string }) {
  return (
    <NextThemesProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange nonce={nonce}>
      {children}
    </NextThemesProvider>
  );
}
