import { useState } from "react";
import { Button, DialogsProvider, useDialogs } from "@cochaviz/site-theme";

function Actions() {
  const { confirm, prompt } = useDialogs();
  const [log, setLog] = useState("");
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button
        variant="destructive-outline"
        onClick={async () => {
          const ok = await confirm({
            title: "Revoke ci-runner?",
            description: "Scripts that use this key stop working.",
            action: "Revoke key",
          });
          setLog(ok ? "revoked" : "kept");
        }}
      >
        Revoke
      </Button>
      <Button
        onClick={async () => {
          const name = await prompt({ title: "Rename key", label: "Name", value: "ci-runner" });
          setLog(name ? `renamed to ${name}` : "cancelled");
        }}
      >
        Rename
      </Button>
      <span className="font-mono text-xs text-muted-foreground">{log}</span>
    </div>
  );
}

// The provider goes once near the root of the app; it's here so the demo stands alone
export default function Example() {
  return (
    <DialogsProvider>
      <Actions />
    </DialogsProvider>
  );
}
