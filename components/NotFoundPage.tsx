export interface NotFoundPageProps {
  /** Where "Return to Home" goes. Default `"/"`; pass `import.meta.env.BASE_URL` on a subpath. */
  homeHref?: string;
}

/** Full-screen 404 page, for the router's `*` route. */
export function NotFoundPage({ homeHref = "/" }: NotFoundPageProps) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-muted">
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-bold">404</h1>
        <p className="mb-4 text-xl text-muted-foreground">Oops! Page not found</p>
        <a href={homeHref} className="text-primary underline hover:text-primary/90">
          Return to Home
        </a>
      </div>
    </div>
  );
}
