import type { NextConfig } from "next";
import { PHASE_PRODUCTION_BUILD } from "next/constants";

export default function config(phase: string): NextConfig {
  return {
    // Static HTML export: `next build` writes the site to ./out.
    // Only for the build: with `output: "export"` the dev server throws a runtime error for any
    // URL a dynamic route didn't pre-build (e.g. /blogg hitting the old-URL redirect route) instead
    // of showing the 404 page. Export problems are still caught by `npm run build`.
    output: phase === PHASE_PRODUCTION_BUILD ? "export" : undefined,
    images: { unoptimized: true },
    turbopack: {
      rules: {
        "*.css": {
          loaders: ["@tailwindcss/turbopack"],
          as: "*.css",
        },
      },
    },
  };
}
