import Link from "next/link";
import { ArrowRight, Rss } from "lucide-react";
import { JsonLd } from "@/components/shared/JsonLd";
import { RibbonField } from "@/components/site/RibbonField";
import { ContactSection, CtaBand, HeroCtas } from "@/components/site/sections";
import { Breadcrumbs, Container, Section, SectionHeading } from "@/components/site/ui";
import { authorRole, blogPage as copy, formatDate, posts } from "@/content/blog";
import { BLOG_FEED, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: copy.seoTitle, description: copy.metaDescription, path: "/blog", rss: true });

const breadcrumbs = breadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Blog", path: "/blog" },
]);

export default function BlogPage() {
  return (
    <>
      <JsonLd data={breadcrumbs} />

      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-[#0a0a0a] text-white">
        <RibbonField className="absolute inset-0 -z-10 h-full w-full" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(10,10,10,0.6)_0%,rgba(10,10,10,0.75)_100%)] md:bg-[linear-gradient(90deg,#0a0a0a_0%,rgba(10,10,10,0.88)_40%,rgba(10,10,10,0)_80%)]" />
        <Container className="pb-20 pt-10 lg:pb-28 lg:pt-14">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Blog" }]} />
          <h1 className="mt-14 max-w-4xl font-display text-5xl font-semibold leading-[1.02] tracking-[-0.035em] sm:text-7xl lg:text-[5rem]">{copy.h1}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-neutral-300 sm:text-xl">{copy.lead}</p>
          <HeroCtas />
        </Container>
      </section>

      {/* POSTS */}
      <Section tone="white" labelledBy="posts-title">
        <SectionHeading id="posts-title" title={copy.listTitle} />
        <ol className="mt-16 space-y-14">
          {posts.map((p, i) => (
            <li key={p.slug} className={`grid gap-6 border-t-2 pt-8 lg:grid-cols-[1fr_2fr] lg:gap-14 ${i === 0 ? "border-brand" : "border-black"}`}>
              <div>
                <time dateTime={p.date} className="font-display text-sm font-semibold text-brand">
                  {formatDate(p.date)}
                </time>
                <p className="mt-2 text-neutral-600">
                  {p.author}
                  {authorRole(p.author) ? `, ${authorRole(p.author)}` : ""}
                </p>
              </div>
              <div>
                <h3 className="font-display text-3xl font-semibold tracking-[-0.02em] text-black">
                  <Link href={`/blog/${p.slug}`} className="transition hover:text-brand">
                    {p.title}
                  </Link>
                </h3>
                <p className="mt-4 max-w-2xl text-lg leading-relaxed text-neutral-600">{p.excerpt}</p>
                <Link href={`/blog/${p.slug}`} className="group mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-brand">
                  Read the post<span className="sr-only">: {p.title}</span> <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>
            </li>
          ))}
        </ol>
        <a href={BLOG_FEED} className="mt-14 inline-flex min-h-11 items-center gap-2 font-semibold text-brand">
          <Rss className="size-4" aria-hidden="true" /> {copy.rssLabel}
        </a>
      </Section>

      <CtaBand eyebrow="Free assessment" title={copy.ctaTitle} cta={{ label: "Book my assessment", href: "#contact", help: "Free security assessment" }} />

      <ContactSection />
    </>
  );
}
