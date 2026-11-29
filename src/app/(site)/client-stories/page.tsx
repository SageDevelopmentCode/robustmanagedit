import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { JsonLd } from "@/components/shared/JsonLd";
import { RibbonField } from "@/components/site/RibbonField";
import { ContactSection, CtaBand, HeroCtas } from "@/components/site/sections";
import { Breadcrumbs, Container, Section, SectionHeading } from "@/components/site/ui";
import { clients, testimonials } from "@/content/site";
import { clientStoriesPage as copy, stories } from "@/content/stories";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: copy.seoTitle, description: copy.metaDescription, path: "/client-stories" });

const breadcrumbs = breadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Client stories", path: "/client-stories" },
]);

export default function ClientStoriesPage() {
  return (
    <>
      <JsonLd data={breadcrumbs} />

      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-[#0a0a0a] text-white">
        <RibbonField className="absolute inset-0 -z-10 h-full w-full" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(10,10,10,0.6)_0%,rgba(10,10,10,0.75)_100%)] md:bg-[linear-gradient(90deg,#0a0a0a_0%,rgba(10,10,10,0.88)_40%,rgba(10,10,10,0)_80%)]" />
        <Container className="pb-20 pt-10 lg:pb-28 lg:pt-14">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Client stories" }]} />
          <h1 className="mt-14 max-w-4xl font-display text-5xl font-semibold leading-[1.02] tracking-[-0.035em] sm:text-7xl lg:text-[5rem]">{copy.h1}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-neutral-300 sm:text-xl">{copy.lead}</p>
          <HeroCtas />
        </Container>
      </section>

      {/* CASE STUDIES */}
      <Section tone="white" labelledBy="stories-title">
        <SectionHeading id="stories-title" title={copy.storiesTitle} />
        <ul className="mt-16 grid gap-x-10 gap-y-16 md:grid-cols-2">
          {stories.map((s, i) => (
            <li key={s.slug} className={`flex flex-col border-t-2 pt-8 ${i === 0 ? "border-brand" : "border-black"}`}>
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand">
                {s.industryLabel} · client since {s.since}
              </p>
              <h3 className="mt-3 font-display text-4xl font-semibold tracking-[-0.03em] text-black">
                <Link href={`/client-stories/${s.slug}`} className="inline-flex min-h-11 items-center transition hover:text-brand">
                  {s.client}
                </Link>
              </h3>
              <p className="mt-2 font-display text-xl font-semibold tracking-tight text-black">{s.title}</p>
              <p className="mt-4 text-lg leading-relaxed text-neutral-600">{s.summary}</p>
              <ul className="mt-6 space-y-3">
                {s.outcomes.slice(0, 3).map((o) => (
                  <li key={o} className="flex gap-3 text-neutral-800">
                    <Check className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" /> {o}
                  </li>
                ))}
              </ul>
              <Link href={`/client-stories/${s.slug}`} className="group mt-8 inline-flex min-h-11 items-center gap-2 font-semibold text-brand">
                Read the story<span className="sr-only"> of {s.client}</span> <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* TESTIMONIALS */}
      <Section tone="grey" labelledBy="quotes-title">
        <SectionHeading id="quotes-title" title={copy.quotesTitle} />
        <ul className="mt-16 grid gap-x-10 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <li key={t.org} className="border-t-2 border-black pt-6">
              <figure>
                {t.industry && <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand">{t.industry}</p>}
                <blockquote className="mt-4 text-xl font-semibold leading-snug tracking-tight text-black">&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className="mt-5 text-black">
                  {t.name && (
                    <span className="font-semibold">
                      {t.name}
                      {t.role ? `, ${t.role}` : ""} ·{" "}
                    </span>
                  )}
                  <span className={t.name ? "text-neutral-600" : "font-semibold"}>{t.org}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <div className="mt-20 border-t border-neutral-300 pt-8">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-neutral-600">{copy.clientsLabel}</p>
          <p className="mt-4 font-display text-2xl font-semibold tracking-tight text-black">{clients.join(" · ")}</p>
        </div>
      </Section>

      <CtaBand
        eyebrow={copy.ctaEyebrow}
        title={copy.ctaTitle}
        cta={{ label: "Book my assessment", href: "#contact", help: "Free security assessment" }}
      />

      <ContactSection />
    </>
  );
}
