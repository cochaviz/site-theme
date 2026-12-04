import { Link } from "react-router-dom";
import { Button, PageHeader, RelativeTime, Tag } from "@cochaviz/site-theme";

export default function Example() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Groups" description="Who can see which group-visible samples." actions={<Button variant="primary">New group</Button>} />
      <PageHeader
        back={{ href: "/", label: "Search results" }}
        renderBackLink={({ href, className, children }) => (
          <Link to={href} className={className}>
            {children}
          </Link>
        )}
        title="evil.example.com"
        meta={
          <>
            <Tag tone="outline">Domain</Tag>
            <span>
              First seen <RelativeTime value={Date.now() - 5 * 86_400_000} />
            </span>
          </>
        }
      />
      <PageHeader level="section" title="Relations" />
    </div>
  );
}
