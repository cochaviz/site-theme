import { useState } from "react";
import { ToggleGroup, ToggleGroupItem } from "@cochaviz/site-theme";

export default function Example() {
  const [view, setView] = useState("table");
  return (
    <ToggleGroup aria-label="View" value={view} onValueChange={setView}>
      <ToggleGroupItem value="table">Table</ToggleGroupItem>
      <ToggleGroupItem value="graph">Graph</ToggleGroupItem>
      <ToggleGroupItem value="json">JSON</ToggleGroupItem>
    </ToggleGroup>
  );
}
