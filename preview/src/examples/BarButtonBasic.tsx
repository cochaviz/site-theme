import { BarButton } from "@cochaviz/site-theme";

export default function Example() {
  return (
    <div className="flex items-center gap-2">
      <BarButton onClick={() => window.print()}>print</BarButton>
      <BarButton href="/rss.xml" aria-label="RSS feed">
        rss
      </BarButton>
      <BarButton href="/post.pdf" download aria-label="Download as PDF">
        pdf
      </BarButton>
      <BarButton href="#" className="w-auto">
        longer label
      </BarButton>
    </div>
  );
}
