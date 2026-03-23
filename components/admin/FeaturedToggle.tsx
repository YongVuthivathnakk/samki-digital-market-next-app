"use client";

import { Suspense } from "react";
import {
  useDocument,
  useEditDocument,
  type DocumentHandle,
} from "@sanity/sdk-react";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { useTranslation } from "@/lib/i18n/context";

interface FeaturedToggleProps extends DocumentHandle {}

function FeaturedToggleContent(handle: FeaturedToggleProps) {
  const { data: featured } = useDocument({ ...handle, path: "featured" });
  const editFeatured = useEditDocument({ ...handle, path: "featured" });
  const { t } = useTranslation();

  const isFeatured = featured as boolean;

  return (
    <Button
      variant="ghost"
      size="icon"
      className="h-8 w-8"
      onClick={() => editFeatured(!isFeatured)}
      title={isFeatured ? t("admin.featured.remove") : t("admin.featured.add")}
    >
      <Star
        className={cn(
          "h-4 w-4 transition-colors",
          isFeatured
            ? "fill-amber-400 text-amber-400"
            : "text-zinc-300 dark:text-zinc-600",
        )}
      />
    </Button>
  );
}

function FeaturedToggleSkeleton() {
  return <Skeleton className="h-8 w-8" />;
}

export function FeaturedToggle(props: FeaturedToggleProps) {
  return (
    <Suspense fallback={<FeaturedToggleSkeleton />}>
      <FeaturedToggleContent {...props} />
    </Suspense>
  );
}
