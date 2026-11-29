import { LegacyRedirect, legacyRedirectMetadata } from "@/components/site/LegacyRedirect";
import { nestedLegacyRedirects } from "@/content/redirects";

/** Old /helpdesk/customer-care-1 URL (see nestedLegacyRedirects). */
const to = nestedLegacyRedirects["helpdesk/customer-care-1"];

export const metadata = legacyRedirectMetadata(to);

export default function OldPage() {
  return <LegacyRedirect to={to} />;
}
