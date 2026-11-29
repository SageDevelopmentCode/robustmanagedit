import { organizationJsonLd, websiteJsonLd } from "@/lib/seo";

/**
 * Renders schema.org JSON-LD. With no `data`, renders the site-wide Organization (LocalBusiness)
 * and WebSite records; the root layout does this once for every page.
 */
export function JsonLd({ data }: { data?: object | object[] }) {
  const payload = data ?? [organizationJsonLd(), websiteJsonLd()];
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(payload).replace(/</g, "\\u003c") }} />;
}
