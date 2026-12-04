import { PageColumn, SectionHeading } from "@cochaviz/site-theme";

export default function Example() {
  return (
    <PageColumn>
      <section className="py-10">
        <SectionHeading>About</SectionHeading>
        <p className="text-muted-foreground leading-relaxed">
          Everything on a page goes in this one centred column. On mobile it gets side padding,
          and room at the top for the TopBar.
        </p>
      </section>
    </PageColumn>
  );
}
