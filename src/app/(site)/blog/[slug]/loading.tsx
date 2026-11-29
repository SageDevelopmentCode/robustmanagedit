import { PageSkeleton } from "@/components/site/Skeleton";

/** Long-form pages load with the article skeleton. */
export default function Loading() {
  return <PageSkeleton variant="article" />;
}
