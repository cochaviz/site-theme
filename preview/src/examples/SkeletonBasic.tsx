import { Skeleton } from "@cochaviz/site-theme";

// The region that is loading says so with aria-busy; the bars are hidden from screen readers
export default function Example() {
  return (
    <div role="status" aria-busy="true" className="flex max-w-md flex-col gap-3">
      <span className="sr-only">Loading</span>
      <Skeleton className="h-7 w-48" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-3/4" />
    </div>
  );
}
