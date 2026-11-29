import { LegalPage } from "@/components/site/LegalPage";
import { legalBySlug } from "@/content/legal";
import { pageMetadata } from "@/lib/seo";

const doc = legalBySlug["privacy-policy"];

export const metadata = pageMetadata({ title: doc.seoTitle, description: doc.metaDescription, path: "/privacy-policy" });

export default function Page() {
  return <LegalPage doc={doc} />;
}
