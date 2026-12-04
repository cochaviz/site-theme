import { GitFork, Star } from "lucide-react";
import { LinkCard } from "@cochaviz/site-theme";

export default function Example() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <LinkCard
        href="https://github.com/cochaviz/site-theme"
        title="site-theme"
        description="Shared components, design tokens and build config for three static React sites."
        meta={
          <>
            <LinkCard.Meta>TypeScript</LinkCard.Meta>
            <LinkCard.Meta>
              <Star className="h-3 w-3" /> 3
            </LinkCard.Meta>
            <LinkCard.Meta>
              <GitFork className="h-3 w-3" /> 1
            </LinkCard.Meta>
          </>
        }
      />
      <LinkCard href="https://cantpwn.com" title="cantpwn" description="A blog." />
    </div>
  );
}
