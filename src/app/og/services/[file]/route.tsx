import { pillarsMeta, serviceBySlug, services, type ServiceSlug } from "@/content/services";
import { renderOgImage } from "@/lib/og";

/** Per-service share images → /og/services/<slug>.png (static at build). */
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ file: `${s.slug}.png` }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ file: string }> }) {
  const slug = (await params).file.replace(/\.png$/, "") as ServiceSlug;
  const s = serviceBySlug[slug];
  return renderOgImage({ eyebrow: pillarsMeta[s.pillar].name, title: s.name, subtitle: s.headline });
}
