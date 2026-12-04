import { Head } from "vite-react-ssg";
import { SectionHeading } from "@cochaviz/site-theme";

const thClass = "py-2 pr-4 text-left font-semibold";
import tokensCss from "@cochaviz/site-theme/styles/tokens.css?raw";
import componentsCss from "@cochaviz/site-theme/styles/components.css?raw";

// ── Colours: read from tokens.css, so this table can't drift from it ──────────────────
function readTokens(block: string) {
  return new Map([...block.matchAll(/--([\w-]+):\s*([^;]+);/g)].map(([, name, value]) => [name, value.trim()]));
}
const darkStart = tokensCss.indexOf(".dark");
const light = readTokens(tokensCss.slice(0, darkStart));
const dark = readTokens(tokensCss.slice(darkStart));
const colours = [...light.keys()].filter((name) => light.get(name)!.includes("%"));

function Swatch({ value }: { value?: string }) {
  if (!value) return <span className="text-muted-foreground">–</span>;
  return (
    <span className="inline-flex items-center gap-2">
      <span className="h-5 w-8 shrink-0 border border-border" style={{ background: `hsl(${value})` }} />
      <span className="font-mono text-xs text-muted-foreground whitespace-nowrap">{value}</span>
    </span>
  );
}

// ── CSS classes: every class in components.css needs a demo here ─────────────────────
const classDemos: Record<string, { note: string; demo: React.ReactNode }> = {
  "section-heading": { note: "Opens a section (SectionHeading).", demo: <h2 className="section-heading !mb-0">Research</h2> },
  "btn-outline-primary": { note: "Call to action (ButtonLink).", demo: <a href="#" className="btn-outline-primary">cantpwn.com</a> },
  "link-accent": { note: "Primary link with a darker hover.", demo: <a href="#" className="link-accent underline underline-offset-2">a link</a> },
  "nav-link": { note: "Mono navigation item, in sentence case.", demo: <a href="#" className="nav-link">Calendar</a> },
  "section-divider": { note: "Label followed by a dashed rule.", demo: <div className="section-divider">2026</div> },
  "blog-title": { note: "Post title in a list.", demo: <a href="#" className="blog-title">Reflections of a Tired Researcher</a> },
  "blog-meta": { note: "Line of post metadata…", demo: <p className="blog-meta"><span className="blog-meta-date">2026-11-30</span> - 2 min read</p> },
  "blog-meta-date": { note: "…and its date.", demo: <span className="blog-meta-date">2026-11-30</span> },
  "blog-excerpt": { note: "Post excerpt.", demo: <p className="blog-excerpt">What happens when a vulnerability goes viral overnight.</p> },
  "text-balance": { note: "Balanced line lengths for headings.", demo: <p className="text-balance max-w-xs">A heading that wraps onto two balanced lines</p> },
};
const classes = [...new Set([...componentsCss.matchAll(/^\s*\.([\w-]+)\s*\{/gm)].map(([, name]) => name))];
const undocumented = classes.filter((c) => !classDemos[c]);
if (undocumented.length) throw new Error(`Foundations: no demo for .${undocumented.join(", .")}`);

const typeScale = [
  { label: "Hero (TypedTitle)", className: "text-5xl md:text-7xl font-bold tracking-tight", text: "Ello!" },
  { label: "Post title", className: "text-2xl md:text-3xl font-bold tracking-tight", text: "The craziest week" },
  { label: "Lead", className: "text-lg text-foreground", text: "PhD candidate and security researcher." },
  { label: "Body", className: "text-base text-muted-foreground leading-relaxed", text: "I love learning and developing tools." },
  { label: "Small", className: "text-sm text-muted-foreground", text: "Some Journal, 2025" },
  { label: "Mono", className: "font-mono text-xs text-muted-foreground", text: "github · linkedin · orcid" },
];

export function Foundations() {
  return (
    <>
      <Head>
        <title>Foundations · site-theme</title>
      </Head>

      <h1 className="font-mono text-3xl md:text-4xl font-medium text-foreground mb-4">Foundations</h1>
      <p className="text-lg text-foreground mb-12">
        The design tokens, type and CSS classes everything else is built from, in{" "}
        <code className="font-mono text-[0.9em]">styles/</code> and the Tailwind preset.
      </p>

      <section className="mb-14">
        <SectionHeading>Colour</SectionHeading>
        <p className="text-muted-foreground leading-relaxed mb-6">
          HSL components in CSS variables (<code className="font-mono text-[0.9em]">styles/tokens.css</code>), used as{" "}
          <code className="font-mono text-[0.9em]">bg-primary</code>, <code className="font-mono text-[0.9em]">text-muted-foreground</code>,
          … or <code className="font-mono text-[0.9em]">hsl(var(--code-bg))</code>. One purple accent on near-neutral
          violet greys; text colours meet WCAG AA on the backgrounds.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr>
                <th className={thClass}>Token</th>
                <th className={thClass}>Light</th>
                <th className={thClass}>Dark</th>
              </tr>
            </thead>
            <tbody>
              {colours.map((name) => (
                <tr key={name} className="border-t border-dashed border-[hsl(var(--section-line))]">
                  <td className="py-2 pr-4 font-mono text-primary whitespace-nowrap">--{name}</td>
                  <td className="py-2 pr-4"><Swatch value={light.get(name)} /></td>
                  <td className="py-2"><Swatch value={dark.get(name)} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mb-14">
        <SectionHeading>Type</SectionHeading>
        <p className="text-muted-foreground leading-relaxed mb-6">
          Lato for text and IBM Plex Mono for labels, code and handles, both self-hosted, with
          metric-matched fallbacks so nothing shifts when they load. Corners are square
          (<code className="font-mono text-[0.9em]">--radius: 0</code>).
        </p>
        <div className="grid sm:grid-cols-2 gap-4 mb-10">
          <div className="border border-border p-5">
            <p className="text-4xl text-foreground mb-2">Aa</p>
            <p className="font-semibold text-foreground">Lato</p>
            <p className="text-sm text-muted-foreground">400, 700, <em>italics</em> · <code className="font-mono">font-sans</code></p>
          </div>
          <div className="border border-border p-5">
            <p className="font-mono text-4xl text-foreground mb-2">Aa</p>
            <p className="font-mono font-medium text-foreground">IBM Plex Mono</p>
            <p className="text-sm text-muted-foreground">400, 500, 700, <em>italic</em> · <code className="font-mono">font-mono</code></p>
          </div>
        </div>
        <dl className="space-y-6">
          {typeScale.map((t) => (
            <div key={t.label}>
              <dt className="font-mono text-xs text-muted-foreground mb-1">
                {t.label} · <span className="text-primary/80">{t.className}</span>
              </dt>
              <dd className={t.className}>{t.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mb-14">
        <SectionHeading>CSS classes</SectionHeading>
        <p className="text-muted-foreground leading-relaxed mb-6">
          Shared component classes from <code className="font-mono text-[0.9em]">styles/components.css</code>, for
          markup that doesn't need a component.
        </p>
        <div className="divide-y divide-dashed divide-[hsl(var(--section-line))]">
          {classes.map((c) => (
            <div key={c} className="py-5 grid sm:grid-cols-[14rem_1fr] gap-3 items-center">
              <div>
                <code className="font-mono text-sm text-primary">.{c}</code>
                <p className="text-xs text-muted-foreground mt-1">{classDemos[c].note}</p>
              </div>
              <div>{classDemos[c].demo}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
