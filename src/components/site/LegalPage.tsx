/** Layout for policy pages (privacy, terms, accessibility): short black hero, long-form text, contact block. */
import { JsonLd } from "@/components/shared/JsonLd";
import type { LegalDoc } from "@/content/legal";
import { breadcrumbJsonLd } from "@/lib/seo";
import { ArticleBody, ContactSection } from "./sections";
import { Breadcrumbs, Container, Section } from "./ui";

export function LegalPage({ doc }: { doc: LegalDoc }) {
  const tbd = doc.updated.startsWith("[TBD");
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: doc.label, path: `/${doc.slug}` },
        ])}
      />
      <section className="bg-[#0a0a0a] text-white">
        <Container className="pb-16 pt-10 lg:pb-20 lg:pt-14">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: doc.label }]} />
          <h1 className="mt-14 max-w-4xl font-display text-5xl font-semibold leading-[1.02] tracking-[-0.035em] sm:text-6xl">{doc.h1}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-neutral-300">{doc.intro}</p>
          <p className="mt-8 text-sm text-neutral-400">
            Last updated:{" "}
            {tbd ? <span className="rounded-[4px] border border-dashed border-white/30 px-2 py-0.5 text-neutral-300">{doc.updated}</span> : <span className="text-white">{doc.updated}</span>}
          </p>
        </Container>
      </section>
      <Section tone="white" label={doc.h1}>
        <ArticleBody blocks={doc.blocks} />
      </Section>
      <ContactSection title="Questions? Talk to us." />
    </>
  );
}
