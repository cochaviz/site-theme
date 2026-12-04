import { Stat, StatGroup } from "@cochaviz/site-theme";

export default function Example() {
  return (
    <StatGroup className="grid-cols-3 sm:grid-cols-5">
      <Stat label="Total" value={1204} tone="primary" />
      <Stat label="Loaded" value={1093} tone="success" />
      <Stat label="Empty" value={111} />
      <Stat label="VGM" title="Verified gross mass" value={988} />
      <Stat label="DG" title="Dangerous goods" value={17} tone="destructive" />
    </StatGroup>
  );
}
