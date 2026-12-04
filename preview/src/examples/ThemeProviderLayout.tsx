import { Outlet } from "react-router-dom";
import { ThemeProvider } from "@cochaviz/site-theme";

// src/App.tsx: the layout route every page renders inside
export default function Layout() {
  return (
    <ThemeProvider>
      <Outlet />
    </ThemeProvider>
  );
}
