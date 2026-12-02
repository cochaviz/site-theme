import type { HTMLAttributes, ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import { cn } from "../lib/utils";
import { focusRing } from "../lib/styles";

export interface PageHeaderProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  title: ReactNode;
  /** One or two sentences on what the page is for. */
  description?: ReactNode;
  /** A link to the page this one belongs to, shown above the title. */
  back?: { href: string; label: string };
  /** Render the back link yourself, e.g. with your router's `Link`. */
  renderBackLink?: (args: { href: string; className: string; children: ReactNode }) => ReactNode;
  /** Small facts under the title: a status tag, an id, a time. */
  meta?: ReactNode;
  /** The page's own buttons, on the right (under the title on phones). */
  actions?: ReactNode;
  /** `"page"` (default): the page's `h1`. `"section"`: an `h2` for a part of the page. */
  level?: "page" | "section";
}

/**
 * The title row of a page in an app: the heading, a sentence on what the page is for, the
 * page's actions on the right, and optionally a link back to where it belongs.
 */
export function PageHeader({ title, description, back, renderBackLink, meta, actions, level = "page", className, ...props }: PageHeaderProps) {
  const backClass = cn(
    "inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors hover:text-primary [&_svg]:h-3.5 [&_svg]:w-3.5",
    focusRing,
  );
  const backContent = (
    <>
      <ArrowLeft aria-hidden />
      {back?.label}
    </>
  );
  if (level === "section") {
    // The sites' `.section-heading`, with its rule moved under the whole row, so it runs
    // under the actions too.
    return (
      <div className={cn("mb-4", className)} {...props}>
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2 border-b border-border pb-2">
          <h2 className="section-heading mb-0 border-b-0 pb-0">{title}</h2>
          {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
        </div>
        {meta && <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-muted-foreground">{meta}</div>}
        {description && <p className="mt-2 max-w-prose text-sm leading-relaxed text-muted-foreground">{description}</p>}
      </div>
    );
  }
  return (
    <div className={cn("flex flex-col gap-3 mb-8", className)} {...props}>
      {back &&
        (renderBackLink ? (
          renderBackLink({ href: back.href, className: backClass, children: backContent })
        ) : (
          <a href={back.href} className={backClass}>
            {backContent}
          </a>
        ))}
      <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
        <div className="min-w-0 flex-1 basis-80">
          <h1 className="break-words text-2xl font-bold tracking-tight text-foreground md:text-3xl">{title}</h1>
          {meta && <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-muted-foreground">{meta}</div>}
          {description && <p className="mt-2 max-w-prose text-sm leading-relaxed text-muted-foreground">{description}</p>}
        </div>
        {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
      </div>
    </div>
  );
}
