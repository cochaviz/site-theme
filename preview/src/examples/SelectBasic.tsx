import { useState } from "react";
import { Field, Select } from "@cochaviz/site-theme";

type Visibility = "public" | "group" | "private";

export default function Example() {
  const [visibility, setVisibility] = useState<Visibility>("public");
  const [group, setGroup] = useState<number | null>(null);
  return (
    <div className="flex max-w-sm flex-col gap-5">
      <Field label="Visibility">
        <Select<Visibility>
          value={visibility}
          onChange={setVisibility}
          options={[
            { value: "public", label: "Everyone" },
            { value: "group", label: "A group" },
            { value: "private", label: "Only me" },
          ]}
        />
      </Field>
      <Field label="Group">
        {(control) => (
          <Select<number | null>
            {...control}
            value={group}
            onChange={setGroup}
            placeholder="Choose a group"
            groups={[
              { options: [{ value: null, label: "No group" }] },
              { label: "Your groups", options: [{ value: 1, label: "analysts" }, { value: 2, label: "red team" }] },
            ]}
          />
        )}
      </Field>
    </div>
  );
}
