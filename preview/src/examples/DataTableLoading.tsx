import { DataTable } from "@cochaviz/site-theme";

// Placeholder rows under the real header while the data loads
export default function Example() {
  return (
    <DataTable
      loading
      size="sm"
      rows={[] as { id: string }[]}
      rowKey={(r) => r.id}
      columns={[
        { id: "name", header: "Name" },
        { id: "created", header: "Created" },
        { id: "used", header: "Last used" },
      ]}
    />
  );
}
