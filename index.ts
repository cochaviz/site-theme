// The component library: `import { TopBar, ThemeToggle } from "@cochaviz/site-theme"`.
// Not exported here: styles/index.css, tailwind.preset.ts and ssg-options.js (build
// config), and lib/no-loader-data.ts (a side-effect import for main.tsx).

// Layout
export { ThemeProvider } from "./components/ThemeProvider";
export { PageColumn } from "./components/PageColumn";
export { TopBar, type TopBarProps } from "./components/TopBar";
export { ReadingProgress } from "./components/ReadingProgress";
export { NotFoundPage, type NotFoundPageProps } from "./components/NotFoundPage";

// Actions and links
export { BarButton, barButtonClassName, type BarButtonProps } from "./components/BarButton";
export { ThemeToggle } from "./components/ThemeToggle";
export { ButtonLink, type ButtonLinkProps } from "./components/ButtonLink";
export { ExternalLink, ExternalIcon, type ExternalLinkProps } from "./components/ExternalLink";
export { NavLink, type NavLinkCompatProps as NavLinkProps } from "./components/NavLink";
export {
  TableOfContents,
  type TableOfContentsProps,
  type TableOfContentsItem,
  type TableOfContentsGroup,
} from "./components/TableOfContents";

// Content
export { TypedTitle, type TypedTitleProps } from "./components/TypedTitle";
export { TypedWordmark, type TypedWordmarkProps } from "./components/TypedWordmark";
export { SectionHeading, type SectionHeadingProps } from "./components/SectionHeading";
export { AccentBlock, type AccentBlockProps } from "./components/AccentBlock";
export { LinkCard, type LinkCardProps } from "./components/LinkCard";
export { Badge } from "./components/Badge";

// App: controls, data and feedback for interfaces that do more than show content
export { AppBar, AppBarBrand, AppBarLink, appBarLinkClassName, type AppBarProps, type AppBarLinkProps } from "./components/AppBar";
export { PageHeader, type PageHeaderProps } from "./components/PageHeader";
export { Button, buttonClassName, type ButtonProps, type ButtonVariant, type ButtonSize } from "./components/Button";
export { Slot, mergeRefs } from "./components/Slot";
export { Input, Textarea } from "./components/Input";
export { SearchInput, type SearchInputProps } from "./components/SearchInput";
export {
  Field,
  Label,
  Checkbox,
  CheckboxField,
  type FieldProps,
  type FieldControlProps,
  type CheckboxProps,
  type CheckboxFieldProps,
} from "./components/Field";
export { Select, type SelectProps, type SelectOption, type SelectGroup, type SelectValue } from "./components/Select";
export { Switch, type SwitchProps } from "./components/Switch";
export { ToggleGroup, ToggleGroupItem, type ToggleGroupProps } from "./components/ToggleGroup";
export { FileDropZone, fileMatchesAccept, type FileDropZoneProps } from "./components/FileDropZone";
export { Tabs, TabsList, TabsTrigger, TabsContent, type TabsProps } from "./components/Tabs";
export {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "./components/DropdownMenu";
export { Tooltip, type TooltipProps } from "./components/Tooltip";
export {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogBody,
  DialogFooter,
  useDialogClose,
  FormDialog,
  type DialogProps,
  type DialogContentProps,
  type FormDialogProps,
} from "./components/Dialog";
export { DialogsProvider, useDialogs, type Dialogs, type ConfirmOptions, type PromptOptions } from "./components/Dialogs";
export { Toaster, toast, type ToastOptions, type ToastTone } from "./components/Toaster";
export { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "./components/Card";
export { Tag, type TagProps, type TagTone } from "./components/Tag";
export { Alert, AlertTitle, AlertDescription, type AlertProps, type AlertTone } from "./components/Alert";
export { EmptyState, type EmptyStateProps } from "./components/EmptyState";
export { Spinner, type SpinnerProps } from "./components/Spinner";
export { Skeleton } from "./components/Skeleton";
export { Progress, type ProgressProps } from "./components/Progress";
export { Separator, type SeparatorProps } from "./components/Separator";
export { Code, CodeBlock, CopyButton, copyText, type CodeBlockProps, type CopyButtonProps } from "./components/Code";
export { Stat, StatGroup, type StatProps, type StatTone } from "./components/Stat";
export { DescriptionList, type DescriptionListProps, type DescriptionListItem } from "./components/DescriptionList";
export { Table, TableHeader, TableBody, TableRow, TableHead, TableCell, TableCaption } from "./components/Table";
export {
  DataTable,
  sortRows,
  type DataTableProps,
  type DataTableColumn,
  type DataTableSort,
  type DataTableValue,
} from "./components/DataTable";
export { Pagination, type PaginationProps } from "./components/Pagination";
export { RelativeTime, type RelativeTimeProps } from "./components/RelativeTime";
export { Glyph, GLYPHS, type GlyphProps, type GlyphShape } from "./components/Glyph";
export { Legend, LegendItem, type LegendItemProps } from "./components/Legend";

// Hooks and utilities
export { useHideOnScroll } from "./hooks/useHideOnScroll";
export { useActiveHeading } from "./hooks/useActiveHeading";
export { cn } from "./lib/utils";
export { formatRelativeTime, formatDateTime, toMillis, type DateInput } from "./lib/time";
export {
  themeColor,
  chartColor,
  CHART_COLOR_COUNT,
  useThemeChange,
  withAlpha,
  mixColors,
  chartTheme,
  useChartTheme,
} from "./lib/colors";
