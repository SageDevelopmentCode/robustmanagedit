import { renderOgImage } from "@/lib/og";

/** Site-wide share image → /og/home.png (static at build). */
export const dynamic = "force-static";

export function GET() {
  return renderOgImage({
    eyebrow: "Managed IT · Cybersecurity · Compliance",
    title: "We stop breaches before they stop your business.",
    subtitle: "Local engineers for Southern California organizations.",
  });
}
