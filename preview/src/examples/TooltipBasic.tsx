import { Button, Tooltip } from "@cochaviz/site-theme";
import { Info } from "lucide-react";

export default function Example() {
  return (
    <div className="flex items-center gap-4">
      <Tooltip content="Runs every enricher again">
        <Button>Re-enrich</Button>
      </Tooltip>
      <Tooltip content="Seen by at least one source as malicious" side="bottom">
        <button type="button" aria-label="About verdicts" className="text-muted-foreground hover:text-foreground">
          <Info className="h-4 w-4" aria-hidden />
        </button>
      </Tooltip>
    </div>
  );
}
