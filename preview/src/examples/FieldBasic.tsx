import { useState } from "react";
import { Field, Input } from "@cochaviz/site-theme";

export default function Example() {
  const [name, setName] = useState("");
  return (
    <div className="flex max-w-sm flex-col gap-5">
      <Field label="Key name" hint="Shown in the list of keys, to tell them apart">
        <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="ci-runner" />
      </Field>
      <Field label="Source" optional error={name === "x" ? "Use at least two characters" : undefined}>
        <Input placeholder="Where the samples come from" />
      </Field>
    </div>
  );
}
