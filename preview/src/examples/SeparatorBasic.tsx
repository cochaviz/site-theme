import { Button, Separator } from "@cochaviz/site-theme";

export default function Example() {
  return (
    <div className="flex max-w-md flex-col gap-4 text-sm">
      <p>Above</p>
      <Separator />
      <p>Between</p>
      <Separator dashed />
      <div className="flex h-7 items-center gap-2">
        <Button size="sm" variant="ghost">Fit</Button>
        <Separator orientation="vertical" />
        <Button size="sm" variant="ghost">Expand all</Button>
      </div>
    </div>
  );
}
