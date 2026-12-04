import { Link } from "react-router-dom";
import { Button } from "@cochaviz/site-theme";

// A router link (or any element) with the button's look; `href` renders a plain <a>
export default function Example() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button asChild variant="primary">
        <Link to="/">Overview</Link>
      </Button>
      <Button href="/site-theme.zip" download>
        Download
      </Button>
    </div>
  );
}
