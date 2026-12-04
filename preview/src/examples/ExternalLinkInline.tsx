import { ExternalLink } from "@cochaviz/site-theme";

// variant="inline": a link inside running text
export default function Example() {
  return (
    <p className="text-lg text-foreground">
      PhD candidate at{" "}
      <ExternalLink variant="inline" href="https://www.tudelft.nl">
        TU Delft
      </ExternalLink>
      , writing at{" "}
      <ExternalLink variant="inline" href="https://cantpwn.com">
        cantpwn.com
      </ExternalLink>
      .
    </p>
  );
}
