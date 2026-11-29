import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import { JsonLd } from "@/components/shared/JsonLd";
import { SkipLink } from "@/components/shared/SkipLink";
import { INDEXABLE, SITE } from "@/lib/seo";
import "./globals.css";

const body = Inter({ variable: "--font-body", subsets: ["latin"] });
const display = Inter_Tight({ variable: "--font-head", subsets: ["latin"], weight: ["500", "600", "700", "800"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} | Managed IT & Cybersecurity, Whittier CA`, template: `%s | ${SITE.name}` },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.legalName, url: SITE.url }],
  publisher: SITE.legalName,
  category: "technology",
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: { siteName: SITE.name, locale: SITE.locale, type: "website" },
  twitter: { card: "summary_large_image" },
  // Pre-launch: noindex until NEXT_PUBLIC_SITE_INDEXABLE=true (see src/lib/seo.ts).
  robots: INDEXABLE ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0a0a0a" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable} antialiased`}>
      <body className="min-h-dvh bg-white font-sans text-neutral-900 [--focus:#eb0b45] selection:bg-brand/20">
        <SkipLink />
        <JsonLd />
        {children}
      </body>
    </html>
  );
}
