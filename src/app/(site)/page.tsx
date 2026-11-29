import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CountUp } from "@/components/shared/CountUp";
import { DefenseRings } from "@/components/site/DefenseRings";
import { RibbonField } from "@/components/site/RibbonField";
import { ContactSection, CtaBand, EngagementModels, HeroCtas, IndustryTiles, ProcessSteps, ServiceLinkRow, TeamSection } from "@/components/site/sections";
import { StoryCarousel } from "@/components/site/StoryCarousel";
import { Container, Section, SectionHeading } from "@/components/site/ui";
import { brand, contact, guide, news, stats } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Robust Managed IT | Managed IT & Cybersecurity, Whittier CA",
  absoluteTitle: true,
  description:
    "Managed IT, 24/7 help desk and cybersecurity for SoCal manufacturers, non-profits, medical and financial firms. Local engineers in Whittier since 1989.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-[#0a0a0a] text-white">
        <RibbonField className="absolute inset-0 -z-10 h-full w-full" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(10,10,10,0.55)_0%,rgba(10,10,10,0.7)_100%)] md:bg-[linear-gradient(90deg,#0a0a0a_0%,rgba(10,10,10,0.85)_35%,rgba(10,10,10,0)_75%)]" />
        <Container className="pb-14 pt-20 lg:pt-28">
          <h1 className="max-w-4xl font-display text-[2.9rem] font-semibold leading-[1.02] tracking-[-0.035em] sm:text-7xl lg:text-[5.4rem]">
            We stop breaches before they stop your business.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-neutral-300 sm:text-xl">
            Managed security and IT for Southern California manufacturers, non-profits, medical practices and financial firms. Local engineers in {contact.city} since {brand.founded}, on call 24/7.
          </p>
          <HeroCtas />
          <ul className="mt-24 grid border-t border-white/15 md:grid-cols-3">
            {news.slice(0, 3).map((n, i) => (
              <li key={n.title} className={`border-white/15 ${i > 0 ? "border-t md:border-l md:border-t-0" : ""}`}>
                <a href={n.href} data-help={n.help} className={`group block py-6 ${i > 0 ? "md:px-8" : "md:pr-8"}`}>
                  <span className="text-sm font-semibold text-brand-coral">{n.kicker}</span>
                  <span className="mt-2 block text-[17px] font-semibold leading-snug text-white">
                    {n.title} <ArrowRight className="inline size-4 align-[-2px] transition group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* DEFENSE RINGS */}
      <Section tone="black" id="services" pad="pb-28 pt-8">
        <SectionHeading
          tone="black"
          align="center"
          title="Every layer of your defense. One accountable team."
          lead="We secure and manage the whole stack, from the laptop on your front desk to the audit on your calendar. Select a layer to see what we do there."
        />
        <div className="mt-16">
          <DefenseRings />
        </div>
        <ServiceLinkRow />
      </Section>

      <EngagementModels />

      {/* STATS */}
      <Section tone="white" labelledBy="stats-title" className="border-t border-neutral-200" pad="pb-28 pt-24">
        <SectionHeading id="stats-title" title="Decades of keeping SoCal organizations running." />
        <dl className="mt-16 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label} className="border-t-2 border-black pt-6">
              <dt className="sr-only">{s.label}</dt>
              <dd className="flex items-baseline gap-2 font-display font-semibold tracking-[-0.04em] text-black">
                {s.real ? (
                  <CountUp value={s.value} className="text-7xl sm:text-8xl" />
                ) : (
                  <span className="rounded-[4px] border-2 border-dashed border-neutral-300 px-3 text-6xl text-neutral-300 sm:text-7xl">TBD</span>
                )}
                {s.suffix && <span className="text-3xl text-brand">{s.suffix}</span>}
              </dd>
              <dd className={`mt-4 max-w-xs ${s.real ? "text-neutral-700" : "font-mono text-sm text-neutral-500"}`}>{s.label}</dd>
            </div>
          ))}
        </dl>
      </Section>

      {/* STORIES */}
      <Section tone="white" id="results" label="Client stories" pad="pb-28">
        <StoryCarousel />
        <Link href="/client-stories" className="group mt-8 inline-flex min-h-11 items-center gap-2 font-semibold text-brand">
          All client stories <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </Section>

      <IndustryTiles
        title="Built for organizations that can't afford downtime."
        lead="Each industry is attacked differently. We secure yours for the threats and regulations it actually faces."
      />

      <ProcessSteps />

      {/* TEAM */}
      <TeamSection title="Engineers you can call by name." lead={brand.mission} more />

      <CtaBand eyebrow="Free guide" title={guide.title} cta={{ label: "Get my free copy", href: "#contact", help: "Free guide: 16 Questions" }} />

      <ContactSection />
    </>
  );
}
