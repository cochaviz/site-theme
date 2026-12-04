import { ExternalLink } from "@cochaviz/site-theme";

// variant="muted" (the default): a row of profile links
export default function Example() {
  return (
    <div className="flex items-center gap-4">
      <ExternalLink href="https://github.com/cochaviz">github</ExternalLink>
      <ExternalLink href="https://orcid.org/0009-0005-6736-8584">orcid</ExternalLink>
    </div>
  );
}
