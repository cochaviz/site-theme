import type { ReactNode } from "react";

export interface PropDoc {
  name: string;
  type: string;
  default?: string;
  description: ReactNode;
}

export interface ExampleDoc {
  /** File name in src/examples, without `.tsx`. */
  file: string;
  title?: string;
  description?: ReactNode;
  /**
   * How the demo is shown: `inline` (default) in a padded box; `contained` in a box that
   * keeps `fixed` and full-screen content inside it; `code` shows the source only.
   */
  frame?: "inline" | "contained" | "code";
}

export interface PageDoc {
  slug: string;
  /** Page heading: the main export's name. */
  name: string;
  group: "Layout" | "Actions & links" | "Content" | "App" | "Hooks & utilities";
  /** One sentence, for the index and the top of the page. */
  summary: string;
  /** What to import, e.g. "TopBar". The import line is built from it. */
  imports: string[];
  details?: ReactNode;
  examples: ExampleDoc[];
  props?: PropDoc[];
  /** Further props sections, e.g. for a sub-component. */
  extraProps?: { title: string; props: PropDoc[] }[];
}
