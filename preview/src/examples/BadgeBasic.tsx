import { Badge } from "@cochaviz/site-theme";

export default function Example() {
  return (
    <div className="blog-meta">
      <span className="blog-meta-date">2026-11-30</span>
      <span className="mx-2">-</span>
      <span>2 min read</span>
      <Badge className="ml-3">hidden</Badge>
    </div>
  );
}
