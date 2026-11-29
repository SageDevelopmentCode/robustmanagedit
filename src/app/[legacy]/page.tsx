import type { Metadata } from "next";
import { LegacyRedirect, legacyRedirectMetadata } from "@/components/site/LegacyRedirect";
import { legacyRedirects } from "@/content/redirects";

/** Static redirect stubs for old single-segment robustmanagedit.com URLs (e.g. /our-siem-services). */
type Props = { params: Promise<{ legacy: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(legacyRedirects).map((legacy) => ({ legacy }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return legacyRedirectMetadata(legacyRedirects[(await params).legacy]);
}

export default async function LegacyRedirectPage({ params }: Props) {
  return <LegacyRedirect to={legacyRedirects[(await params).legacy]} />;
}
