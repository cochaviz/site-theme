import { Button, EmptyState } from "@cochaviz/site-theme";
import { SearchX } from "lucide-react";

export default function Example() {
  return (
    <div className="flex flex-col gap-6">
      <EmptyState icon={<SearchX aria-hidden />} title="Nothing matches" action={<Button>Clear filters</Button>}>
        Try fewer filters, or a shorter value.
      </EmptyState>
      <EmptyState size="sm" title="No API keys" />
    </div>
  );
}
