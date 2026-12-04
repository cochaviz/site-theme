import { Link } from "react-router-dom";
import { TopBar, barButtonClassName, cn } from "@cochaviz/site-theme";

// A second bar in the other corner, as on a blog post
export default function Example() {
  return (
    <TopBar side="left">
      <Link to="/" className={cn(barButtonClassName, "w-auto")}>
        back to home
      </Link>
    </TopBar>
  );
}
