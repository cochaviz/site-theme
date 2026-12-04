import { Link } from "react-router-dom";
import type * as lib from "@cochaviz/site-theme";
import type { PageDoc } from "./types";

const C = ({ children }: { children: string }) => <code className="font-mono text-[0.9em] text-foreground">{children}</code>;

const className = { name: "className", type: "string", description: "Extra classes, merged with cn() so they override the defaults." };
const children = { name: "children", type: "ReactNode", description: "Content." };

export const pages: PageDoc[] = [
  // ── Layout ─────────────────────────────────────────────────────────────────────────
  {
    slug: "theme-provider",
    name: "ThemeProvider",
    group: "Layout",
    summary: "Light/dark theme for the whole app, dark by default.",
    imports: ["ThemeProvider"],
    details: (
      <p>
        A next-themes provider with the shared settings: the theme is a class on <C>{"<html>"}</C>,
        it starts dark, can follow the system, and CSS transitions are suspended while it switches
        (otherwise every element's colour transition runs at once and text visibly lags behind
        the background). Put it in the router's layout route, so it wraps every page.
      </p>
    ),
    examples: [{ file: "ThemeProviderLayout", frame: "code" }],
    props: [children],
  },
  {
    slug: "page-column",
    name: "PageColumn",
    group: "Layout",
    summary: "Full-height page with one centred content column.",
    imports: ["PageColumn"],
    details: (
      <p>
        The column is <C>max-w-2xl</C>, with side padding and a top margin (for the{" "}
        <C>TopBar</C>) on mobile. Every site uses it, so the column width is changed here.
      </p>
    ),
    examples: [{ file: "PageColumnBasic", frame: "contained" }],
    props: [children],
  },
  {
    slug: "top-bar",
    name: "TopBar",
    group: "Layout",
    summary: "Fixed row of buttons in a top corner that gets out of the way on mobile.",
    imports: ["TopBar"],
    details: (
      <p>
        Holds <C>BarButton</C>s and the <C>ThemeToggle</C>. Below the <C>md</C> breakpoint it
        slides away while you scroll down and comes back when you scroll up (see{" "}
        <C>useHideOnScroll</C>). The demos are boxed in; on a page the bar is fixed to the window.
      </p>
    ),
    examples: [
      { file: "TopBarBasic", frame: "contained" },
      { file: "TopBarLeft", title: "Left side", frame: "contained" },
    ],
    props: [
      children,
      { name: "side", type: '"left" | "right"', default: '"right"', description: "Corner to pin the bar to." },
      className,
    ],
  },
  {
    slug: "reading-progress",
    name: "ReadingProgress",
    group: "Layout",
    summary: "Thin bar along the top of the window that fills as you scroll.",
    imports: ["ReadingProgress"],
    details: <p>Boxed in here; scroll this page to see it fill.</p>,
    examples: [{ file: "ReadingProgressBasic", frame: "contained" }],
  },
  {
    slug: "not-found-page",
    name: "NotFoundPage",
    group: "Layout",
    summary: "Full-screen 404 page for the router's catch-all route.",
    imports: ["NotFoundPage"],
    examples: [{ file: "NotFoundPageBasic", frame: "contained" }],
    props: [
      {
        name: "homeHref",
        type: "string",
        default: '"/"',
        description: (
          <>
            Where "Return to Home" goes. Pass <C>import.meta.env.BASE_URL</C> when the site is
            served from a subpath.
          </>
        ),
      },
    ],
  },

  // ── Actions & links ────────────────────────────────────────────────────────────────
  {
    slug: "bar-button",
    name: "BarButton",
    group: "Actions & links",
    summary: "Small bordered mono button for the TopBar.",
    imports: ["BarButton", "barButtonClassName"],
    details: (
      <>
        <p>
          A link when given <C>href</C>, otherwise a <C>{'<button type="button">'}</C>; every
          other prop goes to that element. It has a fixed width, so a row of them lines up: add{" "}
          <C>w-auto</C> for longer labels. Give terse labels ("rss", "pdf") an{" "}
          <C>aria-label</C>.
        </p>
        <p>
          For an element it can't render, such as a router <C>Link</C>, use its classes,{" "}
          <C>barButtonClassName</C>, as in the <Link className="link-accent underline" to="/components/top-bar">TopBar</Link> example.
        </p>
      </>
    ),
    examples: [{ file: "BarButtonBasic" }],
    props: [
      { name: "href", type: "string", description: "Render a link instead of a button." },
      className,
      { name: "…", type: "anchor or button attributes", description: "Passed to the element." },
    ],
  },
  {
    slug: "theme-toggle",
    name: "ThemeToggle",
    group: "Actions & links",
    summary: "BarButton that switches between the light and dark theme.",
    imports: ["ThemeToggle"],
    details: (
      <p>
        Its label is the theme it switches to. Until it has mounted it shows "light" (the dark
        default), so the prerendered HTML matches the first render in the browser. Needs a{" "}
        <C>ThemeProvider</C> above it.
      </p>
    ),
    examples: [{ file: "ThemeToggleBasic" }],
  },
  {
    slug: "button-link",
    name: "ButtonLink",
    group: "Actions & links",
    summary: "Primary-outlined call-to-action link that fills on hover.",
    imports: ["ButtonLink"],
    details: (
      <p>
        The <C>.btn-outline-primary</C> class as a component. Line several up in a{" "}
        <C>flex flex-wrap gap-2</C> row.
      </p>
    ),
    examples: [{ file: "ButtonLinkBasic" }],
    props: [
      { name: "href", type: "string", description: "Link target." },
      { name: "external", type: "boolean", default: "false", description: "Open in a new tab and end in a ↗ icon." },
      className,
      { name: "…", type: "anchor attributes", description: <>Passed to the <C>{"<a>"}</C>, e.g. <C>download</C>.</> },
    ],
  },
  {
    slug: "external-link",
    name: "ExternalLink",
    group: "Actions & links",
    summary: "Link that opens in a new tab and ends in a ↗ icon.",
    imports: ["ExternalLink", "ExternalIcon"],
    details: (
      <p>
        Sets <C>target="_blank"</C> and <C>rel="noopener noreferrer"</C>. The icon on its own
        is exported as <C>ExternalIcon</C> (takes a <C>className</C>).
      </p>
    ),
    examples: [
      { file: "ExternalLinkMuted", title: "Muted" },
      { file: "ExternalLinkInline", title: "Inline" },
    ],
    props: [
      { name: "href", type: "string", description: "Link target." },
      {
        name: "variant",
        type: '"muted" | "inline" | "plain"',
        default: '"muted"',
        description: "muted: small mono text for rows of links; inline: primary colour inside running text, no wrapping; plain: no styling.",
      },
      { name: "icon", type: "boolean", default: "true", description: "Show the ↗ icon." },
      className,
    ],
  },
  {
    slug: "nav-link",
    name: "NavLink",
    group: "Actions & links",
    summary: "React Router NavLink that takes plain class strings for the active state.",
    imports: ["NavLink"],
    examples: [{ file: "NavLinkBasic" }],
    props: [
      { name: "to", type: "To", description: "Route to link to." },
      className,
      { name: "activeClassName", type: "string", description: "Added while the route is active." },
      { name: "pendingClassName", type: "string", description: "Added while the route is loading." },
    ],
  },

  {
    slug: "table-of-contents",
    name: "TableOfContents",
    group: "Actions & links",
    summary: "List of links to a page's sections, or to a site's pages, with the current one highlighted.",
    imports: ["TableOfContents"],
    details: (
      <>
        <p>
          On a long page, list its headings (<C>{'href: "#id"'}</C>) and highlight the one in
          view with <C>useActiveHeading</C>, as cantpwn does next to a post. For a site's
          navigation, pass routes with <C>router</C>: the links use React Router, and the
          current route is highlighted. The sidebar of this preview is one.
        </p>
        <p>
          It doesn't position itself: put it in a sticky sidebar (<C>sticky top-24</C>), hide
          it on small screens, and so on.
        </p>
      </>
    ),
    examples: [
      { file: "TableOfContentsOnPage", title: "On this page" },
      { file: "TableOfContentsSite", title: "Site navigation" },
    ],
    props: [
      { name: "title", type: "ReactNode", description: 'Heading above the list, e.g. "On this page".' },
      { name: "items", type: "TableOfContentsItem[]", description: "The links." },
      { name: "groups", type: "{ title, items }[]", description: "Further lists, each under its own small heading." },
      { name: "activeId", type: "string", description: <>Id of the item to highlight (from <C>useActiveHeading</C>). Not needed with <C>router</C>.</> },
      { name: "router", type: "boolean", default: "false", description: "Hrefs are routes: link with React Router and highlight the current one." },
      { name: "onItemClick", type: "(item, event) => void", description: <>E.g. <C>preventDefault()</C> and scroll smoothly, to leave the URL alone.</> },
      className,
    ],
    extraProps: [
      {
        title: "TableOfContentsItem",
        props: [
          { name: "id", type: "string", description: "Key, and what activeId matches." },
          { name: "label", type: "ReactNode", description: "Link text; clamped to two lines." },
          { name: "href", type: "string", description: <><C>"#heading-id"</C>, or a path.</> },
          { name: "level", type: "number", default: "1", description: "Nesting depth; deeper items are indented." },
        ],
      },
    ],
  },

  // ── Content ────────────────────────────────────────────────────────────────────────
  {
    slug: "typed-title",
    name: "TypedTitle",
    group: "Content",
    summary: "Hero heading that periodically retypes itself between two strings.",
    imports: ["TypedTitle"],
    details: (
      <p>
        It starts on <C>from</C> (set in mono: the site's handle), deletes it and types{" "}
        <C>to</C> (in sans), and every ten seconds goes back the other way. Nothing on the page
        moves while it retypes: the heading is always as tall as the taller string, and every
        word starts on the line it ends up on. A <C>"\n"</C> forces a line break.
      </p>
    ),
    examples: [
      { file: "TypedTitleBasic" },
      { file: "TypedTitleLineBreaks", title: "Line breaks, compact" },
    ],
    props: [
      { name: "from", type: "string", description: "Shown first, in mono." },
      { name: "to", type: "string", description: "Typed in its place, in sans." },
      {
        name: "size",
        type: '"default" | "compact"',
        default: '"default"',
        description: (
          <>
            Text size: <C>text-5xl</C>, <C>text-7xl</C> from <C>md</C>. <C>compact</C> is a size
            smaller on phones (<C>text-4xl</C> below <C>sm</C>), for long words that would
            overflow there.
          </>
        ),
      },
      { name: "className", type: "string", description: <>Extra classes for the <C>{"<h1>"}</C>.</> },
    ],
  },
  {
    slug: "typed-wordmark",
    name: "TypedWordmark",
    group: "Content",
    summary: "TypedTitle on one line, for an app's name in the AppBar.",
    imports: ["TypedWordmark"],
    details: <p>Retypes between <C>from</C> (mono) and <C>to</C> (bold sans) with <C>TypedTitle</C>'s cursor and timing, without moving anything: it is always as wide as the wider string. Not a heading, so the page keeps its own <C>h1</C>. Size it with a text class; screen readers get <C>from</C> only.</p>,
    examples: [{ file: "TypedWordmarkBasic", frame: "contained" }],
    props: [
      { name: "from", type: "string", description: "Shown first, in mono: the app's name." },
      { name: "to", type: "string", description: "Typed in its place, in bold sans: what it is." },
      className,
    ],
  },
  {
    slug: "section-heading",
    name: "SectionHeading",
    group: "Content",
    summary: "Heading that opens a section, or a smaller one for a subsection.",
    imports: ["SectionHeading"],
    examples: [{ file: "SectionHeadingBasic" }],
    props: [
      { name: "as", type: '"h2" | "h3" | "h4"', default: '"h2"', description: "Heading level." },
      className,
      children,
    ],
  },
  {
    slug: "accent-block",
    name: "AccentBlock",
    group: "Content",
    summary: "Content set off by a primary-tinted rule on its left.",
    imports: ["AccentBlock"],
    examples: [
      { file: "AccentBlockBasic" },
      { file: "AccentBlockSubtle", title: "Subtle" },
    ],
    props: [
      { name: "subtle", type: "boolean", default: "false", description: "A fainter rule (and no vertical padding), for long lists." },
      className,
      children,
    ],
  },
  {
    slug: "link-card",
    name: "LinkCard",
    group: "Content",
    summary: "Bordered card that is one link: title, description and small facts.",
    imports: ["LinkCard"],
    details: <p>On hover the title turns primary and an icon appears. Lay several out in a grid.</p>,
    examples: [{ file: "LinkCardBasic" }],
    props: [
      { name: "href", type: "string", description: "Link target." },
      { name: "title", type: "ReactNode", description: "Card title." },
      { name: "description", type: "ReactNode", description: "Under the title, clamped to two lines." },
      { name: "meta", type: "ReactNode", description: <>Bottom row; a <C>LinkCard.Meta</C> per fact.</> },
      { name: "external", type: "boolean", default: "true", description: "Open in a new tab." },
      className,
    ],
    extraProps: [{ title: "LinkCard.Meta", props: [{ ...children, description: "One fact: small mono text, optionally after an icon." }] }],
  },
  {
    slug: "badge",
    name: "Badge",
    group: "Content",
    summary: "Dashed, muted label for a status next to metadata.",
    imports: ["Badge"],
    examples: [{ file: "BadgeBasic" }],
    props: [children, className],
  },

  // ── App ────────────────────────────────────────────────────────────────────────────
  {
    slug: "app-bar",
    name: "AppBar",
    group: "App",
    summary: "Sticky top bar of an app: its name, the main navigation and actions.",
    imports: ["AppBar", "AppBarBrand", "AppBarLink", "appBarLinkClassName"],
    details: (
      <>
        <p>
          What an app has where a content site has the <C>TopBar</C>: the name on the left (an{" "}
          <C>AppBarBrand</C>, in mono), the navigation next to it as mono links in sentence case, and the{" "}
          <C>ThemeToggle</C> and a user menu (bar buttons) on the right. It sticks to the top on
          the page's own ground, without a rule, like baplparse's header; on phones the navigation
          moves to a second row that scrolls sideways.
        </p>
        <p>
          <C>AppBarLink</C> and <C>AppBarBrand</C> take <C>asChild</C> for a router <C>Link</C>. The
          current section is underlined in primary (<C>active</C>). For something that isn't a
          link, such as a <C>DropdownMenuTrigger</C>, use <C>appBarLinkClassName(active)</C>.
        </p>
      </>
    ),
    examples: [{ file: "AppBarBasic", frame: "contained" }],
    props: [
      { name: "brand", type: "ReactNode", description: <>The app's name, usually an <C>AppBarBrand</C> linking home.</> },
      { name: "children", type: "ReactNode", description: <>The navigation: <C>AppBarLink</C>s.</> },
      { name: "actions", type: "ReactNode", description: "On the right: the theme toggle, the user's menu." },
      { name: "className", type: "string", description: <>Classes for the inner row, e.g. another width than <C>max-w-7xl</C>.</> },
    ],
    extraProps: [
      {
        title: "AppBarLink",
        props: [
          { name: "active", type: "boolean", default: "false", description: <>The current section: underlined, and <C>aria-current="page"</C>.</> },
          { name: "asChild", type: "boolean", default: "false", description: "Render the only child (a router Link) with the link's look." },
        ],
      },
    ],
  },
  {
    slug: "page-header",
    name: "PageHeader",
    group: "App",
    summary: "Title row of a page: heading, description, actions and a link back.",
    imports: ["PageHeader"],
    details: (
      <p>
        One per page, at the top of it; <C>level="section"</C> makes an <C>h2</C> in the{" "}
        <C>.section-heading</C> style for a part of the page, with its actions beside it. The actions wrap under the title on narrow screens. <C>back</C> is a plain{" "}
        <C>{"<a>"}</C>: pass <C>renderBackLink</C> to use the router's <C>Link</C>.
      </p>
    ),
    examples: [{ file: "PageHeaderBasic" }],
    props: [
      { name: "title", type: "ReactNode", description: "The heading." },
      { name: "description", type: "ReactNode", description: "One or two sentences on what the page is for." },
      { name: "back", type: "{ href, label }", description: "A link to where the page belongs, above the title." },
      { name: "renderBackLink", type: "({ href, className, children }) => ReactNode", description: "Render the back link yourself." },
      { name: "meta", type: "ReactNode", description: "Small facts under the title: a tag, a time." },
      { name: "actions", type: "ReactNode", description: "The page's buttons, on the right." },
      { name: "level", type: '"page" | "section"', default: '"page"', description: <>An <C>h1</C> or an <C>h2</C>.</> },
      className,
    ],
  },
  {
    slug: "button",
    name: "Button",
    group: "App",
    summary: "Mono, square-cornered button with a lowercase label, never filled until hovered.",
    imports: ["Button", "buttonClassName"],
    details: (
      <>
        <p>
          A <C>{'<button type="button">'}</C> unless you say otherwise, so a button in a form never
          submits it by accident: give the one that saves <C>type="submit"</C>. It speaks like the
          sites' buttons: IBM Plex Mono at 12px, a lowercase label, outlined. <C>primary</C> is
          primary-outlined and fills on hover (<C>.btn-outline-primary</C>), for the main action
          of a view; <C>outline</C> (the default) is muted like a <C>BarButton</C>, for the rest;{" "}
          <C>destructive-outline</C> is the quiet "revoke" in a list and <C>destructive</C>{" "}
          (red-outlined, filling on hover) the button that confirms it.
        </p>
        <p>
          <C>asChild</C> gives the only child (a router <C>Link</C>) the button's look; <C>href</C>{" "}
          renders a plain <C>{"<a>"}</C>. <C>loading</C> disables it and shows a spinner. For an
          element it can't render, <C>{"buttonClassName({ variant, size })"}</C> has its classes.
        </p>
      </>
    ),
    examples: [
      { file: "ButtonVariants", title: "Variants" },
      { file: "ButtonSizes", title: "Sizes and loading" },
      { file: "ButtonAsChild", title: "Links" },
    ],
    props: [
      { name: "variant", type: '"primary" | "outline" | "ghost" | "destructive" | "destructive-outline" | "link"', default: '"outline"', description: "Look." },
      { name: "size", type: '"sm" | "md" | "lg" | "icon" | "icon-sm"', default: '"md"', description: <>The icon sizes are square, for a lone icon: give it an <C>aria-label</C>.</> },
      { name: "asChild", type: "boolean", default: "false", description: "Render the only child with the button's look." },
      { name: "href", type: "string", description: <>Render an <C>{"<a>"}</C>; <C>download</C>, <C>target</C> and <C>rel</C> go with it.</> },
      { name: "loading", type: "boolean", default: "false", description: "Disabled, with a spinner before the label." },
      className,
      { name: "…", type: "button attributes", description: "Passed to the element." },
    ],
  },
  {
    slug: "input",
    name: "Input",
    group: "App",
    summary: "One-line and multi-line text fields.",
    imports: ["Input", "Textarea"],
    details: (
      <p>
        Plain <C>{"<input>"}</C> and <C>{"<textarea>"}</C> elements with the theme's border: it
        turns primary on focus, and red with <C>aria-invalid</C> (which <C>Field</C> sets). Label
        them with a <C>Field</C>, or <C>aria-label</C>.
      </p>
    ),
    examples: [{ file: "InputBasic" }],
    props: [className, { name: "…", type: "input / textarea attributes", description: "Passed to the element." }],
  },
  {
    slug: "search-input",
    name: "SearchInput",
    group: "App",
    summary: "Input with a magnifier, a busy spinner, and Escape to clear.",
    imports: ["SearchInput"],
    details: <p>Controlled: <C>value</C> and <C>onValueChange</C>. Set <C>busy</C> while a debounced search runs. <C>size="sm"</C> matches a small <C>Button</C>, for a toolbar. Give it an <C>aria-label</C> that says what it searches.</p>,
    examples: [{ file: "SearchInputBasic" }],
    props: [
      { name: "value", type: "string", description: "The query." },
      { name: "onValueChange", type: "(value: string) => void", description: "Called as it is typed, and with \"\" on Escape." },
      { name: "busy", type: "boolean", default: "false", description: "Show a spinner at the end." },
      { name: "size", type: '"sm" | "md"', default: '"md"', description: "Height." },
      className,
    ],
  },
  {
    slug: "field",
    name: "Field",
    group: "App",
    summary: "A form control with its label, hint and error, wired for screen readers.",
    imports: ["Field", "Label", "Checkbox", "CheckboxField"],
    details: (
      <>
        <p>
          <C>Field</C> gives its control an <C>id</C> (keeping one it has), points the label at
          it, and sets <C>aria-describedby</C> to the hint and error and <C>aria-invalid</C> while
          there is an error. With a control whose input isn't the outer element, pass a function
          that spreads the props (see <Link className="link-accent underline" to="/components/select">Select</Link>).
          Mark the few optional fields with <C>optional</C>.
        </p>
        <p>
          <C>Checkbox</C> is a real <C>{'<input type="checkbox">'}</C> with <C>onCheckedChange</C>;{" "}
          <C>CheckboxField</C> puts its label beside it, for options that read as a sentence.
        </p>
      </>
    ),
    examples: [
      { file: "FieldBasic" },
      { file: "FieldCheckbox", title: "Checkboxes" },
    ],
    props: [
      { name: "label", type: "ReactNode", description: "Sentence case, no colon." },
      { name: "hint", type: "ReactNode", description: "Help under the label: format, units." },
      { name: "error", type: "ReactNode", description: "What is wrong and how to fix it; marks the control invalid." },
      { name: "optional", type: "boolean", default: "false", description: 'Adds "(optional)" after the label.' },
      { name: "id", type: "string", description: "The control's id. Default: generated." },
      { name: "children", type: "ReactElement | (control) => ReactNode", description: "One control element, or a function that spreads the props it gets." },
    ],
    extraProps: [
      {
        title: "CheckboxField",
        props: [
          { name: "label", type: "ReactNode", description: "Beside the box; clicking it toggles the box." },
          { name: "hint", type: "ReactNode", description: "One line under the label." },
          { name: "checked / defaultChecked", type: "boolean", description: "Controlled or initial state." },
          { name: "onCheckedChange", type: "(checked: boolean) => void", description: "Called on a change (also on Checkbox)." },
        ],
      },
    ],
  },
  {
    slug: "select",
    name: "Select",
    group: "App",
    summary: "Choose one of a list, for values that are strings, numbers or null.",
    imports: ["Select"],
    details: (
      <p>
        A native <C>{"<select>"}</C> underneath, styled like <C>Input</C>: the keyboard, screen
        readers and phones' own pickers work as usual. It maps options to their values, so{" "}
        <C>onChange</C> gets the option's own <C>value</C> (an id, <C>null</C>), not a string.
        Labels are plain text, as an <C>{"<option>"}</C> can't hold markup. A value that is none
        of the options shows the <C>placeholder</C>.
      </p>
    ),
    examples: [{ file: "SelectBasic" }],
    props: [
      { name: "value", type: "string | number | null", description: "The chosen value." },
      { name: "onChange", type: "(value) => void", description: "Called with the chosen option's value." },
      { name: "options", type: "{ value, label, disabled? }[]", description: "The options…" },
      { name: "groups", type: "{ label?, options }[]", description: "…or options in groups." },
      { name: "placeholder", type: "string", description: "Shown while the value is none of the options." },
      { name: "id, name, disabled, aria-*", type: "", description: <>Passed to the <C>{"<select>"}</C>.</> },
      className,
    ],
  },
  {
    slug: "switch",
    name: "Switch",
    group: "App",
    summary: "On/off switch for a setting that applies at once.",
    imports: ["Switch"],
    details: <p>A button with <C>role="switch"</C>. Label it with a <C>Label htmlFor</C> and an <C>id</C>, or <C>aria-label</C>.</p>,
    examples: [{ file: "SwitchBasic" }],
    props: [
      { name: "checked", type: "boolean", description: "On or off." },
      { name: "onCheckedChange", type: "(checked: boolean) => void", description: "Called with the new state." },
      className,
    ],
  },
  {
    slug: "toggle-group",
    name: "ToggleGroup",
    group: "App",
    summary: "Joined buttons to choose one of a few options that apply at once.",
    imports: ["ToggleGroup", "ToggleGroupItem"],
    details: <p>A view, a period, a layout. A radio group for assistive technology; name it with <C>aria-label</C>.</p>,
    examples: [{ file: "ToggleGroupBasic" }],
    props: [
      { name: "value", type: "string", description: "The chosen item's value." },
      { name: "onValueChange", type: "(value: string) => void", description: "Called when an item is chosen." },
      { name: "size", type: '"sm" | "md"', default: '"md"', description: "Height." },
      className,
    ],
  },
  {
    slug: "file-drop-zone",
    name: "FileDropZone",
    group: "App",
    summary: "Dashed area to drop files on, that also opens the file picker.",
    imports: ["FileDropZone", "fileMatchesAccept"],
    details: (
      <p>
        A button for assistive technology: Enter or Space opens the picker. <C>accept</C> applies
        to dropped files too (the browser only applies it in its picker): matching files go to{" "}
        <C>onFiles</C>, the rest to <C>onReject</C>. <C>fileMatchesAccept(file, accept)</C> is
        the check on its own.
      </p>
    ),
    examples: [{ file: "FileDropZoneBasic" }],
    props: [
      { name: "onFiles", type: "(files: File[]) => void", description: "The accepted files." },
      { name: "onReject", type: "(files: File[]) => void", description: <>Dropped files that don't match <C>accept</C>.</> },
      { name: "accept", type: "string", description: <>As for <C>{'<input type="file">'}</C>: <C>".zip,image/*"</C>.</> },
      { name: "multiple", type: "boolean", default: "true", description: "Allow several files at once." },
      { name: "disabled", type: "boolean", default: "false", description: "Refuse files." },
      { name: "title", type: "ReactNode", default: '"Drop files here, or choose files"', description: "The main line." },
      { name: "hint", type: "ReactNode", description: "Which files are welcome." },
      className,
    ],
  },
  {
    slug: "tabs",
    name: "Tabs",
    group: "App",
    summary: "Views of one thing, one at a time, under mono tab labels.",
    imports: ["Tabs", "TabsList", "TabsTrigger", "TabsContent"],
    details: (
      <p>
        Controlled (<C>value</C>, <C>onValueChange</C>, e.g. to keep the tab in the URL) or not
        (<C>defaultValue</C>). The labels are mono in sentence case (no caps, like the headings),
        the selected one underlined in primary. Arrow keys, Home and
        End move between the tabs. Tabs that only
        filter something else can leave out the <C>TabsContent</C>s. <C>keepMounted</C> keeps a
        hidden panel's state.
      </p>
    ),
    examples: [{ file: "TabsBasic" }],
    props: [
      { name: "value", type: "string", description: "The selected tab (controlled)." },
      { name: "onValueChange", type: "(value: string) => void", description: "Called when a tab is chosen." },
      { name: "defaultValue", type: "string", description: "The tab selected at first (uncontrolled)." },
      className,
    ],
    extraProps: [
      { title: "TabsTrigger", props: [{ name: "value", type: "string", description: "The tab's value." }] },
      {
        title: "TabsContent",
        props: [
          { name: "value", type: "string", description: "The tab it belongs to." },
          { name: "keepMounted", type: "boolean", default: "false", description: "Keep it rendered (hidden) while another tab is selected." },
        ],
      },
    ],
  },
  {
    slug: "dropdown-menu",
    name: "DropdownMenu",
    group: "App",
    summary: "Menu of actions or links that opens from a button.",
    imports: ["DropdownMenu", "DropdownMenuTrigger", "DropdownMenuContent", "DropdownMenuItem", "DropdownMenuLabel", "DropdownMenuSeparator"],
    details: (
      <p>
        It opens in the browser's top layer (the Popover API), next to its trigger, flipping up
        when there is no room below. Arrow keys move through the items, typing a letter jumps to
        one, and Escape or a click outside closes it, returning focus to the trigger. Positions
        are set through <C>element.style</C>, which a strict Content-Security-Policy allows.
      </p>
    ),
    examples: [{ file: "DropdownMenuBasic" }],
    extraProps: [
      { title: "DropdownMenuTrigger", props: [{ name: "asChild", type: "boolean", default: "false", description: "Use the only child (a Button) as the trigger." }] },
      { title: "DropdownMenuContent", props: [{ name: "align", type: '"start" | "center" | "end"', default: '"start"', description: "Edge of the trigger to line up with." }, className] },
      {
        title: "DropdownMenuItem",
        props: [
          { name: "onSelect", type: "() => void", description: "Called when chosen (click, Enter or Space); the menu then closes." },
          { name: "disabled", type: "boolean", default: "false", description: "Shown, but can't be chosen." },
          { name: "destructive", type: "boolean", default: "false", description: "Red, for an item that deletes." },
          { name: "asChild", type: "boolean", default: "false", description: "Use the only child (a router Link) as the item." },
        ],
      },
    ],
  },
  {
    slug: "tooltip",
    name: "Tooltip",
    group: "App",
    summary: "Short explanation beside an element on hover or keyboard focus.",
    imports: ["Tooltip"],
    details: (
      <p>
        Wraps one focusable element, which it describes for screen readers. It isn't reachable
        on touch screens, so don't put anything essential in it. Escape and scrolling hide it.
      </p>
    ),
    examples: [{ file: "TooltipBasic" }],
    props: [
      { name: "content", type: "ReactNode", description: "What it says." },
      { name: "children", type: "ReactElement", description: "The trigger: one focusable element." },
      { name: "side", type: '"top" | "bottom"', default: '"top"', description: "Flips when there is no room." },
      { name: "align", type: '"start" | "center" | "end"', default: '"center"', description: "Alignment to the trigger." },
      { name: "delay", type: "number", default: "300", description: "Milliseconds of hover before it shows (focus shows it at once)." },
      { name: "className", type: "string", description: <>Classes for the panel, e.g. <C>max-w-xl</C>.</> },
    ],
  },
  {
    slug: "dialog",
    name: "Dialog",
    group: "App",
    summary: "Modal window, and FormDialog: a form in one.",
    imports: ["Dialog", "DialogTrigger", "DialogContent", "DialogHeader", "DialogTitle", "DialogDescription", "DialogBody", "DialogFooter", "useDialogClose", "FormDialog"],
    details: (
      <>
        <p>
          A native <C>{"<dialog>"}</C>, so focus stays inside, Escape closes it and the page behind
          is inert. Compose the parts; <C>useDialogClose()</C> closes the dialog from a button of
          your own. Controlled with <C>open</C> and <C>onOpenChange</C>, or opened by a{" "}
          <C>DialogTrigger</C>.
        </p>
        <p>
          <C>FormDialog</C> does the wiring for a form: Enter submits after the browser has checked{" "}
          <C>required</C> and the like, the submit button shows a spinner while <C>onSubmit</C>{" "}
          runs, a thrown error is shown above it and the dialog stays open, and returning{" "}
          <C>false</C> stays open quietly.
        </p>
      </>
    ),
    examples: [
      { file: "DialogBasic" },
      { file: "FormDialogBasic", title: "FormDialog", description: "Try the same name twice." },
    ],
    props: [
      { name: "open", type: "boolean", description: "Controlled open state." },
      { name: "onOpenChange", type: "(open: boolean) => void", description: "Called when it opens or closes." },
      { name: "defaultOpen", type: "boolean", default: "false", description: "Uncontrolled: open at first." },
    ],
    extraProps: [
      {
        title: "DialogContent",
        props: [
          { name: "size", type: '"sm" | "md" | "lg" | "xl" | "2xl"', default: '"lg"', description: "Width." },
          { name: "showClose", type: "boolean", default: "true", description: "The × in the corner." },
          { name: "dismissible", type: "boolean", default: "true", description: "Close on a click on the backdrop." },
        ],
      },
      {
        title: "FormDialog",
        props: [
          { name: "title / description", type: "ReactNode", description: "Heading and one sentence under it." },
          { name: "onSubmit", type: "() => unknown", description: "Saves; throw to show an error, return false to stay open. Without it: a Close button only." },
          { name: "submitLabel", type: "ReactNode", default: '"Save"', description: 'What happens: "Create key", not "OK".' },
          { name: "submitVariant", type: '"primary" | "destructive"', default: '"primary"', description: "The submit button's look." },
          { name: "submitDisabled", type: "boolean", default: "false", description: "E.g. until a required choice is made." },
          { name: "trigger", type: "ReactElement", description: "Opens it (uncontrolled)." },
          { name: "open / onOpenChange", type: "", description: "Controlled use." },
          { name: "size", type: "DialogContent size", default: '"lg"', description: "Width." },
        ],
      },
    ],
  },
  {
    slug: "dialogs",
    name: "useDialogs",
    group: "App",
    summary: "Confirmation and prompt dialogs you can await.",
    imports: ["DialogsProvider", "useDialogs"],
    details: (
      <p>
        Like <C>window.confirm</C> and <C>window.prompt</C> in the theme's style. Put a{" "}
        <C>DialogsProvider</C> once near the root; then <C>await confirm(…)</C> resolves true for
        the action and false otherwise, and <C>await prompt(…)</C> to the trimmed text or{" "}
        <C>null</C>. One at a time: a second call waits for the first. The action says what
        happens ("Revoke key") and is red unless <C>tone: "primary"</C>.
      </p>
    ),
    examples: [{ file: "DialogsBasic" }],
    extraProps: [
      {
        title: "confirm(options)",
        props: [
          { name: "title", type: "ReactNode", description: "The question." },
          { name: "description", type: "ReactNode", description: "What happens." },
          { name: "action", type: "ReactNode", default: '"Delete"', description: "The confirming button's label." },
          { name: "cancelLabel", type: "ReactNode", default: '"Cancel"', description: "The other button." },
          { name: "tone", type: '"destructive" | "primary"', default: '"destructive"', description: "The confirming button's look." },
        ],
      },
      {
        title: "prompt(options)",
        props: [
          { name: "title / label", type: "ReactNode", description: "Heading, and the field's label." },
          { name: "value", type: "string", description: "The text to start from." },
          { name: "description / placeholder", type: "", description: "Extra help." },
          { name: "submitLabel", type: "ReactNode", default: '"Save"', description: "The submit button." },
          { name: "maxLength", type: "number", default: "200", description: "Longest answer." },
        ],
      },
    ],
  },
  {
    slug: "toaster",
    name: "toast",
    group: "App",
    summary: "Short messages in the corner of the window.",
    imports: ["Toaster", "toast"],
    details: (
      <p>
        Render <C>{"<Toaster />"}</C> once; then <C>toast("…")</C>, <C>toast.success</C>,{" "}
        <C>toast.warning</C> and <C>toast.error</C> work anywhere, also outside components. They
        go after five seconds (eight for errors), pause while hovered, and are read out politely
        by screen readers. Each call returns a function that dismisses it.
      </p>
    ),
    examples: [{ file: "ToasterBasic" }],
    extraProps: [
      {
        title: "toast(message, options)",
        props: [
          { name: "tone", type: '"info" | "success" | "warning" | "destructive"', default: '"info"', description: "Icon and colour." },
          { name: "description", type: "ReactNode", description: "A second line." },
          { name: "duration", type: "number", default: "5000", description: "Milliseconds; Infinity to stay until closed." },
          { name: "action", type: "{ label, onClick }", description: "A button in the toast, e.g. Undo." },
        ],
      },
    ],
  },
  {
    slug: "card",
    name: "Card",
    group: "App",
    summary: "Bordered panel for a self-contained unit on a page.",
    imports: ["Card", "CardHeader", "CardTitle", "CardDescription", "CardContent", "CardFooter"],
    details: <p>A result, a group, a form. The header puts the title on the left and anything else on the right; the footer is set off by a dashed rule.</p>,
    examples: [{ file: "CardBasic" }],
    props: [className, children],
  },
  {
    slug: "tag",
    name: "Tag",
    group: "App",
    summary: "Small mono label for a state, kind or category.",
    imports: ["Tag"],
    details: (
      <p>
        A state that needs colour, such as a verdict or a role: one to three lowercase words,
        outlined in the tone (never tinted). <C>solid</C> is for the top of a scale ("malicious"
        beside "suspicious"), not to make one tag louder. Quiet states ("revoked") take the
        dashed <Link className="link-accent underline" to="/components/badge">Badge</Link>; kinds
        and categories read better as plain mono text or <C>#tags</C>, as on security-conferences.
      </p>
    ),
    examples: [{ file: "TagBasic" }],
    props: [
      { name: "tone", type: '"neutral" | "primary" | "outline" | "warning" | "destructive" | "success"', default: '"neutral"', description: "Colour." },
      { name: "solid", type: "boolean", default: "false", description: "Filled." },
      className,
      children,
    ],
  },
  {
    slug: "alert",
    name: "Alert",
    group: "App",
    summary: "Message set into the page, with a tone-coloured rule and icon.",
    imports: ["Alert", "AlertTitle", "AlertDescription"],
    details: (
      <p>
        A failed load, a warning about what an action does, a key to copy once. The rule on its
        left is the <C>AccentBlock</C>'s, in the alert's tone. Warnings and errors are announced
        to screen readers (<C>role="alert"</C>).
      </p>
    ),
    examples: [{ file: "AlertBasic" }],
    props: [
      { name: "tone", type: '"info" | "warning" | "destructive" | "success"', default: '"info"', description: "Colour and icon." },
      { name: "icon", type: "ReactNode | null", description: "Replace the tone's icon, or null for none." },
      { name: "action", type: "ReactNode", description: "A button on the right." },
      className,
      children,
    ],
  },
  {
    slug: "empty-state",
    name: "EmptyState",
    group: "App",
    summary: "What a list or page shows when there is nothing to show.",
    imports: ["EmptyState"],
    details: <p>Say what is empty, why (as children) and what to do (as <C>action</C>). In muted text, in a dashed frame; <C>size="sm"</C> drops the frame, for inside a table or card.</p>,
    examples: [{ file: "EmptyStateBasic" }],
    props: [
      { name: "title", type: "ReactNode", description: "What is empty, in one short sentence." },
      { name: "icon", type: "ReactNode", description: "Above the title." },
      { name: "action", type: "ReactNode", description: "The way out." },
      { name: "size", type: '"sm" | "md"', default: '"md"', description: "Framed, or bare." },
      className,
      { ...children, description: "Why it is empty, or what to try." },
    ],
  },
  {
    slug: "spinner",
    name: "Spinner",
    group: "App",
    summary: "Turning ring for work that takes a moment.",
    imports: ["Spinner"],
    details: <p>In the current text colour. Its label is read by screen readers, and shown with <C>showLabel</C>; pass <C>{"label={null}"}</C> when text next to it says it already.</p>,
    examples: [{ file: "SpinnerBasic" }],
    props: [
      { name: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "Diameter." },
      { name: "label", type: "string | null", default: '"Loading"', description: "What is loading." },
      { name: "showLabel", type: "boolean", default: "false", description: "Show the label beside it." },
      className,
    ],
  },
  {
    slug: "skeleton",
    name: "Skeleton",
    group: "App",
    summary: "Pulsing block in the shape of content that is loading.",
    imports: ["Skeleton"],
    details: <p>So a page keeps its layout instead of jumping from a spinner to its content. Size it with classes. Hidden from screen readers: mark the region with <C>aria-busy</C>.</p>,
    examples: [{ file: "SkeletonBasic" }],
    props: [className],
  },
  {
    slug: "progress",
    name: "Progress",
    group: "App",
    summary: "Thin bar for how far work has got, or that it is going on.",
    imports: ["Progress"],
    details: <p>Without a <C>value</C> a short bar slides along the track (standing still with reduced motion), for work of unknown size. Label it with <C>aria-label</C>.</p>,
    examples: [{ file: "ProgressBasic" }],
    props: [{ name: "value", type: "number | null", description: "0 to 100; left out for indeterminate." }, className],
  },
  {
    slug: "separator",
    name: "Separator",
    group: "App",
    summary: "Hairline between groups of content or controls.",
    imports: ["Separator"],
    examples: [{ file: "SeparatorBasic" }],
    props: [
      { name: "orientation", type: '"horizontal" | "vertical"', default: '"horizontal"', description: "Direction." },
      { name: "dashed", type: "boolean", default: "false", description: "Dashed, like the section rules." },
      { name: "decorative", type: "boolean", default: "true", description: <>Hidden from screen readers; false for a <C>role="separator"</C>.</> },
      className,
    ],
  },
  {
    slug: "code",
    name: "CodeBlock",
    group: "App",
    summary: "Literal code and data, inline or in a block with a copy button.",
    imports: ["Code", "CodeBlock", "CopyButton", "copyText"],
    details: (
      <p>
        <C>Code</C> for inline literals (slightly rounded, as in the posts), <C>CodeBlock</C> for
        blocks at 14px, with a mono caption and a copy button. <C>CopyButton</C> copies any value and shows a tick; <C>copyText(text)</C>{" "}
        resolves false when the browser refused, and falls back to a hidden textarea where{" "}
        <C>navigator.clipboard</C> isn't available (plain HTTP).
      </p>
    ),
    examples: [{ file: "CodeBasic" }],
    props: [
      { name: "title", type: "ReactNode", description: "A caption above the block: a file name, a tool." },
      { name: "copy", type: "boolean", default: "false", description: "A button that copies the block's text." },
      { name: "frameClassName", type: "string", description: <>Classes for the frame (the <C>{"<pre>"}</C> takes <C>className</C>).</> },
    ],
    extraProps: [
      {
        title: "CopyButton",
        props: [
          { name: "value", type: "string | () => string", description: "What to copy." },
          { name: "label", type: "string", default: '"Copy"', description: "Accessible name." },
          { name: "onCopied", type: "() => void", description: "Called after copying." },
        ],
      },
    ],
  },
  {
    slug: "description-list",
    name: "DescriptionList",
    group: "App",
    summary: "Label and value pairs for a detail view.",
    imports: ["DescriptionList"],
    details: <p>Inline: labels in a column, hairlines between rows, stacking on phones. Stacked: label above value, in columns. <C>data: true</C> sets a value in mono. Say "Unknown" or "None" rather than leaving a value empty.</p>,
    examples: [{ file: "DescriptionListBasic" }],
    props: [
      { name: "items", type: "{ term, details, data?, key? }[]", description: "The pairs." },
      { name: "layout", type: '"inline" | "stacked"', default: '"inline"', description: "Arrangement." },
      { name: "columns", type: "1 | 2 | 3 | 4", default: "2", description: "Columns of the stacked layout, from sm up." },
      { name: "size", type: '"sm" | "md"', default: '"md"', description: "Smaller and tighter, for cards and panels." },
      className,
    ],
  },
  {
    slug: "stat",
    name: "Stat",
    group: "App",
    summary: "Labelled figures in a row: the counts at the top of a dashboard.",
    imports: ["Stat", "StatGroup"],
    details: <p>A <C>StatGroup</C> (a <C>dl</C> that wraps; set its columns with classes) of <C>Stat</C>s: a small label over a mono figure, with a hairline between them (none before the first in a row). Numbers get thousands separators. Give abbreviations a <C>title</C>; colour a figure with <C>tone</C> only when the colour means something.</p>,
    examples: [{ file: "StatBasic" }],
    props: [
      { name: "label", type: "ReactNode", description: "What is counted." },
      { name: "value", type: "ReactNode", description: "The figure." },
      { name: "title", type: "string", description: "The label in full, as a tooltip." },
      { name: "tone", type: '"default" | "primary" | "success" | "warning" | "destructive"', default: '"default"', description: "Colours the figure." },
      className,
    ],
  },
  {
    slug: "table",
    name: "Table",
    group: "App",
    summary: "Plain table: mono headers, hairlines between rows.",
    imports: ["Table", "TableHeader", "TableBody", "TableRow", "TableHead", "TableCell", "TableCaption"],
    details: <p>The parts <C>DataTable</C> is built from, for tables it doesn't fit. It scrolls sideways in its frame on narrow screens.</p>,
    examples: [{ file: "TableBasic" }],
    props: [{ name: "containerClassName", type: "string", description: "Classes for the scrolling frame." }, className],
  },
  {
    slug: "data-table",
    name: "DataTable",
    group: "App",
    summary: "Table with sortable columns and paging.",
    imports: ["DataTable", "sortRows"],
    details: (
      <>
        <p>
          A column sorts when it has an <C>accessor</C>: click its header, click again to reverse,
          a third time to unsort. Numeric columns sort high to low first, and empty values always
          sort last. Changing the sort or the number of rows goes back to the first page. A column's{" "}
          <C>description</C> explains its header in a tooltip.
        </p>
        <p>
          For rows from a server, pass <C>onLoadMore</C> and <C>hasMore</C> (a Load more button
          replaces paging) and <C>manualSort</C> with <C>sort</C> / <C>onSortChange</C> to sort
          there. <C>sortRows(rows, accessor, desc)</C> is the sort on its own.
        </p>
      </>
    ),
    examples: [
      { file: "DataTableBasic" },
      { file: "DataTableLoading", title: "Loading" },
    ],
    props: [
      { name: "columns", type: "DataTableColumn<T>[]", description: "See below." },
      { name: "rows", type: "readonly T[]", description: "The data." },
      { name: "rowKey", type: "(row, index) => Key", description: "A stable key per row." },
      { name: "defaultSort / sort / onSortChange", type: "{ id, desc } | null", description: "Uncontrolled or controlled sort." },
      { name: "manualSort", type: "boolean", default: "false", description: "The rows come sorted; a header click only calls onSortChange." },
      { name: "paging", type: '"pages" | "more" | false', default: '"pages"', description: "Previous / next, a Show more button, or every row." },
      { name: "pageSize", type: "number", default: "25", description: "Rows per page." },
      { name: "noun", type: "[singular, plural]", default: '["row", "rows"]', description: "What the pager calls a row." },
      { name: "empty", type: "ReactNode", description: "Shown when there are no rows." },
      { name: "loading", type: "boolean", default: "false", description: "Placeholder rows." },
      { name: "size", type: '"sm" | "md"', default: '"md"', description: "Dense rows." },
      { name: "onRowClick", type: "(row, index) => void", description: "Rows become clickable and focusable." },
      { name: "rowClassName", type: "(row, index) => string", description: "Classes per row." },
      { name: "onLoadMore / hasMore / loadingMore / total", type: "", description: "Rows loaded page by page from a server." },
      { name: "caption, containerClassName", type: "", description: "A caption; classes for the frame." },
    ],
    extraProps: [
      {
        title: "DataTableColumn<T>",
        props: [
          { name: "id", type: "string", description: "Unique; the sort key." },
          { name: "header", type: "ReactNode", description: "Header cell." },
          { name: "description", type: "ReactNode", description: "Explains the header in a tooltip." },
          { name: "accessor", type: "(row) => value", description: "The value to sort by (and show, without cell)." },
          { name: "cell", type: "(row, index) => ReactNode", description: "Renders the cell." },
          { name: "sortable", type: "boolean", description: "Default: true with an accessor." },
          { name: "descFirst", type: "boolean", description: "First click sorts descending. Default: numeric." },
          { name: "numeric", type: "boolean", description: "Right-aligned, tabular figures." },
          { name: "data", type: "boolean", description: "Literal data, in mono." },
          { name: "className / headClassName", type: "string", description: "Classes for its cells / header." },
        ],
      },
    ],
  },
  {
    slug: "pagination",
    name: "Pagination",
    group: "App",
    summary: "The pager under a long list: the range shown, page size, Previous and Next.",
    imports: ["Pagination"],
    details: <p>What <C>DataTable</C> pages with, for lists and grids that aren't tables. Controlled; <C>page</C> counts from 0. Go back to page 0 when the list is filtered or the page size changes.</p>,
    examples: [{ file: "PaginationBasic" }],
    props: [
      { name: "page", type: "number", description: "The current page, from 0." },
      { name: "onPageChange", type: "(page: number) => void", description: "Previous or Next was pressed." },
      { name: "total", type: "number", description: "How many items there are." },
      { name: "pageSize", type: "number", description: "Items per page." },
      { name: "pageSizes", type: "number[]", description: "Offer these in a per-page dropdown (with onPageSizeChange)." },
      { name: "onPageSizeChange", type: "(size: number) => void", description: "A page size was chosen." },
      { name: "noun", type: "[string, string]", default: '["row", "rows"]', description: "What an item is called." },
      className,
    ],
  },
  {
    slug: "relative-time",
    name: "RelativeTime",
    group: "App",
    summary: '"3 minutes ago", with the exact time on hover.',
    imports: ["RelativeTime", "formatRelativeTime", "formatDateTime", "toMillis"],
    details: (
      <p>
        A <C>{"<time>"}</C> element that keeps itself current. The functions take a Date, an ISO
        string or epoch milliseconds: <C>formatRelativeTime</C> says "just now", "3 minutes
        ago", "yesterday", and past a week the date; <C>formatDateTime</C> gives "13 Nov 2026,
        11:00" in the browser's language and time zone; both return <C>""</C> for a value that
        isn't a date, and <C>toMillis</C> gives NaN for one.
      </p>
    ),
    examples: [{ file: "RelativeTimeBasic" }],
    props: [
      { name: "value", type: "Date | string | number | null", description: "The time." },
      { name: "fallback", type: "string", default: '"Never"', description: "Shown without a value." },
    ],
  },
  {
    slug: "slot",
    name: "Slot",
    group: "App",
    summary: "Renders its child with its own props merged in: the asChild pattern.",
    imports: ["Slot", "mergeRefs"],
    details: (
      <p>
        What <C>asChild</C> on <C>Button</C>, <C>AppBarLink</C> and the menu parts is built on:
        classes are merged with <C>cn()</C>, event handlers both run (the child's first), and
        both refs get the node. <C>mergeRefs(...refs)</C> on its own is for a component that
        needs its own ref and the caller's.
      </p>
    ),
    examples: [{ file: "SlotBasic" }],
    props: [{ name: "children", type: "ReactElement", description: "The one element to render." }],
  },

  // ── Hooks & utilities ──────────────────────────────────────────────────────────────
  {
    slug: "use-hide-on-scroll",
    name: "useHideOnScroll",
    group: "Hooks & utilities",
    summary: "Whether a fixed bar should get out of the way while scrolling down on mobile.",
    imports: ["useHideOnScroll"],
    details: (
      <p>
        True while scrolling down on a screen narrower than <C>breakpoint</C>; false after
        scrolling up, near the top of the page, and on wider screens. What <C>TopBar</C> uses.
      </p>
    ),
    examples: [{ file: "UseHideOnScrollBasic" }],
    props: [
      { name: "breakpoint", type: "number", default: "768", description: "Window width (px) from which it is always false." },
      { name: "threshold", type: "number", default: "4", description: "Scroll movements of this many pixels or fewer are ignored." },
    ],
  },
  {
    slug: "use-active-heading",
    name: "useActiveHeading",
    group: "Hooks & utilities",
    summary: "Scroll spy: which section of the page is in view.",
    imports: ["useActiveHeading"],
    details: (
      <p>
        Given heading ids in page order, returns the last one that has scrolled to within{" "}
        <C>offset</C> pixels of the top of the window, or <C>""</C> while the page is still at
        its top. Feed it to a <C>TableOfContents</C>.
      </p>
    ),
    examples: [{ file: "UseActiveHeadingBasic" }],
    props: [
      { name: "ids", type: "string[]", description: "Heading ids, in page order (first argument)." },
      { name: "offset", type: "number", default: "120", description: "Distance (px) from the top of the window at which a heading counts as reached." },
    ],
  },
  {
    slug: "glyph",
    name: "Glyph",
    group: "App",
    summary: "The theme's angular marker shapes, for legends and canvas charts alike.",
    imports: ["Glyph", "GLYPHS"],
    details: (
      <>
        <p>
          Square, hexagon, diamond and parallelogram: angular, like the theme's square corners
          (malxiv's relation graph draws its indicator kinds with them). <C>Glyph</C> draws one as
          a 12px SVG, filled, outlined or dashed.
        </p>
        <p>
          <C>GLYPHS[shape].echarts</C> is the same outline as an ECharts symbol, so a chart and its
          legend agree. Multiply the symbol's size by <C>GLYPHS[shape].scale</C> (the shapes cover
          less of their box than a square) and set <C>symbolKeepAspect: true</C> for the path
          symbols. Keep markers this small solid: dashes don't read below about 16px, except on a
          legend swatch that stands for a dashed outline.
        </p>
      </>
    ),
    examples: [{ file: "GlyphShapes" }],
    props: [
      { name: "shape", type: '"square" | "hexagon" | "diamond" | "parallelogram"', description: "Which one." },
      { name: "fill", type: "string", default: '"currentColor"', description: <><C>"none"</C> for an outline.</> },
      { name: "stroke", type: "string", description: "Outline colour; none by default." },
      { name: "dashed", type: "boolean", default: "false", description: "Dashed outline (with stroke)." },
      { name: "className", type: "string", description: <>Size it with classes (<C>h-5 w-5</C>); 12px by default.</> },
    ],
  },
  {
    slug: "legend",
    name: "Legend",
    group: "App",
    summary: "The key to a chart or graph; entries can hide and show what they stand for.",
    imports: ["Legend", "LegendItem"],
    details: (
      <p>
        A wrapping row of <C>LegendItem</C>s: a swatch (usually a <C>Glyph</C>), a label and a
        count. With <C>onToggle</C> an entry is a toggle button (<C>aria-pressed</C>); a hidden one
        is faded and struck through. Say on the <C>Legend</C> what clicking does, in its{" "}
        <C>aria-label</C>.
      </p>
    ),
    examples: [{ file: "LegendToggle" }],
    props: [
      { name: "swatch", type: "ReactNode", description: "The mark: a Glyph or any 12px swatch." },
      { name: "label", type: "ReactNode", description: "What it stands for." },
      { name: "count", type: "number", description: "How many, after the label." },
      { name: "onToggle", type: "() => void", description: "Makes the entry a toggle." },
      { name: "hidden", type: "boolean", default: "false", description: "Hidden now (with onToggle)." },
      { name: "name", type: "string", description: "The label as text, for the toggle's title, when label isn't a string." },
      className,
    ],
  },
  {
    slug: "chart-theme",
    name: "chartTheme",
    group: "Hooks & utilities",
    summary: "An Apache ECharts theme from the tokens, and colours derived from them.",
    imports: ["chartTheme", "useChartTheme", "withAlpha", "mixColors"],
    details: (
      <p>
        <C>chartTheme()</C> is a plain object (the theme doesn't depend on echarts): the chart
        colours, Lato in the foreground colour, square tooltips on the card ground.{" "}
        <C>useChartTheme()</C> makes it again when the theme switches: use it as the effect
        dependency that re-initialises the chart. <C>withAlpha(colour, a)</C> adds transparency to
        a <C>themeColor</C>; <C>mixColors(colour, background, share)</C> blends to an opaque colour,
        for a pale fill that lines behind it mustn't show through.
      </p>
    ),
    examples: [{ file: "ChartThemeBasic" }],
  },
  {
    slug: "theme-colors",
    name: "themeColor",
    group: "Hooks & utilities",
    summary: "Token colours for code that can't use CSS variables, such as a canvas chart.",
    imports: ["themeColor", "chartColor", "CHART_COLOR_COUNT", "useThemeChange"],
    details: (
      <p>
        <C>themeColor("primary")</C> is the resolved colour of <C>--primary</C> for the theme in
        effect (at <C>{"<html>"}</C>, or a given element). <C>chartColor(i)</C> is categorical
        colour <C>i</C> of <C>CHART_COLOR_COUNT</C>: no red or amber, so the status tones keep
        their meaning. <C>useThemeChange()</C> returns <C>"light"</C> or <C>"dark"</C> and
        re-renders on a switch: use it as an effect dependency to redraw with fresh colours.
      </p>
    ),
    examples: [{ file: "ThemeColorsBasic" }],
  },
  {
    slug: "cn",
    name: "cn",
    group: "Hooks & utilities",
    summary: "Joins class names and resolves Tailwind conflicts.",
    imports: ["cn"],
    details: (
      <p>
        <C>clsx</C> followed by <C>tailwind-merge</C>: falsy values are dropped, and of two
        conflicting Tailwind classes the later one wins. Every component merges its{" "}
        <C>className</C> prop with it.
      </p>
    ),
    examples: [{ file: "CnBasic" }],
  },
];

/**
 * The docs page of every export of the library. A new export without an entry here fails
 * the typecheck (`npm run build` runs it), so nothing goes undocumented.
 */
export const exportPages = {
  ThemeProvider: "theme-provider",
  PageColumn: "page-column",
  TopBar: "top-bar",
  ReadingProgress: "reading-progress",
  NotFoundPage: "not-found-page",
  BarButton: "bar-button",
  barButtonClassName: "bar-button",
  ThemeToggle: "theme-toggle",
  ButtonLink: "button-link",
  ExternalLink: "external-link",
  ExternalIcon: "external-link",
  NavLink: "nav-link",
  TableOfContents: "table-of-contents",
  TypedTitle: "typed-title",
  SectionHeading: "section-heading",
  AccentBlock: "accent-block",
  LinkCard: "link-card",
  Badge: "badge",
  useHideOnScroll: "use-hide-on-scroll",
  useActiveHeading: "use-active-heading",
  cn: "cn",
  AppBar: "app-bar",
  AppBarBrand: "app-bar",
  AppBarLink: "app-bar",
  appBarLinkClassName: "app-bar",
  PageHeader: "page-header",
  Button: "button",
  buttonClassName: "button",
  Slot: "slot",
  mergeRefs: "slot",
  Input: "input",
  Textarea: "input",
  Field: "field",
  Label: "field",
  Checkbox: "field",
  CheckboxField: "field",
  Select: "select",
  Switch: "switch",
  ToggleGroup: "toggle-group",
  ToggleGroupItem: "toggle-group",
  FileDropZone: "file-drop-zone",
  fileMatchesAccept: "file-drop-zone",
  Tabs: "tabs",
  TabsList: "tabs",
  TabsTrigger: "tabs",
  TabsContent: "tabs",
  DropdownMenu: "dropdown-menu",
  DropdownMenuTrigger: "dropdown-menu",
  DropdownMenuContent: "dropdown-menu",
  DropdownMenuItem: "dropdown-menu",
  DropdownMenuLabel: "dropdown-menu",
  DropdownMenuSeparator: "dropdown-menu",
  Tooltip: "tooltip",
  Dialog: "dialog",
  DialogTrigger: "dialog",
  DialogContent: "dialog",
  DialogHeader: "dialog",
  DialogTitle: "dialog",
  DialogDescription: "dialog",
  DialogBody: "dialog",
  DialogFooter: "dialog",
  useDialogClose: "dialog",
  FormDialog: "dialog",
  DialogsProvider: "dialogs",
  useDialogs: "dialogs",
  Toaster: "toaster",
  toast: "toaster",
  Card: "card",
  CardHeader: "card",
  CardTitle: "card",
  CardDescription: "card",
  CardContent: "card",
  CardFooter: "card",
  Tag: "tag",
  Alert: "alert",
  AlertTitle: "alert",
  AlertDescription: "alert",
  EmptyState: "empty-state",
  Spinner: "spinner",
  Skeleton: "skeleton",
  Progress: "progress",
  Separator: "separator",
  Code: "code",
  CodeBlock: "code",
  CopyButton: "code",
  copyText: "code",
  DescriptionList: "description-list",
  Table: "table",
  TableHeader: "table",
  TableBody: "table",
  TableRow: "table",
  TableHead: "table",
  TableCell: "table",
  TableCaption: "table",
  DataTable: "data-table",
  sortRows: "data-table",
  RelativeTime: "relative-time",
  formatRelativeTime: "relative-time",
  formatDateTime: "relative-time",
  toMillis: "relative-time",
  themeColor: "theme-colors",
  chartColor: "theme-colors",
  CHART_COLOR_COUNT: "theme-colors",
  useThemeChange: "theme-colors",
  withAlpha: "chart-theme",
  mixColors: "chart-theme",
  chartTheme: "chart-theme",
  useChartTheme: "chart-theme",
  Glyph: "glyph",
  GLYPHS: "glyph",
  Legend: "legend",
  LegendItem: "legend",
  TypedWordmark: "typed-wordmark",
  SearchInput: "search-input",
  Stat: "stat",
  StatGroup: "stat",
  Pagination: "pagination",
} satisfies Record<keyof typeof lib, string>;

// …and every page it points to must exist (checked when the preview builds).
for (const [name, slug] of Object.entries(exportPages)) {
  if (!pages.some((p) => p.slug === slug)) throw new Error(`${name}: no docs page "${slug}"`);
}

export const groups = [...new Set(pages.map((p) => p.group))];
