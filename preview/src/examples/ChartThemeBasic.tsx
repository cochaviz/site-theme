import { mixColors, themeColor, useChartTheme, withAlpha } from "@cochaviz/site-theme";

// The ECharts theme object, and colours derived from the tokens
export default function Example() {
  // In an app: useEffect(() => { const c = echarts.init(el, theme); … return () => c.dispose() }, [theme])
  const theme = useChartTheme();
  const primary = themeColor("primary");
  const card = themeColor("card");
  const swatches = [
    ["primary", primary],
    ["withAlpha(primary, 0.4)", withAlpha(primary, 0.4)],
    ["mixColors(primary, card, 0.2)", mixColors(primary, card, 0.2)],
  ];
  return (
    <div className="flex flex-col gap-3 font-mono text-xs">
      <div className="flex flex-wrap gap-4">
        {swatches.map(([name, colour]) => (
          <span key={name} className="flex items-center gap-2">
            <span className="h-5 w-5 border border-border" style={{ background: colour }} />
            {name}
          </span>
        ))}
      </div>
      <pre className="overflow-x-auto text-muted-foreground">
        {JSON.stringify(theme, null, 2).slice(0, 400)}…
      </pre>
    </div>
  );
}
