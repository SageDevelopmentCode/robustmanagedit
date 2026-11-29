import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { JsonLd } from "@/components/shared/JsonLd";
import { RibbonField } from "@/components/site/RibbonField";
import { ArticleBody, ContactSection, CtaBand, HeroCtas, ProofSplit, RelatedServices } from "@/components/site/sections";
import { Breadcrumbs, Container, Eyebrow, Section, SectionHeading } from "@/components/site/ui";
import { audienceInSentence, industryBySlug } from "@/content/industries";
import { images } from "@/content/site";
import { clientStoriesPage, stories, storyBySlug } from "@/content/stories";
import { breadcrumbJsonLd, caseStudyJsonLd, ogStoryImage, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return stories.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = storyBySlug[(await params).slug];
  if (!s) return {};
  return pageMetadata({ title: s.seoTitle, description: s.metaDescription, path: `/client-stories/${s.slug}`, image: ogStoryImage(s.slug), type: "article" });
}

export default async function StoryPage({ params }: Props) {
  const s = storyBySlug[(await params).slug];
  if (!s) notFound();
  const ind = industryBySlug[s.industry];

  const jsonLd = [
    caseStudyJsonLd(s),
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Client stories", path: "/client-stories" },
      { name: s.client, path: `/client-stories/${s.slug}` },
    ]),
  ];
  const blocks = s.sections.flatMap((sec) => [{ type: "h2" as const, text: sec.heading }, ...sec.paragraphs.map((text) => ({ type: "p" as const, text }))]);

  return (
    <>
      <JsonLd data={jsonLd} />

      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-[#0a0a0a] text-white">
        <RibbonField className="absolute inset-0 -z-10 h-full w-full" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(10,10,10,0.6)_0%,rgba(10,10,10,0.75)_100%)] md:bg-[linear-gradient(90deg,#0a0a0a_0%,rgba(10,10,10,0.88)_40%,rgba(10,10,10,0)_80%)]" />
        <Container className="pb-20 pt-10 lg:pb-28 lg:pt-14">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Client stories", href: "/client-stories" }, { label: s.client }]} />
          <Eyebrow tone="black" className="mt-14">
            {s.industryLabel} · client since {s.since}
          </Eyebrow>
          <h1 className="mt-4 max-w-4xl font-display text-5xl font-semibold leading-[1.02] tracking-[-0.035em] sm:text-7xl lg:text-[5rem]">{s.client}</h1>
          <p className="mt-6 max-w-3xl font-display text-2xl font-semibold leading-snug tracking-[-0.015em] text-white sm:text-3xl">{s.title}</p>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-neutral-300">{s.summary}</p>
          <HeroCtas help={ind.help} label="Get a free assessment" />
        </Container>
      </section>

      {/* AT A GLANCE */}
      <Section tone="black" labelledBy="glance-title" className="border-t border-white/10">
        <div className="grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-14">
          <div>
            <SectionHeading id="glance-title" tone="black" title="At a glance." />
            <Link href={`/industries/${ind.slug}`} className="mt-8 inline-flex min-h-11 items-center gap-2 font-semibold text-brand-coral hover:text-white">
              IT for {audienceInSentence(ind)} <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid gap-12 md:grid-cols-2">
            <dl className="space-y-6">
              {s.facts.map((f) => (
                <div key={f.label} className="border-t border-white/15 pt-4">
                  <dt className="text-sm text-neutral-400">{f.label}</dt>
                  <dd className="mt-1 text-lg text-white">{f.value}</dd>
                </div>
              ))}
            </dl>
            <div>
              <h3 className="border-t-2 border-brand pt-4 font-display text-2xl font-semibold tracking-tight text-white">Outcomes</h3>
              <ul className="mt-5 space-y-4">
                {s.outcomes.map((o) => (
                  <li key={o} className="flex gap-3 text-neutral-300">
                    <Check className="mt-0.5 size-5 shrink-0 text-brand-coral" aria-hidden="true" /> {o}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* THE STORY */}
      <Section tone="white" label="The story">
        <ArticleBody blocks={blocks} />
      </Section>

      {/* TIMELINE */}
      <Section tone="white" labelledBy="timeline-title" pad="pb-24 pt-4 lg:pb-28">
        <div className="border-t border-neutral-200 pt-16">
          <SectionHeading id="timeline-title" title="The relationship, year by year." />
          <ol className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {s.timeline.map((t, i) => (
              <li key={t.year} className={`border-t-2 pt-6 ${i === 0 ? "border-brand" : "border-black"}`}>
                <p className="font-display text-2xl font-semibold tracking-tight text-black">{t.year}</p>
                <p className="mt-3 leading-relaxed text-neutral-600">{t.event}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* PROOF */}
      <ProofSplit org={s.testimonialOrg} note={`Client since ${s.since}`} image={images.networkTech} storyLink={false} />

      {/* SERVICES */}
      <RelatedServices slugs={s.services} title="Services in this story" pad="py-24 lg:py-28" />

      <CtaBand eyebrow={clientStoriesPage.ctaEyebrow} title={clientStoriesPage.ctaTitle} cta={{ label: "Book my assessment", href: "#contact", help: ind.help }} />

      <ContactSection defaultHelp={ind.help} />
    </>
  );
}
