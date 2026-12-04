import { Outlet } from "react-router-dom";
import { NotFoundPage, ThemeProvider } from "@cochaviz/site-theme";
import { Shell } from "./components/Shell";
import { pages } from "./docs/registry";
import { Overview } from "./pages/Overview";
import { Foundations } from "./pages/Foundations";
import { ComponentPage } from "./pages/ComponentPage";

function Layout() {
  return (
    <ThemeProvider>
      <Outlet />
    </ThemeProvider>
  );
}

export const routes = [
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        element: <Shell />,
        children: [
          { index: true, element: <Overview /> },
          { path: "foundations", element: <Foundations /> },
          ...pages.map((page) => ({ path: `components/${page.slug}`, element: <ComponentPage page={page} /> })),
        ],
      },
      { path: "*", element: <NotFoundPage homeHref={import.meta.env.BASE_URL} /> },
    ],
  },
];
