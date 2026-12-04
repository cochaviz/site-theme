import { useState } from "react";
import { Pagination } from "@cochaviz/site-theme";

export default function Example() {
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(20);
  return (
    <Pagination
      page={page}
      onPageChange={setPage}
      total={312}
      pageSize={pageSize}
      pageSizes={[10, 20, 50, 100]}
      onPageSizeChange={(size) => {
        setPageSize(size);
        setPage(0);
      }}
      noun={["container", "containers"]}
    />
  );
}
