import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export default function QuickstartLoading() {
    return (
        <div className="mx-auto max-w-2xl">
            <Card>
                <CardHeader className="pb-4">
                    <Skeleton className="h-8 w-3/4 mb-2" />
                    <Skeleton className="h-4 w-1/2" />
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-5/6" />
                        <Skeleton className="h-4 w-4/6" />
                    </div>

                    <div className="rounded-lg border p-6">
                        <div className="flex justify-center items-center mb-4">
                            <Skeleton className="h-12 w-12 rounded-full" />
                        </div>
                        <div className="space-y-2">
                            <Skeleton className="h-4 w-3/4 mx-auto" />
                            <Skeleton className="h-4 w-2/3 mx-auto" />
                        </div>
                    </div>

                    <div className="flex justify-between pt-4">
                        <Skeleton className="h-10 w-24" />
                        <Skeleton className="h-10 w-32" />
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
