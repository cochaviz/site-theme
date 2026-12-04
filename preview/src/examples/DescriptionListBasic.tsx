import { DescriptionList, RelativeTime } from "@cochaviz/site-theme";

const items = [
  { term: "SHA-256", details: "275a021bbfb6489e54d471899f7db9d1663fc695ec2fe2a2c4538aabf651fd0f", data: true },
  { term: "File type", details: "PE32 executable (GUI) Intel 80386" },
  { term: "First seen", details: <RelativeTime value={Date.now() - 3 * 86_400_000} /> },
  { term: "Size", details: "68 KB" },
];

export default function Example() {
  return (
    <div className="flex flex-col gap-8">
      <DescriptionList items={items} />
      <DescriptionList items={items.slice(1)} layout="stacked" columns={3} size="sm" />
    </div>
  );
}
