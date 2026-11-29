import type { Metadata } from "next";
import { LegacyRedirect, legacyRedirectMetadata } from "@/components/site/LegacyRedirect";
import { posts } from "@/content/blog";

/** Old blog post URLs (/blog/blogs-for-you-1/<old-slug>) → /blog/<slug>. */
type Props = { params: Promise<{ post: string }> };

const target = (legacySlug: string) => `/blog/${posts.find((p) => p.legacySlug === legacySlug)!.slug}`;

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ post: p.legacySlug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return legacyRedirectMetadata(target((await params).post));
}

export default async function OldBlogPost({ params }: Props) {
  return <LegacyRedirect to={target((await params).post)} />;
}
