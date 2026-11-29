import { aboutPage } from "@/content/company";
import { renderOgImage } from "@/lib/og";

/** /about-us share image → /og/about-us.png (static at build). */
export const dynamic = "force-static";

export function GET() {
  return renderOgImage({ eyebrow: "About us", title: aboutPage.h1, subtitle: aboutPage.ogSubtitle });
}
