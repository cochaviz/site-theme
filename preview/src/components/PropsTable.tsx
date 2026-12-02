import type { PropDoc } from "@preview/docs/types";

const thClass = "py-2 pr-4 text-left font-semibold";

export function PropsTable({ props }: { props: PropDoc[] }) {
  return (
    <div className="overflow-x-auto mb-10">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr>
            <th className={thClass}>Prop</th>
            <th className={thClass}>Type</th>
            <th className={thClass}>Default</th>
            <th className={thClass}>Description</th>
          </tr>
        </thead>
        <tbody>
          {props.map((p) => (
            <tr key={p.name} className="border-t border-dashed border-[hsl(var(--section-line))] align-top">
              <td className="py-3 pr-4 font-mono text-primary whitespace-nowrap">{p.name}</td>
              <td className="py-3 pr-4 font-mono text-xs text-foreground">{p.type}</td>
              <td className="py-3 pr-4 font-mono text-xs text-muted-foreground whitespace-nowrap">{p.default ?? "–"}</td>
              <td className="py-3 text-muted-foreground">{p.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
