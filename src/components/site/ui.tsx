/**
 * Layout primitives for every page. Section rhythm, container width and heading scale live
 * here so pages never hand-roll them. See the design-system skill for usage rules.
 */
import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";

export type Tone = "black" | "white" | "grey";

const TONE: Record<Tone, string> = {
  black: "bg-[#0a0a0a] text-white",
  white: "bg-white text-neutral-900",
  grey: "bg-[#f4f4f4] text-neutral-900",
};

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-[1440px] px-5 lg:px-10 ${className}`}>{children}</div>;
}

/** A full-width band. Default vertical rhythm is py-28; pass `pad` to override (e.g. "pb-28 pt-8"). */
export function Section({
  tone = "white",
  id,
  children,
  className = "",
  pad = "py-24 lg:py-28",
  label,
  labelledBy,
}: {
  tone?: Tone;
  id?: string;
  children: ReactNode;
  className?: string;
  pad?: string;
  label?: string;
  labelledBy?: string;
}) {
  return (
    <section id={id} aria-label={label} aria-labelledby={labelledBy} className={`${TONE[tone]} ${pad} ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}

/** Small label above a heading. Crimson on light, coral on dark. Use sparingly: only when it carries information. */
export function Eyebrow({ children, tone = "white", className = "" }: { children: ReactNode; tone?: Tone; className?: string }) {
  return (
    <p className={`text-sm font-semibold uppercase tracking-[0.14em] ${tone === "black" ? "text-brand-coral" : "text-brand"} ${className}`}>
      {children}
    </p>
  );
}

/** Section H2 + optional eyebrow and lead. The only H2 style on the site. */
export function SectionHeading({
  title,
  lead,
  eyebrow,
  tone = "white",
  align = "left",
  id,
  className = "",
}: {
  title: ReactNode;
  lead?: ReactNode;
  eyebrow?: ReactNode;
  tone?: Tone;
  align?: "left" | "center";
  id?: string;
  className?: string;
}) {
  const dark = tone === "black";
  return (
    <div className={`${align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"} ${className}`}>
      {eyebrow && <Eyebrow tone={tone} className="mb-4">{eyebrow}</Eyebrow>}
      <h2 id={id} className={`font-display text-4xl font-semibold tracking-[-0.025em] sm:text-5xl ${dark ? "text-white" : "text-black"}`}>
        {title}
      </h2>
      {lead && <p className={`mt-5 text-lg ${dark ? "text-neutral-400" : "text-neutral-600"}`}>{lead}</p>}
    </div>
  );
}

export function Breadcrumbs({ items, tone = "black" }: { items: { label: string; href?: string }[]; tone?: Tone }) {
  const dark = tone === "black";
  return (
    <nav aria-label="Breadcrumb">
      <ol className={`flex flex-wrap items-center gap-1.5 text-sm ${dark ? "text-neutral-400" : "text-neutral-500"}`}>
        {items.map((it, i) => (
          <li key={it.label} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight className="size-3.5" aria-hidden="true" />}
            {it.href ? (
              <Link href={it.href} className={`inline-flex min-h-11 items-center ${dark ? "hover:text-white" : "hover:text-black"}`}>
                {it.label}
              </Link>
            ) : (
              <span aria-current="page" className={dark ? "text-white" : "text-black"}>
                {it.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
