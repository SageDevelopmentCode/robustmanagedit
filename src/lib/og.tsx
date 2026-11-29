/**
 * Shared renderer for Open Graph / Twitter share images (1200×630), used by the
 * opengraph-image.tsx route files. Generated statically at build time.
 */
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { brand, contact } from "@/content/site";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

export async function renderOgImage({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle: string }) {
  const mark = await readFile(join(process.cwd(), "public/brand/robust-mark.png"));
  const markSrc = `data:image/png;base64,${mark.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#0a0a0a", color: "#fff", position: "relative", padding: "64px 72px" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={markSrc} width={620} height={620} alt="" style={{ position: "absolute", right: -120, top: 20, opacity: 0.22 }} />
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={markSrc} width={64} height={64} alt="" />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 32, fontWeight: 700, letterSpacing: -0.5 }}>{brand.name}</div>
            <div style={{ fontSize: 18, color: "#a3a3a3" }}>{brand.legalName}</div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", marginTop: "auto", maxWidth: 900 }}>
          <div style={{ fontSize: 24, fontWeight: 700, color: "#f45c43", textTransform: "uppercase", letterSpacing: 3 }}>{eyebrow}</div>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.04, letterSpacing: -2.5, marginTop: 14 }}>{title}</div>
          <div style={{ fontSize: 30, color: "#d4d4d4", marginTop: 20, lineHeight: 1.3 }}>{subtitle}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 40, fontSize: 24, color: "#a3a3a3" }}>
          <div>{`Whittier, CA · Since ${brand.founded} · 24/7 support`}</div>
          <div style={{ color: "#fff", fontWeight: 700 }}>{contact.phone}</div>
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 12, background: "linear-gradient(225deg, #eb0b45, #f45c43)" }} />
      </div>
    ),
    ogSize,
  );
}
