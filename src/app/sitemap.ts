import type { MetadataRoute } from "next";
import { posts } from "@/content/blog";
import { legalDocs } from "@/content/legal";
import { industries } from "@/content/industries";
import { stories } from "@/content/stories";
import { services } from "@/content/services";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

/** Every indexable page. Services and industries are added automatically from src/content/. */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: absoluteUrl("/"), lastModified, changeFrequency: "monthly", priority: 1 },
    { url: absoluteUrl("/services"), lastModified, changeFrequency: "monthly", priority: 0.9 },
    ...services.map((s) => ({
      url: absoluteUrl(`/services/${s.slug}`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: absoluteUrl("/how-it-works"), lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/client-stories"), lastModified, changeFrequency: "monthly", priority: 0.7 },
    ...stories.map((s) => ({ url: absoluteUrl(`/client-stories/${s.slug}`), lastModified, changeFrequency: "yearly" as const, priority: 0.6 })),
    { url: absoluteUrl("/about-us"), lastModified, changeFrequency: "yearly", priority: 0.6 },
    { url: absoluteUrl("/blog"), lastModified, changeFrequency: "weekly", priority: 0.6 },
    ...posts.map((p) => ({ url: absoluteUrl(`/blog/${p.slug}`), lastModified: new Date(`${p.date}T12:00:00Z`), changeFrequency: "yearly" as const, priority: 0.5 })),
    ...legalDocs.map((d) => ({ url: absoluteUrl(`/${d.slug}`), lastModified, changeFrequency: "yearly" as const, priority: 0.3 })),
    { url: absoluteUrl("/industries"), lastModified, changeFrequency: "monthly", priority: 0.9 },
    ...industries.map((i) => ({
      url: absoluteUrl(`/industries/${i.slug}`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
