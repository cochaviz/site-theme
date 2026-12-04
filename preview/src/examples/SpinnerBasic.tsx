import { Spinner } from "@cochaviz/site-theme";

export default function Example() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <Spinner size="sm" />
      <Spinner />
      <Spinner size="lg" className="text-primary" />
      <Spinner label="Signing in" showLabel />
    </div>
  );
}
