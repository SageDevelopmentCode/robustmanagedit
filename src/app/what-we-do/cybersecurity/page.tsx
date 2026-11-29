import { LegacyRedirect, legacyRedirectMetadata } from "@/components/site/LegacyRedirect";
import { nestedLegacyRedirects } from "@/content/redirects";

/** Old /what-we-do/cybersecurity URL (see nestedLegacyRedirects). */
const to = nestedLegacyRedirects["what-we-do/cybersecurity"];

export const metadata = legacyRedirectMetadata(to);

export default function OldPage() {
  return <LegacyRedirect to={to} />;
}
