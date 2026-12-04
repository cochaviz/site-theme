import { DataTable, EmptyState, RelativeTime, Tag, type DataTableColumn } from "@cochaviz/site-theme";

interface Sample {
  sha256: string;
  name: string;
  size: number;
  seen: number;
  verdict: "malicious" | "suspicious" | "clean";
}

const day = 86_400_000;
const rows: Sample[] = Array.from({ length: 32 }, (_, i) => ({
  sha256: (i * 2654435761).toString(16).padStart(8, "0").repeat(8),
  name: ["invoice.exe", "setup.msi", "update.dll", "report.docm"][i % 4]!,
  size: ((i * 7919) % 900) * 1024 + 2048,
  seen: Date.now() - ((i * 37) % 40) * day,
  verdict: (["malicious", "suspicious", "clean"] as const)[i % 3]!,
}));

const columns: DataTableColumn<Sample>[] = [
  { id: "sha256", header: "SHA-256", cell: (s) => `${s.sha256.slice(0, 16)}…`, data: true },
  { id: "name", header: "Name", accessor: (s) => s.name },
  { id: "size", header: "Size", accessor: (s) => s.size, cell: (s) => `${Math.round(s.size / 1024)} KB`, numeric: true },
  { id: "seen", header: "Seen", accessor: (s) => s.seen, cell: (s) => <RelativeTime value={s.seen} />, descFirst: true },
  {
    id: "verdict",
    header: "Verdict",
    description: "The highest verdict any enricher gave",
    accessor: (s) => s.verdict,
    cell: (s) => (
      <Tag tone={s.verdict === "malicious" ? "destructive" : s.verdict === "suspicious" ? "warning" : "neutral"}>{s.verdict}</Tag>
    ),
  },
];

export default function Example() {
  return (
    <DataTable
      columns={columns}
      rows={rows}
      rowKey={(s) => s.sha256}
      defaultSort={{ id: "seen", desc: true }}
      pageSize={8}
      noun={["sample", "samples"]}
      empty={<EmptyState size="sm" title="No samples" />}
    />
  );
}
