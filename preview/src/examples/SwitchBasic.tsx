import { useState } from "react";
import { Label, Switch } from "@cochaviz/site-theme";

export default function Example() {
  const [enabled, setEnabled] = useState(true);
  return (
    <div className="flex items-center gap-3">
      <Switch id="account-enabled" checked={enabled} onCheckedChange={setEnabled} />
      <Label htmlFor="account-enabled">{enabled ? "Account enabled" : "Account disabled"}</Label>
    </div>
  );
}
