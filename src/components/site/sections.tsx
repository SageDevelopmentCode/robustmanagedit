/**
 * Reusable page sections in the site's design language. Compose pages from these plus the
 * primitives in ui.tsx. Each section owns its own background tone and spacing.
 */
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Phone, Plus } from "lucide-react";
import { ContactForm } from "@/components/shared/ContactForm";
import { serviceBySlug, services, type ServiceSlug } from "@/content/services";
import { industries, type IndustrySlug } from "@/content/industries";
import { howItWorksPage, steps } from "@/content/how-it-works";
import type { Block } from "@/content/blog";
import { contact, engagementModels, team, testimonials } from "@/content/site";
import { stories } from "@/content/stories";
import { btnDark, btnPrimary, btnWhite, contactFormDark } from "./theme";
import { Container, Section, SectionHeading } from "./ui";

/** Full-bleed industry photo tiles linking to each industry page (black section). Pass `ids` to show a subset. */
export function IndustryTiles({ ids, title, lead }: { ids?: IndustrySlug[]; title: string; lead?: string }) {
  const list = ids ? industries.filter((i) => ids.includes(i.slug)) : industries;
  const cols = list.length >= 4 ? "lg:grid-cols-4" : list.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2";
  return (
    <Section tone="black" id="industries">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <h2 className="max-w-2xl font-display text-4xl font-semibold tracking-[-0.025em] sm:text-5xl">{title}</h2>
        {lead && <p className="max-w-md text-lg text-neutral-400">{lead}</p>}
      </div>
      <ul className={`mt-14 grid gap-px bg-white/10 sm:grid-cols-2 ${cols}`}>
        {list.map((ind) => {
          const img = ind.image;
          return (
            <li key={ind.slug} className="bg-[#0a0a0a]">
              <Link href={`/industries/${ind.slug}`} className="group relative isolate flex aspect-[3/4] flex-col justify-end overflow-hidden p-7">
                <Image src={img.src} alt={img.alt} fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="-z-10 object-cover opacity-70 transition duration-700 group-hover:scale-105 group-hover:opacity-90" />
                <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/60 to-black/10" />
                <span className="text-sm font-semibold uppercase tracking-[0.14em] text-neutral-300">{ind.name}</span>
                <span className="mt-3 text-2xl font-semibold leading-tight">{ind.headline}</span>
                <span className="mt-5 h-[3px] w-10 bg-brand transition-all duration-500 group-hover:w-full" aria-hidden="true" />
              </Link>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

/** The 4-step onboarding process (white section), with a link to /how-it-works unless `more` is false. */
export function ProcessSteps({ title = "From first call to fully protected.", more = true }: { title?: string; more?: boolean }) {
  return (
    <Section tone="white" id="process">
      <SectionHeading title={title} />
      <ol className="mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-0">
        {steps.map((p, i) => (
          <li key={p.step} className={`border-t-2 pt-6 lg:pr-8 ${i === 0 ? "border-brand" : "border-neutral-200"}`}>
            <span className={`font-display text-sm font-semibold ${i === 0 ? "text-brand" : "text-neutral-500"}`}>Step {i + 1}</span>
            <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-black">{p.step}</h3>
            <p className="mt-3 leading-relaxed text-neutral-600">{p.body}</p>
          </li>
        ))}
      </ol>
      {more && (
        <Link href="/how-it-works" className="group mt-12 inline-flex min-h-11 items-center gap-2 font-semibold text-brand">
          {howItWorksPage.moreLabel} <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      )}
    </Section>
  );
}

/** On-demand / managed / security engagement cards (white section). */
export function EngagementModels() {
  return (
    <Section tone="white">
      <SectionHeading
        align="center"
        title="Support that fits how you work"
        lead={
          <>
            Call us when you need us, or let us run IT and security for you. Questions? Call{" "}
            <a href={contact.phoneHref} className="whitespace-nowrap font-semibold text-black underline underline-offset-4">
              {contact.phone}
            </a>
            .
          </>
        }
      />
      <div className="mt-16 grid gap-6 lg:grid-cols-3">
        {engagementModels.map((m) => (
          <article
            key={m.id}
            className={`flex flex-col rounded-[6px] border bg-white p-8 ${m.featured ? "border-brand border-t-[6px] shadow-[0_20px_50px_-25px_rgba(0,0,0,0.35)]" : "border-neutral-200"}`}
          >
            <p className={`text-sm font-semibold ${m.featured ? "text-brand" : "text-neutral-500"}`}>{m.kicker}</p>
            <h3 className="mt-2 font-display text-[1.75rem] font-semibold leading-tight tracking-tight text-black">{m.name}</h3>
            <p className="mt-3 text-neutral-600">{m.summary}</p>
            <div className="my-7 h-px bg-neutral-200" />
            <ul className="space-y-3">
              {m.includes.map((x) => (
                <li key={x} className="flex gap-3 text-neutral-800">
                  <Check className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" /> {x}
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-10">
              <a href="#contact" data-help={m.help} className={`w-full ${m.featured ? btnPrimary : btnDark}`}>
                Talk to us for pricing<span className="sr-only"> on {m.name}</span> <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

/** The one brand-gradient band per page, with the white swoosh watermark. */
export function CtaBand({
  eyebrow,
  title,
  cta,
}: {
  eyebrow: string;
  title: string;
  cta: { label: string; href: string; help?: string };
}) {
  return (
    <section aria-label={eyebrow} className="bg-brand-gradient relative overflow-hidden text-white">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/robust-mark.png" alt="" aria-hidden="true" className="mark-white pointer-events-none absolute -right-16 top-1/2 h-[150%] w-auto -translate-y-1/2 opacity-[0.14]" />
      <Container className="relative flex flex-col items-start justify-between gap-8 py-16 lg:flex-row lg:items-center">
        <div>
          <p className="font-semibold text-white/85">{eyebrow}</p>
          <h2 className="mt-2 max-w-3xl font-display text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">{title}</h2>
        </div>
        <a href={cta.href} data-help={cta.help} className={btnWhite}>
          {cta.label} <ArrowRight className="size-5" aria-hidden="true" />
        </a>
      </Container>
    </section>
  );
}

/** Contact block (black). Every page ends with this so `#contact` links work everywhere. */
export function ContactSection({
  title = "Talk to a security engineer.",
  lead = `Book a free assessment, ask a question or tell us what's broken. A real engineer in ${contact.city} will get back to you.`,
  defaultHelp,
}: {
  title?: string;
  lead?: string;
  defaultHelp?: string;
}) {
  return (
    <section id="contact" className="bg-[#0a0a0a] py-24 text-white lg:py-28">
      <Container className="grid gap-14 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <h2 className="font-display text-4xl font-semibold tracking-[-0.025em] sm:text-5xl">{title}</h2>
          <p className="mt-5 max-w-md text-lg text-neutral-400">{lead}</p>
          <dl className="mt-12 space-y-6">
            <div>
              <dt className="text-sm text-neutral-500">Call 24/7</dt>
              <dd>
                <a href={contact.phoneHref} className="inline-flex min-h-11 items-center font-display text-3xl font-semibold hover:text-brand-coral">
                  {contact.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm text-neutral-500">Email</dt>
              <dd>
                <a href={contact.emailHref} className="inline-flex min-h-11 items-center text-lg hover:text-brand-coral">
                  {contact.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm text-neutral-500">Office hours</dt>
              <dd className="text-lg">{contact.officeHours} · support {contact.supportHours}</dd>
            </div>
            <div>
              <dt className="text-sm text-neutral-500">Office</dt>
              <dd>
                <a href={contact.mapHref} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-lg hover:text-brand-coral">
                  {contact.street}, {contact.city}, {contact.region} {contact.postal}
                </a>
              </dd>
            </div>
          </dl>
        </div>
        <div className="rounded-[6px] bg-[#161616] p-7 sm:p-10">
          <ContactForm submitLabel="Send to an engineer" classes={contactFormDark} defaultHelp={defaultHelp} />
        </div>
      </Container>
    </section>
  );
}

/** FAQ accordion (white section). Native <details>, keyboard accessible, one open at a time. */
export function FaqList({ faqs, title = "Questions, answered." }: { faqs: { q: string; a: string }[]; title?: string }) {
  return (
    <Section tone="white" labelledBy="faq-title">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.7fr]">
        <div>
          <h2 id="faq-title" className="font-display text-4xl font-semibold tracking-[-0.025em] text-black sm:text-5xl">
            {title}
          </h2>
          <p className="mt-5 text-lg text-neutral-600">
            Something else? Call{" "}
            <a href={contact.phoneHref} className="whitespace-nowrap font-semibold text-black underline underline-offset-4">
              {contact.phone}
            </a>
            .
          </p>
        </div>
        <div className="border-t-2 border-black">
          {faqs.map((f) => (
            <details key={f.q} name="faq" className="group border-b border-neutral-200">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-xl font-semibold tracking-tight text-black [&::-webkit-details-marker]:hidden">
                {f.q}
                <Plus className="size-6 shrink-0 text-brand transition-transform duration-300 group-open:rotate-45" aria-hidden="true" />
              </summary>
              <p className="max-w-3xl pb-6 pr-10 text-lg leading-relaxed text-neutral-600">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}

/** One client quote, split with a photo (grey section). Links to the client's story when one exists, unless `storyLink` is false. */
export function ProofSplit({ org, note, image, storyLink = true }: { org: string; note?: string; image: { src: string; alt: string }; storyLink?: boolean }) {
  const t = testimonials.find((x) => x.org === org);
  if (!t) return null;
  const story = storyLink ? stories.find((s) => s.testimonialOrg === org) : undefined;
  return (
    <Section tone="grey" label="Client proof">
      <div className="grid overflow-hidden bg-white lg:grid-cols-2">
        <div className="relative min-h-[280px] bg-neutral-200 lg:min-h-[460px]">
          <Image src={image.src} alt={image.alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
        </div>
        <figure className="flex flex-col justify-center p-8 sm:p-14">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand">
            {t.industry}
            {note ? ` · ${note}` : ""}
          </p>
          <blockquote className="mt-6 text-[1.6rem] font-semibold leading-[1.25] tracking-tight text-black sm:text-[2rem]">&ldquo;{t.quote}&rdquo;</blockquote>
          <figcaption className="mt-6 text-black">
            {t.name && <span className="font-semibold">{t.name}{t.role ? `, ${t.role}` : ""} · </span>}
            <span className={t.name ? "text-neutral-600" : "font-semibold"}>{t.org}</span>
          </figcaption>
          {story && (
            <Link href={`/client-stories/${story.slug}`} className="group mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-brand">
              Read the {story.client} story <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          )}
        </figure>
      </div>
    </Section>
  );
}

/** Cards linking to other service pages (white section). */
export function RelatedServices({
  slugs,
  title = "Related services",
  pad = "pb-24 pt-4 lg:pb-28",
}: {
  slugs: ServiceSlug[];
  title?: string;
  /** Default assumes it follows another white section; pass "py-24 lg:py-28" after a dark one. */
  pad?: string;
}) {
  return (
    <Section tone="white" pad={pad} labelledBy="related-title">
      <h2 id="related-title" className="font-display text-3xl font-semibold tracking-[-0.02em] text-black">
        {title}
      </h2>
      <ul className="mt-8 grid gap-px border border-neutral-200 bg-neutral-200 md:grid-cols-3">
        {slugs.map((slug) => {
          const s = serviceBySlug[slug];
          return (
            <li key={slug} className="bg-white">
              <Link href={`/services/${slug}`} className="group flex h-full flex-col p-7 transition hover:bg-neutral-50">
                <span className="font-display text-xl font-semibold tracking-tight text-black">{s.name}</span>
                <span className="mt-2 text-neutral-600">{s.summary}</span>
                <span className="mt-auto inline-flex items-center gap-2 pt-6 font-semibold text-brand">
                  Learn more<span className="sr-only"> about {s.name}</span> <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

/** Hero CTA pair: primary assessment button + phone. */
export function HeroCtas({ help = "Free security assessment", label = "Get a free security assessment" }: { help?: string; label?: string }) {
  return (
    <div className="mt-10 flex flex-col gap-3 sm:flex-row">
      <a href="#contact" data-help={help} className={`${btnPrimary} min-h-14 px-7 text-[17px]`}>
        {label} <ArrowRight className="size-5" aria-hidden="true" />
      </a>
      <a href={contact.phoneHref} className="inline-flex min-h-14 items-center justify-center gap-2 rounded-[4px] border border-white/30 px-7 text-[17px] font-semibold text-white transition hover:border-white">
        <Phone className="size-5" aria-hidden="true" /> {contact.phone}
      </a>
    </div>
  );
}

/** Plain text links to every service page (internal linking from the homepage). Use on black. */
export function ServiceLinkRow() {
  return (
    <nav aria-label="Our services" className="mt-16 border-t border-white/10 pt-8">
      <ul className="flex flex-wrap items-center justify-center gap-x-8 text-[15px]">
        {services.map((s) => (
          <li key={s.slug}>
            <Link href={`/services/${s.slug}`} className="inline-flex min-h-11 items-center font-medium text-neutral-300 underline-offset-4 hover:text-white hover:underline">
              {s.name}
            </Link>
          </li>
        ))}
        <li>
          <Link href="/services" className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-brand-coral hover:text-white">
            All services <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </li>
      </ul>
    </nav>
  );
}

/** Long-form text (blog posts, client stories) from content blocks. White sections only. */
export function ArticleBody({ blocks, className = "" }: { blocks: Block[]; className?: string }) {
  return (
    <div className={`max-w-3xl ${className}`}>
      {blocks.map((b, i) => {
        if (b.type === "h2")
          return (
            <h2 key={i} id={b.id} className="mt-14 scroll-mt-24 font-display text-3xl font-semibold tracking-[-0.02em] text-black first:mt-0">
              {b.text}
            </h2>
          );
        if (b.type === "h3")
          return (
            <h3 key={i} className="mt-10 font-display text-2xl font-semibold tracking-tight text-black first:mt-0">
              {b.text}
            </h3>
          );
        if (b.type === "ul")
          return (
            <ul key={i} className="mt-5 list-disc space-y-3 pl-6 text-lg leading-relaxed text-neutral-700 marker:text-brand">
              {b.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
          );
        return (
          <p key={i} className="mt-5 text-lg leading-relaxed text-neutral-700 first:mt-0">
            {b.text}
          </p>
        );
      })}
    </div>
  );
}

/** The team grid (grey section, id="team"). `more` adds a link to /about-us. */
export function TeamSection({ title, lead, more = false }: { title: string; lead?: string; more?: boolean }) {
  return (
    <Section tone="grey" id="team" className="scroll-mt-16 border-t border-neutral-200">
      <div className="grid gap-14 lg:grid-cols-[1fr_2fr]">
        <div>
          <SectionHeading title={title} lead={lead} />
          {more && (
            <Link href="/about-us" className="group mt-8 inline-flex min-h-11 items-center gap-2 font-semibold text-brand">
              About us <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          )}
        </div>
        <ul className="grid gap-x-10 sm:grid-cols-2">
          {team.map((m) => (
            <li key={m.name} className="border-t border-neutral-300 py-6">
              <p className="font-display text-xl font-semibold text-black">{m.name}</p>
              <p className="text-sm font-semibold text-brand">{m.role}</p>
              <p className="mt-2 text-neutral-600">{m.bio}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
