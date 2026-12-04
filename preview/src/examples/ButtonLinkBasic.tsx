import { ButtonLink } from "@cochaviz/site-theme";

export default function Example() {
  return (
    <div className="flex flex-wrap gap-2">
      <ButtonLink href="https://cantpwn.com" external>
        cantpwn.com
      </ButtonLink>
      <ButtonLink href="/calendar.ics" download>
        download .ics
      </ButtonLink>
    </div>
  );
}
