import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@cochaviz/site-theme";

const groups = [
  { name: "analysts", members: 12 },
  { name: "red team", members: 4 },
];

export default function Example() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Group</TableHead>
          <TableHead className="text-right">Members</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {groups.map((g) => (
          <TableRow key={g.name}>
            <TableCell>{g.name}</TableCell>
            <TableCell className="text-right tabular-nums">{g.members}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
