import { industries, industryBySlug, type IndustrySlug } from "@/content/industries";
import { renderOgImage } from "@/lib/og";

/** Per-industry share images → /og/industries/<slug>.png (static at build). */
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return industries.map((i) => ({ file: `${i.slug}.png` }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ file: string }> }) {
  const slug = (await params).file.replace(/\.png$/, "") as IndustrySlug;
  const ind = industryBySlug[slug];
  return renderOgImage({ eyebrow: `Industries · ${ind.name}`, title: ind.h1, subtitle: ind.headline });
}
