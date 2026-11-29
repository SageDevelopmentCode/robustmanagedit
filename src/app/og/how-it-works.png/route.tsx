import { howItWorksPage } from "@/content/how-it-works";
import { renderOgImage } from "@/lib/og";

/** /how-it-works share image → /og/how-it-works.png (static at build). */
export const dynamic = "force-static";

export function GET() {
  return renderOgImage({
    eyebrow: "How it works",
    title: howItWorksPage.ogTitle,
    subtitle: howItWorksPage.ogSubtitle,
  });
}
