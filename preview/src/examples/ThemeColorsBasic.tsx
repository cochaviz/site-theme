import { CHART_COLOR_COUNT, chartColor, themeColor, useThemeChange } from "@cochaviz/site-theme";

// Token colours for a canvas chart; re-read when the theme switches
export default function Example() {
  const theme = useThemeChange();
  const colours = Array.from({ length: CHART_COLOR_COUNT }, (_, i) => chartColor(i));
  return (
    <div className="flex flex-col gap-3 font-mono text-xs">
      <p>
        theme: <span className="text-primary">{theme}</span> · primary: {themeColor("primary")}
      </p>
      <div className="flex gap-1" key={theme}>
        {colours.map((c, i) => (
          <span key={i} title={c} className="h-6 w-6 border border-border" style={{ background: c }} />
        ))}
      </div>
    </div>
  );
}
