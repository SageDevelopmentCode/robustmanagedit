/**
 * Loading skeletons shown by loading.tsx while the next page loads during in-site navigation.
 * They mirror the real page layout (black hero, then a white section) so nothing jumps when
 * content arrives. Bars pulse only when the visitor allows motion.
 */
import { Container } from "./ui";

const bar = "rounded-[4px] motion-safe:animate-pulse";

function Hero() {
  return (
    <div className="bg-[#0a0a0a]">
      <Container className="pb-20 pt-10 lg:pb-28 lg:pt-14">
        <div className={`h-4 w-48 bg-white/10 ${bar}`} />
        <div className={`mt-14 h-4 w-32 bg-white/10 ${bar}`} />
        <div className={`mt-6 h-12 w-[85%] max-w-4xl bg-white/10 sm:h-16 lg:h-20 ${bar}`} />
        <div className={`mt-3 h-12 w-[60%] max-w-3xl bg-white/10 sm:h-16 lg:h-20 ${bar}`} />
        <div className={`mt-8 h-5 w-full max-w-2xl bg-white/10 ${bar}`} />
        <div className={`mt-3 h-5 w-[75%] max-w-xl bg-white/10 ${bar}`} />
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <div className={`h-14 w-full bg-white/10 sm:w-64 ${bar}`} />
          <div className={`h-14 w-full bg-white/10 sm:w-52 ${bar}`} />
        </div>
      </Container>
    </div>
  );
}

function Cards() {
  return (
    <Container className="py-24 lg:py-28">
      <div className={`h-10 w-[70%] max-w-xl bg-neutral-200 sm:h-12 ${bar}`} />
      <div className="mt-16 grid gap-x-10 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className={`border-t-2 pt-6 ${i === 0 ? "border-brand/40" : "border-neutral-200"}`}>
            <div className={`h-3 w-8 bg-neutral-200 ${bar}`} />
            <div className={`mt-4 h-7 w-3/4 bg-neutral-200 ${bar}`} />
            <div className={`mt-4 h-4 w-full bg-neutral-100 ${bar}`} />
            <div className={`mt-2 h-4 w-5/6 bg-neutral-100 ${bar}`} />
          </div>
        ))}
      </div>
    </Container>
  );
}

function Article() {
  return (
    <Container className="py-24 lg:py-28">
      <div className="max-w-3xl">
        {[100, 96, 88, 92, 60].map((w, i) => (
          <div key={i} className={`mt-3 h-5 bg-neutral-100 first:mt-0 ${bar}`} style={{ width: `${w}%` }} />
        ))}
        <div className={`mt-14 h-8 w-1/2 bg-neutral-200 ${bar}`} />
        {[98, 94, 90, 70].map((w, i) => (
          <div key={i} className={`mt-3 h-5 bg-neutral-100 first:mt-5 ${bar}`} style={{ width: `${w}%` }} />
        ))}
      </div>
    </Container>
  );
}

/** Full-page loading state. `article` for long-form pages (blog posts, client stories). */
export function PageSkeleton({ variant = "page" }: { variant?: "page" | "article" }) {
  return (
    <div role="status" aria-busy="true" aria-live="polite">
      <span className="sr-only">Loading page…</span>
      <div aria-hidden="true">
        <Hero />
        <div className="bg-white">{variant === "article" ? <Article /> : <Cards />}</div>
      </div>
    </div>
  );
}
