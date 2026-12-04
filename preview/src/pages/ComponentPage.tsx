import { Link } from "react-router-dom";
import { Head } from "vite-react-ssg";
import { pages } from "@preview/docs/registry";
import type { PageDoc } from "@preview/docs/types";
import { CodeBlock } from "@preview/components/CodeBlock";
import { Demo } from "@preview/components/Demo";
import { PropsTable } from "@preview/components/PropsTable";
import { SectionHeading } from "@cochaviz/site-theme";

export function ComponentPage({ page }: { page: PageDoc }) {
  const i = pages.indexOf(page);
  const prev = pages[i - 1];
  const next = pages[i + 1];

  return (
    <article>
      <Head>
        <title>{`${page.name} · site-theme`}</title>
        <meta name="description" content={page.summary} />
      </Head>

      <h1 className="font-mono text-3xl md:text-4xl font-medium text-foreground mb-4">{page.name}</h1>
      <p className="text-lg text-foreground mb-6">{page.summary}</p>
      <CodeBlock code={`import { ${page.imports.join(", ")} } from "@cochaviz/site-theme";`} className="mb-8" />
      {page.details && (
        <div className="text-muted-foreground leading-relaxed space-y-4 mb-12">{page.details}</div>
      )}

      <SectionHeading id="examples">{page.examples.length > 1 ? "Examples" : "Example"}</SectionHeading>
      {page.examples.map((example) => (
        <Demo key={example.file} example={example} />
      ))}

      {page.props && (
        <>
          <SectionHeading id="props" className="mt-14">Props</SectionHeading>
          <PropsTable props={page.props} />
        </>
      )}
      {page.extraProps?.map(({ title, props }) => (
        <div key={title}>
          <SectionHeading as="h3" className="mt-10 font-mono">{title}</SectionHeading>
          <PropsTable props={props} />
        </div>
      ))}

      <nav className="mt-16 pt-6 border-t border-dashed border-[hsl(var(--section-line))] flex justify-between gap-4 font-mono text-sm">
        {prev ? (
          <Link to={`/components/${prev.slug}`} className="link-accent">
            ← {prev.name}
          </Link>
        ) : (
          <Link to="/foundations" className="link-accent">
            ← Foundations
          </Link>
        )}
        {next && (
          <Link to={`/components/${next.slug}`} className="link-accent text-right">
            {next.name} →
          </Link>
        )}
      </nav>
    </article>
  );
}
