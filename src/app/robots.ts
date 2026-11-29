import type { MetadataRoute } from "next";
import { INDEXABLE, absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

/** Disallows everything until launch (NEXT_PUBLIC_SITE_INDEXABLE=true). */
export default function robots(): MetadataRoute.Robots {
  if (!INDEXABLE) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/" }, sitemap: absoluteUrl("/sitemap.xml"), host: absoluteUrl("/") };
}
