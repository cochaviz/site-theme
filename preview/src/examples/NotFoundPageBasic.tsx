import { NotFoundPage } from "@theme";

// The router's catch-all route: { path: "*", element: <NotFound /> }
export default function NotFound() {
  return <NotFoundPage homeHref={import.meta.env.BASE_URL} />;
}
