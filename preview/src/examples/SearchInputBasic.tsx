import { useState } from "react";
import { SearchInput } from "@cochaviz/site-theme";

export default function Example() {
  const [query, setQuery] = useState("");
  return (
    <div className="flex max-w-md flex-col gap-3">
      <SearchInput value={query} onValueChange={setQuery} placeholder="search containers, ports…" aria-label="Search containers" />
      <SearchInput size="sm" value="MSCU" onValueChange={() => {}} busy aria-label="Search, busy" />
    </div>
  );
}
