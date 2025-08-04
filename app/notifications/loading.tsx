import { Skeleton } from "@/components/ui/skeleton";
import { Card } from "@/components/ui/card";

export default function Loading() {
    return (
        <div className="container max-w-4xl py-8">
            <div className="mb-8 space-y-4">
                <Skeleton className="h-10 w-[200px]" />
                <div className="flex items-center justify-between">
                    <Skeleton className="h-10 w-[400px]" />
                    <Skeleton className="h-9 w-[120px]" />
                </div>
            </div>

            <div className="space-y-4">
                {Array.from({ length: 5 }).map((_, i) => (
                    <Card key={i} className="p-4">
                        <div className="flex items-start gap-4">
                            <Skeleton className="h-8 w-8 rounded-full" />
                            <div className="flex-1 space-y-2">
                                <Skeleton className="h-4 w-[200px]" />
                                <Skeleton className="h-4 w-full" />
                                <div className="flex items-center justify-between">
                                    <Skeleton className="h-3 w-[100px]" />
                                    <Skeleton className="h-8 w-[120px]" />
                                </div>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
}
