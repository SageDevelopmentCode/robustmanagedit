/**
 * Robust Managed IT site theme (the V1 "Black & Signal" direction).
 * Every page imports these instead of re-declaring class strings, so the look stays consistent.
 * See .claude/skills/robust-design-system/SKILL.md for when to use each.
 */
import type { ContactFormClasses } from "@/components/shared/ContactForm";
import type { MegaTheme } from "@/components/shared/MegaHeader";
import type { FooterTheme } from "@/components/shared/SiteFooter";

/** Brand hex values, for canvas/SVG code that can't use Tailwind tokens. Keep in sync with globals.css. */
export const BRAND = {
  crimson: "#eb0b45",
  mid: "#ee3045",
  coral: "#f45c43",
  hot: "#ff0b43",
  deep: "#c4093a",
  black: "#0a0a0a",
  panel: "#161616",
  grey: "#f4f4f4",
} as const;

/* Buttons. Radius is always 4px; height ≥ 48px (56px for hero CTAs). */
export const btnPrimary =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-[4px] bg-brand px-6 font-semibold text-white transition hover:bg-brand-deep";
export const btnPrimaryLg = `${btnPrimary} min-h-14 px-7 text-[17px]`;
/** Outline button on black backgrounds (phone, secondary actions). */
export const btnOutlineDark =
  "inline-flex min-h-14 items-center justify-center gap-2 rounded-[4px] border border-white/30 px-7 text-[17px] font-semibold text-white transition hover:border-white";
/** Solid black button on white backgrounds (secondary to btnPrimary). */
export const btnDark =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-[4px] bg-black px-6 font-semibold text-white transition hover:bg-neutral-800";
/** White button on the brand-gradient band. */
export const btnWhite =
  "inline-flex min-h-14 shrink-0 items-center gap-2 rounded-[4px] bg-white px-7 text-[17px] font-semibold text-brand transition hover:bg-neutral-100";

export const headerTheme: MegaTheme = {
  tone: "dark",
  accent: BRAND.crimson,
  bar: "bg-[#0a0a0a] text-white",
  barScrolled: "bg-[#0a0a0a] text-white border-b border-white/10",
  link: "text-neutral-200 hover:text-white",
  linkActive: "text-white",
  panel: "bg-white text-black shadow-2xl",
  itemTitle: "text-black",
  itemBody: "text-neutral-600",
  itemHover: "hover:bg-neutral-100",
  promo: "bg-neutral-100 text-black",
  phone: "text-white hover:text-brand-coral",
  cta: "rounded-[4px] bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-deep",
  icon: "text-white",
  drawer: "bg-[#0a0a0a] text-white",
  drawerLink: "text-white",
  drawerMuted: "text-neutral-400",
  divider: "divide-white/10",
};

export const footerTheme: FooterTheme = {
  root: "bg-black text-white",
  heading: "text-white",
  link: "text-neutral-400 hover:text-white",
  muted: "text-neutral-500",
  divider: "border-white/10",
};

/** Contact form styling on the black contact panel. */
export const contactFormDark: ContactFormClasses = {
  label: "text-sm font-medium text-neutral-300",
  input:
    "w-full rounded-[4px] border border-white/15 bg-[#0a0a0a] px-4 py-3 text-white outline-none transition focus:border-brand focus:ring-1 focus:ring-brand",
  button: btnPrimary,
  hint: "text-sm text-neutral-400",
  form: "[--flash:rgba(235,11,69,0.5)]",
  success: "text-neutral-200",
};
