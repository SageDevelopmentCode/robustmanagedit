/**
 * Redirect stub for an old robustmanagedit.com URL. Static export has no server redirects, so each
 * old path gets a tiny page with a meta refresh, a canonical link (via the route's metadata) and a
 * visible fallback link. Replace with permanent 301s if the site moves to a host with redirect rules.
 */
import type { Metadata } from "next";

export const legacyRedirectMetadata = (to: string): Metadata => ({
  title: { absolute: "Page moved | Robust Managed IT" },
  alternates: { canonical: to },
  robots: { index: false, follow: true },
});

export function LegacyRedirect({ to }: { to: string }) {
  return (
    <main id="main" className="grid min-h-dvh place-items-center bg-[#0a0a0a] p-8 text-white">
      <meta httpEquiv="refresh" content={`0; url=${to}`} />
      <p className="text-lg">
        This page has moved.{" "}
        <a href={to} className="font-semibold text-brand-coral underline underline-offset-4">
          Continue to the new page
        </a>
        .
      </p>
    </main>
  );
}
