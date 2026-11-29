import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MegaHeader } from "@/components/shared/MegaHeader";
import { SiteFooter } from "@/components/shared/SiteFooter";
import { UtilityBar } from "@/components/shared/UtilityBar";
import { NotFoundSuggestion, type Route } from "@/components/site/NotFoundSuggestion";
import { RibbonField } from "@/components/site/RibbonField";
import { ContactSection, HeroCtas } from "@/components/site/sections";
import { footerTheme, headerTheme } from "@/components/site/theme";
import { Container, Section } from "@/components/site/ui";
import { posts } from "@/content/blog";
import { industries } from "@/content/industries";
import { services } from "@/content/services";
import { notFoundPage as copy } from "@/content/site";
import { stories } from "@/content/stories";

export const metadata = { title: "Page not found", robots: { index: false, follow: true } };

/** Every real page, for the typo suggestion. */
const routes: Route[] = [
  { label: "Home", href: "/" },
  ...copy.popular.map((p) => ({ label: p.label, href: p.href })),
  ...services.map((s) => ({ label: s.name, href: `/services/${s.slug}` })),
  ...industries.map((i) => ({ label: i.name, href: `/industries/${i.slug}` })),
  ...stories.map((s) => ({ label: s.client, href: `/client-stories/${s.slug}` })),
  ...posts.map((p) => ({ label: p.title, href: `/blog/${p.slug}` })),
];

export default function NotFound() {
  return (
    <>
      <UtilityBar className="bg-black text-neutral-400" alertClassName="text-white hover:text-brand-coral" linkClassName="hover:text-white" />
      <MegaHeader theme={headerTheme} />
      <main id="main">
        {/* HERO */}
        <section className="relative isolate overflow-hidden bg-[#0a0a0a] text-white">
          <RibbonField className="absolute inset-0 -z-10 h-full w-full" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(10,10,10,0.6)_0%,rgba(10,10,10,0.75)_100%)] md:bg-[linear-gradient(90deg,#0a0a0a_0%,rgba(10,10,10,0.88)_40%,rgba(10,10,10,0)_80%)]" />
          <Container className="py-24 lg:py-32">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-coral">{copy.eyebrow}</p>
            <h1 className="mt-4 max-w-3xl font-display text-5xl font-semibold leading-[1.02] tracking-[-0.035em] sm:text-7xl">{copy.h1}</h1>
            <p className="mt-6 max-w-xl text-lg text-neutral-300">{copy.lead}</p>
            <NotFoundSuggestion routes={routes} label={copy.suggestionLabel} />
            <HeroCtas label="Get a free assessment" />
          </Container>
        </section>

        {/* POPULAR PAGES */}
        <Section tone="white" labelledBy="popular-title">
          <h2 id="popular-title" className="font-display text-3xl font-semibold tracking-[-0.02em] text-black">
            {copy.popularTitle}
          </h2>
          <ul className="mt-8 grid gap-px border border-neutral-200 bg-neutral-200 sm:grid-cols-2 lg:grid-cols-3">
            {copy.popular.map((p) => (
              <li key={p.href} className="bg-white">
                <Link href={p.href} className="group flex h-full flex-col p-7 transition hover:bg-neutral-50">
                  <span className="font-display text-xl font-semibold tracking-tight text-black">{p.label}</span>
                  <span className="mt-2 text-neutral-600">{p.body}</span>
                  <span className="mt-auto pt-6">
                    <ArrowRight className="size-5 text-brand transition group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/" className="group mt-8 inline-flex min-h-11 items-center gap-2 font-semibold text-brand">
            {copy.homeLabel} <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </Section>

        <ContactSection />
      </main>
      <SiteFooter theme={footerTheme} />
    </>
  );
}
