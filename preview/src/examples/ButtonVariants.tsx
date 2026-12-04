import { Button } from "@cochaviz/site-theme";
import { Download, Trash2 } from "lucide-react";

export default function Example() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button variant="primary">Upload samples</Button>
      <Button>Export</Button>
      <Button variant="ghost">Clear filters</Button>
      <Button variant="destructive-outline">
        <Trash2 aria-hidden />
        Revoke
      </Button>
      <Button variant="destructive">Delete group</Button>
      <Button variant="link">All results</Button>
    </div>
  );
}
