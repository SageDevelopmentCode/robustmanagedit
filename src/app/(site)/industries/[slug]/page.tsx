import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { JsonLd } from "@/components/shared/JsonLd";
import { RibbonField } from "@/components/site/RibbonField";
import { ContactSection, CtaBand, FaqList, HeroCtas, ProofSplit, RelatedServices } from "@/components/site/sections";
import { Breadcrumbs, Container, Eyebrow, Section, SectionHeading } from "@/components/site/ui";
import { audienceInSentence, industries, industryBySlug, type IndustrySlug } from "@/content/industries";
import { breadcrumbJsonLd, faqJsonLd, industryServiceJsonLd, ogIndustryImage, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const ind = industryBySlug[(await params).slug as IndustrySlug];
  if (!ind) return {};
  return pageMetadata({ title: ind.seoTitle, description: ind.metaDescription, path: `/industries/${ind.slug}`, image: ogIndustryImage(ind.slug) });
}

export default async function IndustryPage({ params }: Props) {
  const ind = industryBySlug[(await params).slug as IndustrySlug];
  if (!ind) notFound();
  const who = audienceInSentence(ind);

  const jsonLd = [
    industryServiceJsonLd(ind),
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Industries", path: "/industries" },
      { name: ind.name, path: `/industries/${ind.slug}` },
    ]),
    faqJsonLd(ind.faqs),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />

      {/* 1. HERO */}
      <section className="relative isolate overflow-hidden bg-[#0a0a0a] text-white">
        <RibbonField className="absolute inset-0 -z-10 h-full w-full" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(10,10,10,0.6)_0%,rgba(10,10,10,0.75)_100%)] md:bg-[linear-gradient(90deg,#0a0a0a_0%,rgba(10,10,10,0.88)_40%,rgba(10,10,10,0)_80%)]" />
        <Container className="pb-20 pt-10 lg:pb-28 lg:pt-14">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Industries", href: "/industries" }, { label: ind.name }]} />
          <Eyebrow tone="black" className="mt-14">
            {ind.name}
          </Eyebrow>
          <h1 className="mt-4 max-w-4xl font-display text-5xl font-semibold leading-[1.02] tracking-[-0.035em] sm:text-7xl lg:text-[5rem]">{ind.h1}</h1>
          <p className="mt-6 max-w-3xl font-display text-2xl font-semibold leading-snug tracking-[-0.015em] text-white sm:text-3xl">{ind.headline}</p>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-neutral-300">{ind.intro}</p>
          <HeroCtas help={ind.help} label="Get a free assessment" />
        </Container>
      </section>

      {/* Media band */}
      <div className="relative h-56 bg-[#0a0a0a] sm:h-72 lg:h-[360px]">
        <Image src={ind.image.src} alt={ind.image.alt} fill priority sizes="100vw" className="object-cover opacity-80" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-transparent to-transparent" />
      </div>

      {/* 2. RISKS */}
      <Section tone="white" labelledBy="risks-title">
        <div className="grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-14">
          <SectionHeading id="risks-title" eyebrow="The risks" title={`What attackers want from ${who}.`} />
          <ul className="grid gap-x-10 gap-y-12 md:grid-cols-2">
            {ind.risks.map((r, i) => (
              <li key={r.title} className={`border-t-2 pt-6 ${i === 0 ? "border-brand" : "border-black"}`}>
                <h3 className="font-display text-2xl font-semibold tracking-tight text-black">{r.title}</h3>
                <p className="mt-3 leading-relaxed text-neutral-600">{r.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* 3. HOW WE PROTECT */}
      <Section tone="black" labelledBy="protect-title">
        <SectionHeading id="protect-title" tone="black" eyebrow="How we protect" title={`Protection built for ${who}.`} />
        <ol className="mt-16 grid gap-x-10 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {ind.capabilities.map((c, i) => (
            <li key={c.title} className={`border-t-2 pt-6 ${i === 0 ? "border-brand" : "border-white/20"}`}>
              <span className="font-display text-sm font-semibold text-brand-coral">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-white">{c.title}</h3>
              <p className="mt-3 leading-relaxed text-neutral-400">{c.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* 4. SERVICES THAT APPLY */}
      <RelatedServices slugs={ind.services} title={`Services for ${who}`} pad="py-24 lg:py-28" />

      {/* 5. COMPLIANCE FOCUS */}
      <Section tone="black" labelledBy="compliance-title">
        <div className="grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-14">
          <div>
            <SectionHeading id="compliance-title" tone="black" eyebrow="Compliance focus" title="The rules you answer to, handled." />
            <Link href="/services/compliance" className="mt-8 inline-flex min-h-11 items-center gap-2 font-semibold text-brand-coral hover:text-white">
              Compliance Assistance <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <div>
            <ul>
              {ind.compliance.map((c, i) => (
                <li key={c.title} className={`py-7 ${i === 0 ? "border-t-2 border-brand" : "border-t border-white/15"}`}>
                  <h3 className="font-display text-2xl font-semibold tracking-tight text-white">{c.title}</h3>
                  <p className="mt-3 max-w-2xl leading-relaxed text-neutral-400">{c.body}</p>
                </li>
              ))}
            </ul>
            {ind.complianceTbd && (
              <p className="mt-2 rounded-[4px] border-2 border-dashed border-white/25 px-4 py-3 text-sm text-neutral-400">{ind.complianceTbd}</p>
            )}
          </div>
        </div>
      </Section>

      {/* 6. PROOF */}
      <ProofSplit org={ind.proofOrg} note={ind.proofNote} image={ind.proofImage} />

      {/* 7. FAQ */}
      <FaqList faqs={ind.faqs} title={`${ind.name} IT questions, answered.`} />

      {/* 8. BRAND BAND */}
      <CtaBand eyebrow={ind.name} title={`Talk to an engineer who works with ${who}. It starts with a free assessment.`} cta={{ label: "Book my assessment", href: "#contact", help: ind.help }} />

      {/* 9. CONTACT */}
      <ContactSection title={`Protect your ${ind.orgNoun}. Talk to us.`} defaultHelp={ind.help} />
    </>
  );
}
