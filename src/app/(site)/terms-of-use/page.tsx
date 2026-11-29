import { LegalPage } from "@/components/site/LegalPage";
import { legalBySlug } from "@/content/legal";
import { pageMetadata } from "@/lib/seo";

const doc = legalBySlug["terms-of-use"];

export const metadata = pageMetadata({ title: doc.seoTitle, description: doc.metaDescription, path: "/terms-of-use" });

export default function Page() {
  return <LegalPage doc={doc} />;
}
