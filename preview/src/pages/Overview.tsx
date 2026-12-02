import { Link } from "react-router-dom";
import { Head } from "vite-react-ssg";
import { AccentBlock, ButtonLink, SectionHeading, TypedTitle } from "@theme";
import { groups, pages } from "@preview/docs/registry";
import { CodeBlock } from "@preview/components/CodeBlock";

const C = ({ children }: { children: string }) => <code className="font-mono text-[0.9em] text-foreground">{children}</code>;

const steps: { title: string; text: React.ReactNode; code: string }[] = [
  {
    title: "Add the submodule",
    text: "Each site mounts this repo at ./theme.",
    code: "git submodule add https://github.com/cochaviz/site-theme.git theme",
  },
  {
    title: "Tailwind",
    text: <>The preset brings the fonts, colour map, radius and animations. Scan the theme's components too.</>,
    code: `// tailwind.config.ts
import preset from "./theme/tailwind.preset";

export default {
  presets: [preset],
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}", "./theme/components/**/*.tsx"],
};`,
  },
  {
    title: "Styles",
    text: <>Fonts, design tokens, base styles and the shared CSS classes. Must come first.</>,
    code: `/* src/index.css */
@import "../theme/styles/index.css";

@tailwind base;
@tailwind components;
@tailwind utilities;`,
  },
  {
    title: "Vite",
    text: (
      <>
        <C>ssgOptions</C>: deferred script, inlined critical CSS (keeping the <C>.dark</C> rules),
        metric-matched fallback fonts from the first paint, and a fix for <C>$</C> sequences in
        prerendered HTML.
      </>
    ),
    code: `// vite.config.ts
import { ssgOptions } from "./theme/ssg-options";

export default defineConfig({
  resolve: { alias: { "@theme": path.resolve(__dirname, "./theme") } },
  ssgOptions,
});`,
  },
  {
    title: "TypeScript",
    text: <>The same alias, in <C>tsconfig.app.json</C>.</>,
    code: `"paths": {
  "@theme": ["./theme/index.ts"],
  "@theme/*": ["./theme/*"]
},
"include": ["src", "theme"],
"exclude": ["theme/preview"]`,
  },
  {
    title: "Entry point",
    text: (
      <>
        <C>no-loader-data</C> goes first, for sites without route loaders: it stops clicks failing
        in tabs opened before a deploy (vite-react-ssg would fetch a loader-data file that the
        deploy renamed).
      </>
    ),
    code: `// src/main.tsx
import "@theme/lib/no-loader-data";
import { ViteReactSSG } from "vite-react-ssg";`,
  },
];

export function Overview() {
  return (
    <>
      <Head>
        <title>site-theme</title>
      </Head>

      <section className="pb-6">
        <TypedTitle from="site-theme" to={"Consistency\nis key"} size="compact" />
        <p className="text-lg text-foreground mb-4">
          The components, design tokens and build setup shared by{" "}
          <a className="text-primary hover:underline" href="https://cochaviz.com">cochaviz.com</a>,{" "}
          <a className="text-primary hover:underline" href="https://cantpwn.com">cantpwn.com</a> and{" "}
          <a className="text-primary hover:underline" href="https://cochaviz.com/security-conferences">security-conferences</a>.
        </p>
        <p className="text-muted-foreground leading-relaxed mb-6">
          Static React sites (vite-react-ssg and Tailwind), so everything here is plain source:
          there is no build step, and imports like <C>react</C> resolve from the site that uses it.
          Every page of this preview renders the library from source.
        </p>
        <div className="flex flex-wrap gap-2">
          <ButtonLink href="https://github.com/cochaviz/site-theme" external>
            github.com/cochaviz/site-theme
          </ButtonLink>
          <Link to="/foundations" className="btn-outline-primary">
            foundations
          </Link>
        </div>
      </section>

      <section className="py-10">
        <SectionHeading>Components</SectionHeading>
        <CodeBlock code={'import { TopBar, ThemeToggle } from "@theme";'} className="mb-8" />
        {groups.map((group) => (
          <div key={group} className="mb-8">
            <SectionHeading as="h3" className="mb-4">{group}</SectionHeading>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
              {pages
                .filter((p) => p.group === group)
                .map((p) => (
                  <AccentBlock key={p.slug}>
                    <Link to={`/components/${p.slug}`} className="group block">
                      <span className="block font-mono font-medium text-foreground group-hover:text-primary transition-colors">
                        {p.name}
                      </span>
                      <span className="block mt-1 text-sm text-muted-foreground">{p.summary}</span>
                    </Link>
                  </AccentBlock>
                ))}
            </div>
          </div>
        ))}
      </section>

      <section className="py-10">
        <SectionHeading>Setup</SectionHeading>
        <ol className="space-y-10">
          {steps.map((step, i) => (
            <li key={step.title}>
              <SectionHeading as="h3" className="mb-1">
                {i + 1}. {step.title}
              </SectionHeading>
              <p className="text-sm text-muted-foreground leading-relaxed mb-3">{step.text}</p>
              <CodeBlock code={step.code} />
            </li>
          ))}
        </ol>
      </section>

      <section className="py-10">
        <SectionHeading>Updating</SectionHeading>
        <ol className="list-decimal pl-5 space-y-2 text-muted-foreground leading-relaxed marker:font-mono marker:text-primary">
          <li>
            Edit the theme (here, or under <C>theme/</C> in a site), check it with{" "}
            <C>npm run dev</C> / <C>npm run build</C> in this repo, then commit and push.
          </li>
          <li>
            In each site: <C>git submodule update --remote theme</C> and commit the new pointer.
          </li>
        </ol>
      </section>
    </>
  );
}
