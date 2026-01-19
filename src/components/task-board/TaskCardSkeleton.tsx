import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function TaskCardSkeleton() {
  return (
    <Card className="shadow-none min-h-[216px]">
      <CardContent className="h-full flex flex-1 flex-col justify-between">
        <div className="mb-5">
          <div className="flex justify-between w-full mb-6">
            <Skeleton className="h-4 w-2/3" />

            <Skeleton className="h-5 w-5 rounded-full" />
          </div>

          <div className="space-y-2">
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-11/12" />
            <Skeleton className="h-3 w-9/12" />
          </div>
        </div>

        <div className="flex items-center justify-between flex-wrap gap-2">
          <Skeleton className="h-8 w-24 rounded-sm" />

          <div className="flex -space-x-2">
            <Skeleton className="h-8 w-8 rounded-full" />
            <Skeleton className="h-8 w-8 rounded-full" />
            <Skeleton className="h-8 w-8 rounded-full" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
