import { LegacyRedirect, legacyRedirectMetadata } from "@/components/site/LegacyRedirect";

/** Old blog index (/blog/blogs-for-you-1) → /blog. */
export const metadata = legacyRedirectMetadata("/blog");

export default function OldBlogIndex() {
  return <LegacyRedirect to="/blog" />;
}
