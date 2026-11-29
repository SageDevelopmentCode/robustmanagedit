import { PageSkeleton } from "@/components/site/Skeleton";

/** Shown in place of any page while it loads during in-site navigation (header and footer stay). */
export default function Loading() {
  return <PageSkeleton />;
}
