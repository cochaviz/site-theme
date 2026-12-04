import { useState } from "react";
import { Checkbox, CheckboxField, Label } from "@cochaviz/site-theme";

export default function Example() {
  const [scan, setScan] = useState(true);
  return (
    <div className="flex flex-col gap-4">
      <CheckboxField
        label="Scan archives after upload"
        hint="Extracts zip and 7z files and scans their contents"
        checked={scan}
        onCheckedChange={setScan}
      />
      <div className="flex items-center gap-2">
        <Checkbox id="standalone" defaultChecked />
        <Label htmlFor="standalone">A Checkbox with its own Label</Label>
      </div>
    </div>
  );
}
