import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { JsonLd } from "@/components/shared/JsonLd";
import { RibbonField } from "@/components/site/RibbonField";
import { ArticleBody, ContactSection, CtaBand } from "@/components/site/sections";
import { Breadcrumbs, Container, Eyebrow, Section } from "@/components/site/ui";
import { authorRole, blogPage, formatDate, postBySlug, posts } from "@/content/blog";
import { blogPostingJsonLd, breadcrumbJsonLd, ogBlogImage, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = postBySlug[(await params).slug];
  if (!p) return {};
  return pageMetadata({ title: p.seoTitle, description: p.metaDescription, path: `/blog/${p.slug}`, image: ogBlogImage(p.slug), type: "article", rss: true });
}

export default async function PostPage({ params }: Props) {
  const p = postBySlug[(await params).slug];
  if (!p) notFound();
  const role = authorRole(p.author);
  const more = posts.filter((x) => x.slug !== p.slug).slice(0, 2);

  const jsonLd = [
    blogPostingJsonLd(p),
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog" },
      { name: p.title, path: `/blog/${p.slug}` },
    ]),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />

      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-[#0a0a0a] text-white">
        <RibbonField className="absolute inset-0 -z-10 h-full w-full" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(10,10,10,0.6)_0%,rgba(10,10,10,0.75)_100%)] md:bg-[linear-gradient(90deg,#0a0a0a_0%,rgba(10,10,10,0.88)_40%,rgba(10,10,10,0)_80%)]" />
        <Container className="pb-20 pt-10 lg:pb-24 lg:pt-14">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Blog", href: "/blog" }, { label: "Post" }]} />
          <Eyebrow tone="black" className="mt-14">
            <time dateTime={p.date}>{formatDate(p.date)}</time>
          </Eyebrow>
          <h1 className="mt-4 max-w-5xl font-display text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-6xl lg:text-[4.25rem]">{p.title}</h1>
          {p.subtitle && <p className="mt-6 max-w-3xl font-display text-2xl font-semibold leading-snug tracking-[-0.015em] text-white sm:text-3xl">{p.subtitle}</p>}
          <p className="mt-8 text-lg text-neutral-300">
            By <span className="font-semibold text-white">{p.author}</span>
            {role ? `, ${role}` : ""}
          </p>
        </Container>
      </section>

      {/* ARTICLE */}
      <Section tone="white" label="Article">
        <article>
          <ArticleBody blocks={p.blocks} />
          {p.source && (
            <p className="mt-10 max-w-3xl border-t border-neutral-200 pt-6 text-neutral-600">
              Source:{" "}
              <a href={p.source.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-black underline underline-offset-4">
                {p.source.label}
              </a>
            </p>
          )}
        </article>
      </Section>

      {/* MORE POSTS */}
      <Section tone="white" pad="pb-24 pt-4 lg:pb-28" labelledBy="more-title">
        <div className="border-t border-neutral-200 pt-16">
          <h2 id="more-title" className="font-display text-3xl font-semibold tracking-[-0.02em] text-black">
            {blogPage.moreTitle}
          </h2>
          <ul className="mt-8 grid gap-px border border-neutral-200 bg-neutral-200 md:grid-cols-2">
            {more.map((m) => (
              <li key={m.slug} className="bg-white">
                <Link href={`/blog/${m.slug}`} className="group flex h-full flex-col p-7 transition hover:bg-neutral-50">
                  <time dateTime={m.date} className="text-sm font-semibold text-brand">
                    {formatDate(m.date)}
                  </time>
                  <span className="mt-2 font-display text-xl font-semibold tracking-tight text-black">{m.title}</span>
                  <span className="mt-2 text-neutral-600">{m.excerpt}</span>
                  <span className="mt-auto inline-flex items-center gap-2 pt-6 font-semibold text-brand">
                    Read the post <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/blog" className="group mt-8 inline-flex min-h-11 items-center gap-2 font-semibold text-brand">
            All posts <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </Section>

      <CtaBand eyebrow="Free assessment" title={blogPage.ctaTitle} cta={{ label: "Book my assessment", href: "#contact", help: "Free security assessment" }} />

      <ContactSection />
    </>
  );
}
