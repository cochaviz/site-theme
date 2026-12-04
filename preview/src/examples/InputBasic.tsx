import { Input, Textarea } from "@cochaviz/site-theme";

export default function Example() {
  return (
    <div className="flex max-w-sm flex-col gap-3">
      <Input aria-label="Search" placeholder="Hash, domain, IP or URL" />
      <Input aria-label="Disabled" placeholder="Disabled" disabled />
      <Textarea aria-label="Notes" placeholder="Notes" rows={3} />
    </div>
  );
}
