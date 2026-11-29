import { stories, storyBySlug } from "@/content/stories";
import { renderOgImage } from "@/lib/og";

/** Per-story share images → /og/client-stories/<slug>.png (static at build). */
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return stories.map((s) => ({ file: `${s.slug}.png` }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ file: string }> }) {
  const s = storyBySlug[(await params).file.replace(/\.png$/, "")];
  return renderOgImage({ eyebrow: `Client story · ${s.client}`, title: s.title, subtitle: `${s.industryLabel} · client since ${s.since}` });
}
