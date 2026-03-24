import { Skeleton } from "@/components/ui/skeleton";

export function ProductFiltersSkeleton() {
  return (
    <div className="space-y-2 rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
      {/* Search */}
      <div className="p-4">
        <Skeleton className="h-10 w-full rounded-lg" />
      </div>

      {/* Collapsible sections */}
      {["w-20", "w-12", "w-16", "w-24"].map((width, i) => (
        <div key={i} className="border-t border-zinc-100 px-4 py-3 dark:border-zinc-800">
          <div className="flex items-center justify-between">
            <Skeleton className={`h-4 ${width}`} />
            <Skeleton className="h-4 w-4" />
          </div>
        </div>
      ))}
    </div>
  );
}
