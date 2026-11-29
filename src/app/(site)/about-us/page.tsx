import { ArrowRight } from "lucide-react";
import { JsonLd } from "@/components/shared/JsonLd";
import { RibbonField } from "@/components/site/RibbonField";
import { ContactSection, CtaBand, HeroCtas, TeamSection } from "@/components/site/sections";
import { btnDark } from "@/components/site/theme";
import { Breadcrumbs, Container, Section, SectionHeading } from "@/components/site/ui";
import { aboutPage as copy, history, mission, values } from "@/content/company";
import { contact, partners } from "@/content/site";
import { aboutPageJsonLd, breadcrumbJsonLd, OG_ABOUT, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: copy.seoTitle, description: copy.metaDescription, path: "/about-us", image: OG_ABOUT });

const jsonLd = [
  aboutPageJsonLd(),
  breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "About us", path: "/about-us" },
  ]),
];

/** Placeholder values render visibly unfinished. */
const isTbd = (s: string) => s.startsWith("[TBD");

export default function AboutPage() {
  return (
    <>
      <JsonLd data={jsonLd} />

      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-[#0a0a0a] text-white">
        <RibbonField className="absolute inset-0 -z-10 h-full w-full" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(10,10,10,0.6)_0%,rgba(10,10,10,0.75)_100%)] md:bg-[linear-gradient(90deg,#0a0a0a_0%,rgba(10,10,10,0.88)_40%,rgba(10,10,10,0)_80%)]" />
        <Container className="pb-20 pt-10 lg:pb-28 lg:pt-14">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About us" }]} />
          <h1 className="mt-14 max-w-4xl font-display text-5xl font-semibold leading-[1.02] tracking-[-0.035em] sm:text-7xl lg:text-[5rem]">{copy.h1}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-neutral-300 sm:text-xl">{copy.lead}</p>
          <HeroCtas />
        </Container>
      </section>

      {/* MISSION */}
      <Section tone="white" id="mission" labelledBy="mission-title" className="scroll-mt-16">
        <div className="grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-14">
          <SectionHeading id="mission-title" title={`${mission.title}.`} />
          <div className="max-w-3xl">
            <p className="font-display text-2xl font-semibold leading-snug tracking-[-0.015em] text-black sm:text-3xl">{mission.lead}</p>
            {mission.paragraphs.map((t) => (
              <p key={t} className="mt-6 text-lg leading-relaxed text-neutral-600">
                {t}
              </p>
            ))}
          </div>
        </div>
      </Section>

      {/* VALUES */}
      <Section tone="black" id="values" labelledBy="values-title" className="scroll-mt-16">
        <SectionHeading id="values-title" tone="black" title={copy.valuesTitle} />
        <ol className="mt-16 grid gap-x-10 gap-y-14 md:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <li key={v.name} className={`border-t-2 pt-6 ${i === 0 ? "border-brand" : "border-white/20"}`}>
              <span className="font-display text-sm font-semibold text-brand-coral">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-white">{v.name}</h3>
              <p className="mt-3 leading-relaxed text-neutral-400">{v.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* HISTORY */}
      <Section tone="white" id="history" labelledBy="history-title" className="scroll-mt-16">
        <SectionHeading id="history-title" title={copy.historyTitle} />
        <ol className="mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          {history.map((h, i) => (
            <li key={h.event} className={`border-t-2 pt-6 ${i === 0 ? "border-brand" : "border-black"}`}>
              {isTbd(h.year) ? (
                <p className="inline-block rounded-[4px] border-2 border-dashed border-neutral-300 px-3 font-display text-2xl font-semibold text-neutral-400">TBD</p>
              ) : (
                <p className="font-display text-3xl font-semibold tracking-tight text-black">{h.year}</p>
              )}
              <p className={`mt-3 leading-relaxed ${isTbd(h.event) ? "text-neutral-400" : "text-neutral-600"}`}>{h.event}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* TEAM */}
      <TeamSection title={copy.teamTitle} />

      {/* OFFICE */}
      <Section tone="white" id="office" labelledBy="office-title">
        <div className="grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-14">
          <SectionHeading id="office-title" title={copy.officeTitle} lead={copy.officeLead} />
          <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            <div className="border-t-2 border-brand pt-5">
              <dt className="text-sm font-semibold uppercase tracking-[0.14em] text-brand">Office</dt>
              <dd className="mt-2 text-lg text-black">
                <a href={contact.mapHref} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
                  {contact.building}, {contact.street}, {contact.city}, {contact.region} {contact.postal}
                </a>
              </dd>
            </div>
            <div className="border-t-2 border-black pt-5">
              <dt className="text-sm font-semibold uppercase tracking-[0.14em] text-brand">Service area</dt>
              <dd className="mt-2 text-lg text-black">{contact.serviceArea}</dd>
            </div>
            <div className="border-t-2 border-black pt-5">
              <dt className="text-sm font-semibold uppercase tracking-[0.14em] text-brand">Hours</dt>
              <dd className="mt-2 text-lg text-black">
                Office {contact.officeHours} · support {contact.supportHours}
              </dd>
            </div>
            <div className="border-t-2 border-black pt-5">
              <dt className="text-sm font-semibold uppercase tracking-[0.14em] text-brand">Partners</dt>
              <dd className="mt-2 text-lg text-black">{partners.filter((p) => p.real).map((p) => p.name).join(" · ")}</dd>
            </div>
          </dl>
        </div>
      </Section>

      {/* CAREERS */}
      <Section tone="white" id="careers" labelledBy="careers-title" pad="pb-24 pt-4 lg:pb-28" className="scroll-mt-16">
        <div className="grid gap-8 border-t border-neutral-200 pt-16 lg:grid-cols-[1fr_2fr] lg:gap-14">
          <SectionHeading id="careers-title" title={copy.careersTitle} />
          <div>
            <p className="max-w-2xl text-lg leading-relaxed text-neutral-600">{copy.careersLead}</p>
            <a href={`${contact.emailHref}?subject=Careers`} className={`mt-8 ${btnDark}`}>
              Email {contact.email} <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </Section>

      <CtaBand eyebrow="Since 1989" title={copy.ctaTitle} cta={{ label: "Book my assessment", href: "#contact", help: "Free security assessment" }} />

      <ContactSection />
    </>
  );
}
