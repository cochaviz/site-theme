import { Progress } from "@cochaviz/site-theme";

export default function Example() {
  return (
    <div className="flex max-w-md flex-col gap-4">
      <Progress value={64} aria-label="Upload progress" />
      <Progress aria-label="Extracting the archive" />
    </div>
  );
}
