import { Link } from "react-router-dom";
import { AppBar, AppBarBrand, AppBarLink, appBarLinkClassName, ThemeToggle } from "@cochaviz/site-theme";

export default function Example() {
  return (
    <AppBar
      brand={
        <AppBarBrand asChild>
          <Link to="/">malxiv</Link>
        </AppBarBrand>
      }
      actions={<ThemeToggle />}
    >
      <AppBarLink href="#" active>
        Search
      </AppBarLink>
      <AppBarLink href="#">Upload</AppBarLink>
      <button type="button" className={appBarLinkClassName()}>
        Admin
      </button>
    </AppBar>
  );
}
