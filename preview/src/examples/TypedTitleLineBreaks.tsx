import { TypedTitle } from "@cochaviz/site-theme";

// "\n" forces a line break; size="compact" keeps the long words on screen on phones
export default function Example() {
  return (
    <TypedTitle
      from={"security-\nconferences"}
      to={"Meet the Security\nCommunity!"}
      size="compact"
    />
  );
}
