import { Button } from "@cochaviz/site-theme";
import { RefreshCw } from "lucide-react";

export default function Example() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button size="sm">Small</Button>
      <Button>Medium</Button>
      <Button size="lg">Large</Button>
      <Button size="icon" aria-label="Refresh">
        <RefreshCw aria-hidden />
      </Button>
      <Button size="icon-sm" variant="ghost" aria-label="Refresh">
        <RefreshCw aria-hidden />
      </Button>
      <Button loading>Saving</Button>
    </div>
  );
}
