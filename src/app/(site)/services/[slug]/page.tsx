import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/shared/JsonLd";
import { DefenseRings } from "@/components/site/DefenseRings";
import { RibbonField } from "@/components/site/RibbonField";
import {
  ContactSection,
  CtaBand,
  FaqList,
  HeroCtas,
  IndustryTiles,
  ProcessSteps,
  ProofSplit,
  RelatedServices,
} from "@/components/site/sections";
import { Breadcrumbs, Container, Eyebrow, Section, SectionHeading } from "@/components/site/ui";
import { pillarsMeta, serviceBySlug, services, type ServiceSlug } from "@/content/services";
import { industryImages } from "@/content/industries";
import { breadcrumbJsonLd, faqJsonLd, ogServiceImage, pageMetadata, serviceJsonLd } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = serviceBySlug[(await params).slug as ServiceSlug];
  if (!s) return {};
  return pageMetadata({ title: s.seoTitle, description: s.metaDescription, path: `/services/${s.slug}`, image: ogServiceImage(s.slug) });
}

export default async function ServicePage({ params }: Props) {
  const s = serviceBySlug[(await params).slug as ServiceSlug];
  if (!s) notFound();
  const pillar = pillarsMeta[s.pillar];

  const jsonLd = [
    serviceJsonLd(s),
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
      { name: s.name, path: `/services/${s.slug}` },
    ]),
    faqJsonLd(s.faqs),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />

      {/* 1. HERO */}
      <section className="relative isolate overflow-hidden bg-[#0a0a0a] text-white">
        <RibbonField className="absolute inset-0 -z-10 h-full w-full" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(10,10,10,0.6)_0%,rgba(10,10,10,0.75)_100%)] md:bg-[linear-gradient(90deg,#0a0a0a_0%,rgba(10,10,10,0.88)_40%,rgba(10,10,10,0)_80%)]" />
        <Container className="pb-20 pt-10 lg:pb-28 lg:pt-14">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: s.name }]} />
          <Eyebrow tone="black" className="mt-14">
            {pillar.name}
          </Eyebrow>
          <h1 className="mt-4 max-w-4xl font-display text-5xl font-semibold leading-[1.02] tracking-[-0.035em] sm:text-7xl lg:text-[5rem]">{s.name}</h1>
          <p className="mt-6 max-w-3xl font-display text-2xl font-semibold leading-snug tracking-[-0.015em] text-white sm:text-3xl">{s.headline}</p>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-neutral-300">{s.intro}</p>
          <HeroCtas help={s.help} label="Get a free assessment" />
        </Container>
      </section>

      {/* Media band */}
      <div className="relative h-56 bg-[#0a0a0a] sm:h-72 lg:h-[360px]">
        <Image src={s.image.src} alt={s.image.alt} fill priority sizes="100vw" className="object-cover opacity-80" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-transparent to-transparent" />
      </div>

      {/* 2. CAPABILITIES */}
      <Section tone="white" labelledBy="included-title">
        <SectionHeading id="included-title" eyebrow="What's included" title={`What you get with ${s.name}.`} />
        <ol className="mt-16 grid gap-x-10 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {s.capabilities.map((c, i) => (
            <li key={c.title} className="border-t-2 border-black pt-6">
              <span className="font-display text-sm font-semibold text-brand">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-black">{c.title}</h3>
              <p className="mt-3 leading-relaxed text-neutral-600">{c.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* 3. WHERE IT FITS */}
      <Section tone="black" labelledBy="fits-title">
        <SectionHeading
          id="fits-title"
          tone="black"
          align="center"
          title="Part of one accountable defense."
          lead={`${s.name} is one layer of the protection we run for you. Select any layer to see how the pieces work together.`}
        />
        <div className="mt-16">
          <DefenseRings initialLayer={s.layer} currentService={s.slug} />
        </div>
      </Section>

      {/* 4. HOW WE DELIVER */}
      <ProcessSteps title="How we get you there." />

      {/* 5. WHO IT'S FOR */}
      <IndustryTiles ids={s.industries} title="Who we protect." lead={`Organizations across Southern California rely on our ${s.name.toLowerCase()} every day.`} />

      {/* 6. PROOF */}
      <ProofSplit org={s.proofOrg} note={s.proofNote} image={industryImages[s.industries[0]]} />

      {/* 7. FAQ */}
      <FaqList faqs={s.faqs} title={`${s.name} questions, answered.`} />

      {/* 8. RELATED */}
      <RelatedServices slugs={s.related} />

      {/* 9. BRAND BAND */}
      <CtaBand eyebrow={s.name} title={`Talk to an engineer about ${s.name.toLowerCase()}. It starts with a free assessment.`} cta={{ label: "Book my assessment", href: "#contact", help: s.help }} />

      {/* 10. CONTACT */}
      <ContactSection title={`Get started with ${s.name}.`} defaultHelp={s.help} />
    </>
  );
}
