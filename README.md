# site-theme

Component library and shared look-and-feel for
[cochaviz.github.io](https://github.com/cochaviz/cochaviz.github.io),
[cantpwn](https://github.com/cochaviz/cantpwn) and
[security-conferences](https://github.com/cochaviz/security-conferences), and the web
interface of malxiv. Sites install it with npm, straight from this repo (see Consuming).

**Preview and docs:** `npm run dev` (every component, with live examples, props and setup),
built from `preview/`. Not published; it's for working on the theme.

## Contents

- `index.ts` – the components, hooks and `cn()`: `import { TopBar, ThemeToggle } from "@cochaviz/site-theme"`
  - Layout: `ThemeProvider`, `PageColumn`, `TopBar`, `ReadingProgress`, `NotFoundPage`
  - Actions and links: `BarButton`, `ThemeToggle`, `ButtonLink`, `ExternalLink`, `NavLink`,
    `TableOfContents`
  - Content: `TypedTitle`, `TypedWordmark`, `SectionHeading`, `AccentBlock`, `LinkCard`, `Badge`
  - App, for interfaces that do more than show content: `AppBar`, `PageHeader`, `Button`,
    `Input`/`Textarea`, `SearchInput`, `Field`/`Label`/`Checkbox`/`CheckboxField`, `Select`, `Switch`,
    `ToggleGroup`, `FileDropZone`, `Tabs`, `DropdownMenu`, `Tooltip`, `Dialog`/`FormDialog`,
    `DialogsProvider`/`useDialogs` (awaitable confirm and prompt), `Toaster`/`toast`, `Card`,
    `Tag`, `Alert`, `EmptyState`, `Spinner`, `Skeleton`, `Progress`, `Separator`,
    `Code`/`CodeBlock`/`CopyButton`, `DescriptionList`, `Stat`/`StatGroup`, `Table`, `DataTable`, `Pagination`, `RelativeTime`,
    `Glyph`/`GLYPHS` (angular marker shapes, also as ECharts symbols), `Legend`/`LegendItem`,
    `Slot` (for `asChild`). No dependencies beyond the peers: menus and tooltips use the
    browser's Popover API, dialogs the native `<dialog>`, and positions are set through
    `element.style`, so they work under a strict Content-Security-Policy.
  - Hooks and utilities: `useHideOnScroll`, `useActiveHeading`, `cn`, `formatRelativeTime`,
    `formatDateTime`, `themeColor`/`chartColor`/`useThemeChange` (token colours for canvas charts),
    `chartTheme`/`useChartTheme` (an ECharts theme from the tokens), `withAlpha`, `mixColors`
- `styles/index.css` – self-hosted fonts (`fonts.css`, files in `fonts/`) with metric-matched
  fallbacks (`fallback-fonts.css`), design tokens (`tokens.css`), base styles (`base.css`) and
  shared component classes (`components.css`, e.g. `.section-heading`, `.btn-outline-primary`)
- `tailwind.preset.ts` – Tailwind v3 preset (container, fonts, color map, radius, animations)
- `styles/tailwind4.css` – the same for Tailwind v4: `styles/index.css` plus the colours, fonts
  and radius as v4 theme variables, and the `dark` variant on the `.dark` class
- `ssg-options.js` – shared vite-react-ssg options (deferred script, critical CSS, workarounds)
- `lib/no-loader-data.ts` – import first in `main.tsx` (for sites without route loaders): stops
  clicks failing in tabs opened before a deploy
- `preview/` – the docs site (vite-react-ssg); not part of the library

Source only, no build step: the sites compile it (Vite transforms TypeScript in
`node_modules` too). `package.json` lists what the library needs as `peerDependencies`; npm
installs them in the site. `ssg-options.js` is plain JavaScript with JSDoc types, because
Node loads it with the Vite config and won't strip types under `node_modules`.

## Consuming

```sh
npm install github:cochaviz/site-theme
```

The lockfile pins the commit. Import from the package: `import { TopBar } from "@cochaviz/site-theme"`.

```ts
// tailwind.config.ts
import preset from "@cochaviz/site-theme/tailwind.preset";
export default {
  presets: [preset],
  darkMode: ["class"],
  // lib/ holds class strings the components share
  content: ["./src/**/*.{ts,tsx}", "./node_modules/@cochaviz/site-theme/{components,lib}/**/*.{ts,tsx}"],
};
```

```css
/* src/index.css – must be the first line */
@import "@cochaviz/site-theme/styles/index.css";
```

```ts
// vite.config.ts
import { ssgOptions } from "@cochaviz/site-theme/ssg-options";
export default defineConfig({ ssgOptions });
```

```ts
// src/main.tsx – first line, for sites without route loaders
import "@cochaviz/site-theme/lib/no-loader-data";
```

TypeScript needs `"moduleResolution": "bundler"` (for the package's `exports`). Sites may
compile with `strict` off, so the library mustn't depend on null narrowing.

### Tailwind v4, React 19, React Router 7+

The library supports both stacks (see `peerDependencies`). A site on the newer one:

```css
/* src/index.css */
@import "tailwindcss";
@import "@cochaviz/site-theme/styles/tailwind4.css";
@source "../node_modules/@cochaviz/site-theme/components";
@source "../node_modules/@cochaviz/site-theme/lib";
```

```ts
// vite.config.ts
resolve: {
  alias: {
    // NavLink imports react-router-dom, which React Router 7+ folded into react-router
    "react-router-dom": "react-router",
  },
},
```

```jsonc
// tsconfig.json: the same for the type checker
"paths": { "react-router-dom": ["./node_modules/react-router"] }
```

Use next-themes 0.4 (0.3 doesn't accept React 19) and tailwind-merge 3 (for v4 class names).
Under a Content-Security-Policy without `'unsafe-inline'` in `style-src`, pass the page's
nonce to `<ThemeProvider nonce={nonce}>`: next-themes adds a `<style>` while switching. The
inline script next-themes renders doesn't run in a client-rendered app; apply the stored
theme before the first paint with a small external script instead (read `localStorage.theme`,
add `light` or `dark` to `<html>`).

## Developing

```sh
npm install
npm run dev        # the preview, at http://localhost:8081
npm run build      # typecheck (library + preview), then build the preview to preview/dist
```

A new component goes in `components/`, is exported from `index.ts`, and gets a docs page in
`preview/src/docs/registry.tsx` with its examples in `preview/src/examples/` (each example
is rendered and its source shown as is). The typecheck fails for an export without a page,
and the preview build fails for a class in `styles/components.css` without a demo.

To try unpushed changes in a site, install a packed copy there, then put the GitHub
dependency back before committing the site:

```sh
npm pack --pack-destination /tmp                    # here
npm install /tmp/cochaviz-site-theme-<version>.tgz  # in the site
```

`npm pack --dry-run` lists what a site gets (`files` in `package.json`; not `preview/`).

## Updating the sites

1. Commit and push here.
2. In each site: `npm install github:cochaviz/site-theme`, then commit `package-lock.json`.
