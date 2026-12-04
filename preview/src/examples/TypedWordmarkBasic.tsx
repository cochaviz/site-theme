import { AppBar, AppBarBrand, ThemeToggle, TypedWordmark } from "@cochaviz/site-theme";

export default function Example() {
  return (
    <AppBar
      brand={
        <AppBarBrand href="#">
          <TypedWordmark from="baplparse" to="BAPLIE parser" className="text-lg sm:text-2xl" />
        </AppBarBrand>
      }
      actions={<ThemeToggle />}
    />
  );
}
