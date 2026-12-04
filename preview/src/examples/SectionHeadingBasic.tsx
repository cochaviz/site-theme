import { SectionHeading } from "@cochaviz/site-theme";

export default function Example() {
  return (
    <section>
      <SectionHeading>Research</SectionHeading>
      <p className="text-muted-foreground mb-8">The section's content starts here.</p>
      <SectionHeading as="h3">Publications</SectionHeading>
      <p className="text-muted-foreground">A subsection: smaller, no rule.</p>
    </section>
  );
}
