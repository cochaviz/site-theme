# site-theme

Component library and shared look-and-feel for
[cochaviz.github.io](https://github.com/cochaviz/cochaviz.github.io),
[cantpwn](https://github.com/cochaviz/cantpwn) and
[security-conferences](https://github.com/cochaviz/security-conferences), and the web
interface of malxiv. Each site mounts this repo as a git submodule at `./theme`.

**Preview and docs: <https://cochaviz.com/site-theme/>** (every component, with live
examples, props and setup), built from `preview/`.

## Contents

- `index.ts` – the components, hooks and `cn()`: `import { TopBar, ThemeToggle } from "@theme"`
  - Layout: `ThemeProvider`, `PageColumn`, `TopBar`, `ReadingProgress`, `NotFoundPage`
  - Actions and links: `BarButton`, `ThemeToggle`, `ButtonLink`, `ExternalLink`, `NavLink`,
    `TableOfContents`
  - Content: `TypedTitle`, `SectionHeading`, `AccentBlock`, `LinkCard`, `Badge`
  - App, for interfaces that do more than show content: `AppBar`, `PageHeader`, `Button`,
    `Input`/`Textarea`, `Field`/`Label`/`Checkbox`/`CheckboxField`, `Select`, `Switch`,
    `ToggleGroup`, `FileDropZone`, `Tabs`, `DropdownMenu`, `Tooltip`, `Dialog`/`FormDialog`,
    `DialogsProvider`/`useDialogs` (awaitable confirm and prompt), `Toaster`/`toast`, `Card`,
    `Tag`, `Alert`, `EmptyState`, `Spinner`, `Skeleton`, `Progress`, `Separator`,
    `Code`/`CodeBlock`/`CopyButton`, `DescriptionList`, `Table`, `DataTable`, `RelativeTime`,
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
- `ssg-options.ts` – shared vite-react-ssg options (deferred script, critical CSS, workarounds)
- `lib/no-loader-data.ts` – import first in `main.tsx` (for sites without route loaders): stops
  clicks failing in tabs opened before a deploy
- `preview/` – the docs site (vite-react-ssg); not part of the library

Source only, no build step: the sites compile it. `package.json` lists what the library needs
as `peerDependencies`; in a site those imports resolve from the site's own `node_modules`.

## Consuming

```ts
// tailwind.config.ts
import preset from "./theme/tailwind.preset";
export default {
  presets: [preset],
  darkMode: ["class"],
  // theme/lib holds class strings the components share
  content: ["./src/**/*.{ts,tsx}", "./theme/components/**/*.tsx", "./theme/lib/**/*.ts"],
};
```

```css
/* src/index.css – must be the first line */
@import "../theme/styles/index.css";
```

```ts
// vite.config.ts
import { ssgOptions } from "./theme/ssg-options";
export default defineConfig({ resolve: { alias: { "@theme": path.resolve(__dirname, "./theme") } }, ssgOptions });
```

```jsonc
// tsconfig.app.json
"paths": { "@theme": ["./theme/index.ts"], "@theme/*": ["./theme/*"] },
"include": ["src", "theme"],
"exclude": ["theme/preview"]
```

### Tailwind v4, React 19, React Router 7+

The library supports both stacks (see `peerDependencies`). A site on the newer one:

```css
/* src/index.css */
@import "tailwindcss";
@import "../theme/styles/tailwind4.css";
@source "../theme/components";
@source "../theme/lib";
```

```ts
// vite.config.ts
resolve: {
  alias: {
    "@theme": path.resolve(import.meta.dirname, "theme"),
    // NavLink imports react-router-dom, which React Router 7+ folded into react-router
    "react-router-dom": "react-router",
  },
  // When theme/ has a node_modules of its own (from working on the theme), its imports
  // must still resolve to the site's copies: one React, one router.
  dedupe: ["react", "react-dom", "react-router", "lucide-react", "next-themes", "clsx", "tailwind-merge"],
},
```

```jsonc
// tsconfig.json: the same for the type checker
"paths": {
  "@theme": ["./theme/index.ts"],
  "@theme/*": ["./theme/*"],
  "react-router-dom": ["./node_modules/react-router"],
  "react": ["./node_modules/@types/react"],
  "react/*": ["./node_modules/@types/react/*"]
  // …and the other shared packages, as in `dedupe`
}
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

## Updating the sites

1. Commit and push here (or from inside `theme/` in a site).
2. In each site: `git submodule update --remote theme`, then commit the new pointer.

Fresh clones need `git clone --recurse-submodules` (or `git submodule update --init`).
