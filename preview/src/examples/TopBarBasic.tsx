import { BarButton, ThemeToggle, TopBar } from "@theme";

export default function Example() {
  return (
    <TopBar>
      <BarButton href="/rss.xml" aria-label="RSS feed">
        rss
      </BarButton>
      <ThemeToggle />
    </TopBar>
  );
}
