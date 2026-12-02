// Import from the site's main.tsx, for sites without route loaders (all of them, so far).
//
// vite-react-ssg gives every route a loader that, on the first client-side navigation,
// fetches static-loader-data-manifest-<build hash>.json. Every deploy renames that file,
// so in a tab opened (or an HTML page cached) before a deploy, the fetch gets the 404 page
// and every click fails with "JSON.parse: unexpected character". With no loaders there's
// no data to fetch: hand it an empty manifest up front, so it never asks.
// (vite-react-ssg declares this global itself, as `any`; not repeated here so the two
// declarations can't clash.)
type SsgWindow = { __VITE_REACT_SSG_STATIC_LOADER_DATA__?: Record<string, unknown> };

if (typeof window !== "undefined") (window as unknown as SsgWindow).__VITE_REACT_SSG_STATIC_LOADER_DATA__ ??= {};

export {};
