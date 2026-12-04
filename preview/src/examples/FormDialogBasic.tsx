import { useState } from "react";
import { Button, Field, FormDialog, Input } from "@cochaviz/site-theme";

export default function Example() {
  const [name, setName] = useState("");
  const [groups, setGroups] = useState<string[]>([]);
  return (
    <div className="flex flex-col gap-3">
      <FormDialog
        trigger={<Button variant="primary">New group</Button>}
        title="New group"
        description="Members see each other's group-visible samples."
        submitLabel="Create group"
        onSubmit={async () => {
          await new Promise((r) => setTimeout(r, 600));
          if (groups.includes(name)) throw new Error(`There is already a group called ${name}`);
          setGroups([...groups, name]);
          setName("");
        }}
      >
        <Field label="Name">
          <Input required value={name} onChange={(e) => setName(e.target.value)} />
        </Field>
      </FormDialog>
      <p className="font-mono text-xs text-muted-foreground">groups: {groups.join(", ") || "none"}</p>
    </div>
  );
}
