import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DefenseRings } from "@/components/site/DefenseRings";
import { RibbonField } from "@/components/site/RibbonField";
import { ContactSection, CtaBand, EngagementModels, HeroCtas } from "@/components/site/sections";
import { Breadcrumbs, Container, Section, SectionHeading } from "@/components/site/ui";
import { JsonLd } from "@/components/shared/JsonLd";
import { pillarsMeta, servicesByPillar, type PillarId } from "@/content/services";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "IT, Security & Compliance Services",
  description:
    "Managed IT and 24/7 help desk, cybersecurity, security monitoring, SIEM, cloud, backup and compliance from one Southern California team. Since 1989.",
  path: "/services",
});

const breadcrumbs = breadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
]);

const PILLARS: PillarId[] = ["protect", "manage", "comply"];

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbs} />
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-[#0a0a0a] text-white">
        <RibbonField className="absolute inset-0 -z-10 h-full w-full" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(10,10,10,0.6)_0%,rgba(10,10,10,0.75)_100%)] md:bg-[linear-gradient(90deg,#0a0a0a_0%,rgba(10,10,10,0.88)_40%,rgba(10,10,10,0)_80%)]" />
        <Container className="pb-20 pt-10 lg:pb-28 lg:pt-14">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Services" }]} />
          <h1 className="mt-14 max-w-4xl font-display text-5xl font-semibold leading-[1.02] tracking-[-0.035em] sm:text-7xl lg:text-[5rem]">
            Everything an IT department and security team do.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-neutral-300 sm:text-xl">
            One accountable partner for managed IT, cybersecurity and compliance, with local engineers in Whittier and 24/7 support.
          </p>
          <HeroCtas />
        </Container>
      </section>

      {/* PILLARS */}
      {PILLARS.map((p, i) => {
        const meta = pillarsMeta[p];
        return (
          <Section key={p} tone="white" pad={i === 0 ? "pb-12 pt-24 lg:pt-28" : "py-12"} labelledBy={`pillar-${p}`}>
            <div className="grid gap-8 border-t-2 border-black pt-8 lg:grid-cols-[1fr_2fr] lg:gap-14">
              <div>
                <p className="font-display text-sm font-semibold text-brand">0{i + 1}</p>
                <h2 id={`pillar-${p}`} className="mt-2 font-display text-5xl font-semibold tracking-[-0.03em] text-black">
                  {meta.name}
                </h2>
                <p className="mt-3 text-lg text-neutral-600">{meta.promise}</p>
              </div>
              <ul className="divide-y divide-neutral-200 border-b border-neutral-200">
                {servicesByPillar(p).map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}`} className="group flex items-start justify-between gap-6 py-6">
                      <span>
                        <span className="block font-display text-2xl font-semibold tracking-tight text-black transition group-hover:text-brand sm:text-3xl">
                          {s.name}
                        </span>
                        <span className="mt-2 block max-w-xl text-neutral-600">{s.summary}</span>
                      </span>
                      <ArrowRight className="mt-2 size-6 shrink-0 text-black transition group-hover:translate-x-1 group-hover:text-brand" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Section>
        );
      })}
      <div className="h-12 bg-white lg:h-16" aria-hidden="true" />

      {/* DEFENSE RINGS */}
      <Section tone="black" labelledBy="rings-title">
        <SectionHeading
          id="rings-title"
          tone="black"
          align="center"
          title="How the services fit together."
          lead="Every layer of your defense, run by one team. Select a layer to see what we do there and jump to the service."
        />
        <div className="mt-16">
          <DefenseRings initialLayer="endpoint" />
        </div>
      </Section>

      <EngagementModels />

      <CtaBand eyebrow="Not sure where to start?" title="A free cyber risk assessment shows you exactly what you need, and what you don't." cta={{ label: "Book my assessment", href: "#contact", help: "Free security assessment" }} />

      <ContactSection />
    </>
  );
}
