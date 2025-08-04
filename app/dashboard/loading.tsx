import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function DashboardLoading() {
    return (
        <div className="container space-y-4 py-4 md:py-8 max-w-7xl mx-auto">
            {/* Header skeleton */}
            <div className="flex items-center justify-between">
                <Skeleton className="h-10 w-[300px]" />
            </div>

            {/* Active campaign card skeleton */}
            <Card className="p-4">
                <div className="flex items-center justify-between">
                    <div>
                        <Skeleton className="h-6 w-[200px] mb-2" />
                        <div className="flex items-center gap-4 mt-1">
                            <Skeleton className="h-4 w-[150px]" />
                            <Skeleton className="h-4 w-[100px]" />
                            <Skeleton className="h-4 w-[120px]" />
                        </div>
                    </div>
                    <div>
                        <Skeleton className="h-4 w-[200px] mb-2" />
                        <Skeleton className="h-4 w-[180px]" />
                    </div>
                </div>
            </Card>

            {/* Tabs skeleton */}
            <div className="space-y-4">
                <div className="flex gap-2">
                    <Skeleton className="h-10 w-[150px]" />
                    <Skeleton className="h-10 w-[150px]" />
                    <Skeleton className="h-10 w-[150px]" />
                </div>

                {/* Filters skeleton */}
                <Card className="p-4">
                    <div className="flex flex-wrap gap-3">
                        <Skeleton className="h-10 w-[180px]" />
                        <Skeleton className="h-10 w-[200px]" />
                        <Skeleton className="h-10 w-[150px]" />
                    </div>
                </Card>

                {/* Content skeleton */}
                <div className="space-y-4">
                    {Array.from({ length: 3 }).map((_, index) => (
                        <Card key={index} className="p-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <Skeleton className="h-64 w-full rounded" />
                                <div className="space-y-4">
                                    <div className="flex items-center gap-3 mb-2">
                                        <Skeleton className="h-10 w-10 rounded-full" />
                                        <div>
                                            <Skeleton className="h-5 w-[120px]" />
                                            <Skeleton className="h-4 w-[80px] mt-1" />
                                        </div>
                                    </div>
                                    <Skeleton className="h-20 w-full" />
                                    <div className="grid grid-cols-3 gap-4 p-4 bg-muted rounded-lg">
                                        {Array.from({ length: 3 }).map(
                                            (_, i) => (
                                                <div
                                                    key={i}
                                                    className="text-center"
                                                >
                                                    <Skeleton className="h-6 w-[60px] mx-auto" />
                                                    <Skeleton className="h-4 w-[40px] mx-auto mt-1" />
                                                </div>
                                            )
                                        )}
                                    </div>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    );
}
