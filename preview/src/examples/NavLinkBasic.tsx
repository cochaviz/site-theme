import { NavLink } from "@cochaviz/site-theme";

export default function Example() {
  return (
    <nav className="flex gap-5">
      <NavLink to="/components/nav-link" className="nav-link" activeClassName="text-primary">
        this page
      </NavLink>
      <NavLink to="/foundations" className="nav-link" activeClassName="text-primary">
        foundations
      </NavLink>
    </nav>
  );
}
