import { AccentBlock } from "@cochaviz/site-theme";

const areas = [
  { title: "Threat Intelligence", desc: "C2 infrastructure in large-scale cyber crime" },
  { title: "Engagement Tooling", desc: "Automating red-team engagements" },
];

export default function Example() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
      {areas.map((a) => (
        <AccentBlock key={a.title}>
          <span className="block text-base font-semibold text-foreground">{a.title}</span>
          <span className="block mt-1.5 text-sm text-muted-foreground">{a.desc}</span>
        </AccentBlock>
      ))}
    </div>
  );
}
