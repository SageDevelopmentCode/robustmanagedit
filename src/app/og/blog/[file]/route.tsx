import { formatDate, postBySlug, posts } from "@/content/blog";
import { renderOgImage } from "@/lib/og";

/** Per-post share images → /og/blog/<slug>.png (static at build). */
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ file: `${p.slug}.png` }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ file: string }> }) {
  const post = postBySlug[(await params).file.replace(/\.png$/, "")];
  return renderOgImage({ eyebrow: `Blog · ${formatDate(post.date)}`, title: post.title, subtitle: `By ${post.author}` });
}
