import { Check } from "lucide-react";
import { JsonLd } from "@/components/shared/JsonLd";
import { RibbonField } from "@/components/site/RibbonField";
import { ContactSection, CtaBand, EngagementModels, FaqList, HeroCtas, ProofSplit } from "@/components/site/sections";
import { Breadcrumbs, Container, Section, SectionHeading } from "@/components/site/ui";
import { howItWorksPage as copy, lifecycle, steps } from "@/content/how-it-works";
import { faq, images } from "@/content/site";
import { breadcrumbJsonLd, faqJsonLd, OG_HOW_IT_WORKS, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: copy.seoTitle, description: copy.metaDescription, path: "/how-it-works", image: OG_HOW_IT_WORKS });

const jsonLd = [
  breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "How it works", path: "/how-it-works" },
  ]),
  faqJsonLd(faq),
];

export default function HowItWorksPage() {
  return (
    <>
      <JsonLd data={jsonLd} />

      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-[#0a0a0a] text-white">
        <RibbonField className="absolute inset-0 -z-10 h-full w-full" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(10,10,10,0.6)_0%,rgba(10,10,10,0.75)_100%)] md:bg-[linear-gradient(90deg,#0a0a0a_0%,rgba(10,10,10,0.88)_40%,rgba(10,10,10,0)_80%)]" />
        <Container className="pb-20 pt-10 lg:pb-28 lg:pt-14">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "How it works" }]} />
          <h1 className="mt-14 max-w-4xl font-display text-5xl font-semibold leading-[1.02] tracking-[-0.035em] sm:text-7xl lg:text-[5rem]">{copy.h1}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-neutral-300 sm:text-xl">{copy.lead}</p>
          <HeroCtas />
        </Container>
      </section>

      {/* STEPS IN DETAIL */}
      <Section tone="white" labelledBy="steps-title">
        <SectionHeading id="steps-title" title={copy.stepsTitle} />
        <ol className="mt-16 space-y-16">
          {steps.map((s, i) => (
            <li
              key={s.id}
              id={s.id}
              className={`grid scroll-mt-28 gap-8 border-t-2 pt-8 lg:grid-cols-[1fr_2fr] lg:gap-14 ${i === 0 ? "border-brand" : "border-black"}`}
            >
              <div>
                <p className={`font-display text-sm font-semibold ${i === 0 ? "text-brand" : "text-neutral-500"}`}>Step {i + 1}</p>
                <h3 className="mt-2 font-display text-4xl font-semibold tracking-[-0.03em] text-black sm:text-5xl">{s.step}</h3>
                <p className="mt-3 text-lg text-neutral-600">{s.tagline}</p>
              </div>
              <div>
                <p className="max-w-2xl text-lg leading-relaxed text-neutral-600">{s.body}</p>
                <ul className="mt-6 space-y-3">
                  {s.details.map((d) => (
                    <li key={d} className="flex gap-3 text-neutral-800">
                      <Check className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" /> {d}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {/* THE CYCLE */}
      <Section tone="black" labelledBy="cycle-title">
        <SectionHeading id="cycle-title" tone="black" title={copy.cycleTitle} lead={copy.cycleLead} />
        <ol className="mt-16 grid gap-x-10 gap-y-14 md:grid-cols-2 lg:grid-cols-5 lg:gap-x-8">
          {lifecycle.map((c, i) => (
            <li key={c.id} className={`border-t-2 pt-6 ${i === 0 ? "border-brand" : "border-white/20"}`}>
              <span className="font-display text-sm font-semibold text-brand-coral">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-white">{c.name}</h3>
              <p className="mt-3 leading-relaxed text-neutral-400">{c.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <EngagementModels />

      <ProofSplit org="Spiritt" note="Client since 2006" image={images.meeting} />

      <FaqList faqs={faq} title={copy.faqTitle} />

      <CtaBand eyebrow="Free assessment" title={copy.ctaTitle} cta={{ label: "Book my assessment", href: "#contact", help: "Free security assessment" }} />

      <ContactSection defaultHelp="Free security assessment" />
    </>
  );
}
