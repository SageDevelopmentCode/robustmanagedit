"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { ArrowRight } from "lucide-react";

export type Route = { label: string; href: string };

/** Classic edit distance between two short strings. */
function distance(a: string, b: string) {
  const row = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    let prev = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const cur = row[j];
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
  }
  return row[b.length];
}

/** The closest real page to a mistyped path, or null when nothing is reasonably close. */
export function closestRoute(path: string, routes: Route[]): Route | null {
  const p = decodeURIComponent(path).toLowerCase().replace(/\/+$/, "") || "/";
  let best: Route | null = null;
  let bestScore = Infinity;
  for (const r of routes) {
    const d = distance(p, r.href);
    if (d < bestScore) {
      bestScore = d;
      best = r;
    }
  }
  if (!best || bestScore === 0) return null;
  // Allow roughly one typo per four characters (at least 2), so nonsense paths get no suggestion.
  if (bestScore <= Math.max(2, Math.floor(best.href.length / 4))) return best;

  // Shortened URLs: "/about" → "/about-us", "/blog/palisades-fires" → the Palisades post.
  // Every word (3+ letters) of the last path segment must appear in the route's URL; the shortest such route wins.
  const words = (p.split("/").pop() ?? "").split(/[-_\s]+/).filter((w) => w.length >= 3);
  if (!words.length) return null;
  const hits = routes.filter((r) => {
    const routeWords = r.href.toLowerCase().split(/[/\-_]+/);
    return words.every((w) => routeWords.some((rw) => rw.startsWith(w)));
  });
  return hits.sort((a, b) => a.href.length - b.href.length)[0] ?? null;
}

const subscribe = () => () => {};

/** "Were you looking for …?" on the 404 page, computed in the browser from the requested path. */
export function NotFoundSuggestion({ routes, label }: { routes: Route[]; label: string }) {
  const path = useSyncExternalStore(subscribe, () => window.location.pathname, () => null);
  const match = path ? closestRoute(path, routes) : null;
  if (!match) return null;
  return (
    <p className="mt-10 text-lg text-neutral-300">
      {label}{" "}
      <Link href={match.href} className="group inline-flex min-h-11 items-center gap-1.5 font-semibold text-brand-coral hover:text-white">
        {match.label}
        <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden="true" />
      </Link>
      ?
    </p>
  );
}
