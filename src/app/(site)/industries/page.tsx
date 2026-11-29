import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { JsonLd } from "@/components/shared/JsonLd";
import { RibbonField } from "@/components/site/RibbonField";
import { ContactSection, CtaBand, HeroCtas, IndustryTiles } from "@/components/site/sections";
import { Breadcrumbs, Container, Section, SectionHeading } from "@/components/site/ui";
import { industries, industriesOverview as copy } from "@/content/industries";
import { serviceBySlug } from "@/content/services";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: copy.seoTitle, description: copy.metaDescription, path: "/industries" });

const breadcrumbs = breadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Industries", path: "/industries" },
]);

export default function IndustriesPage() {
  return (
    <>
      <JsonLd data={breadcrumbs} />

      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-[#0a0a0a] text-white">
        <RibbonField className="absolute inset-0 -z-10 h-full w-full" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(10,10,10,0.6)_0%,rgba(10,10,10,0.75)_100%)] md:bg-[linear-gradient(90deg,#0a0a0a_0%,rgba(10,10,10,0.88)_40%,rgba(10,10,10,0)_80%)]" />
        <Container className="pb-20 pt-10 lg:pb-28 lg:pt-14">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Industries" }]} />
          <h1 className="mt-14 max-w-4xl font-display text-5xl font-semibold leading-[1.02] tracking-[-0.035em] sm:text-7xl lg:text-[5rem]">{copy.h1}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-neutral-300 sm:text-xl">{copy.lead}</p>
          <HeroCtas />
        </Container>
      </section>

      {/* TILES */}
      <IndustryTiles title={copy.tilesTitle} lead={copy.tilesLead} />

      {/* ROWS */}
      <Section tone="white" labelledBy="rows-title">
        <SectionHeading id="rows-title" title={copy.rowsTitle} />
        <div className="mt-16 space-y-16">
          {industries.map((ind, i) => (
            <article key={ind.slug} aria-labelledby={`row-${ind.slug}`} className="grid gap-8 border-t-2 border-black pt-8 lg:grid-cols-[1fr_2fr] lg:gap-14">
              <div>
                <p className="font-display text-sm font-semibold text-brand">{String(i + 1).padStart(2, "0")}</p>
                <h3 id={`row-${ind.slug}`} className="mt-2 font-display text-4xl font-semibold tracking-[-0.03em] text-black sm:text-5xl">
                  <Link href={`/industries/${ind.slug}`} className="inline-flex min-h-11 items-center transition hover:text-brand">
                    {ind.name}
                  </Link>
                </h3>
                <p className="mt-3 text-lg text-neutral-600">{ind.headline}</p>
              </div>
              <div>
                <p className="max-w-2xl text-lg leading-relaxed text-neutral-600">{ind.intro}</p>
                <dl className="mt-6 grid gap-6 sm:grid-cols-2">
                  <div>
                    <dt className="text-sm font-semibold uppercase tracking-[0.14em] text-brand">Compliance focus</dt>
                    <dd className="mt-2 text-neutral-800">{ind.compliance.map((c) => c.title).join(" · ")}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-semibold uppercase tracking-[0.14em] text-brand">Services that apply</dt>
                    <dd className="mt-1">
                      <ul>
                        {ind.services.map((slug) => (
                          <li key={slug}>
                            <Link href={`/services/${slug}`} className="inline-flex min-h-11 items-center text-neutral-800 underline-offset-4 hover:text-black hover:underline lg:min-h-9">
                              {serviceBySlug[slug].name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                </dl>
                <Link href={`/industries/${ind.slug}`} className="group mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-brand">
                  Explore {ind.name} <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <CtaBand
        eyebrow="Not sure where to start?"
        title="A free cyber risk assessment shows you what your industry requires, and where you stand."
        cta={{ label: "Book my assessment", href: "#contact", help: "Free security assessment" }}
      />

      <ContactSection />
    </>
  );
}
