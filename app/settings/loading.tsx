import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
    return (
        <div className="container max-w-2xl py-12 px-4 md:px-8">
            <div className="mb-8">
                <Skeleton className="h-10 w-[200px]" />
                <Skeleton className="mt-2 h-4 w-[300px]" />
            </div>

            <div className="space-y-8">
                {/* Brand Profile Card */}
                <Card>
                    <CardHeader>
                        <Skeleton className="h-7 w-[150px]" />
                        <Skeleton className="h-4 w-[250px]" />
                    </CardHeader>
                    <CardContent className="space-y-6">
                        {Array.from({ length: 4 }).map((_, i) => (
                            <div key={i} className="space-y-1">
                                <Skeleton className="h-4 w-[100px]" />
                                <Skeleton className="h-10 w-full" />
                            </div>
                        ))}
                    </CardContent>
                </Card>

                {/* Instagram Profile Card */}
                <Card>
                    <CardHeader>
                        <Skeleton className="h-7 w-[180px]" />
                        <Skeleton className="h-4 w-[220px]" />
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center space-x-4 mb-6">
                            <Skeleton className="h-16 w-16 rounded-full" />
                            <div className="space-y-2">
                                <Skeleton className="h-5 w-[150px]" />
                                <Skeleton className="h-4 w-[120px]" />
                                <Skeleton className="h-4 w-[180px]" />
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="space-y-1">
                                <Skeleton className="h-4 w-[50px]" />
                                <Skeleton className="h-20 w-full" />
                            </div>

                            <div className="space-y-1">
                                <Skeleton className="h-4 w-[70px]" />
                                <Skeleton className="h-10 w-full" />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Password Change Card */}
                <Card>
                    <CardHeader>
                        <Skeleton className="h-7 w-[170px]" />
                        <Skeleton className="h-4 w-[230px]" />
                    </CardHeader>
                    <CardContent className="space-y-6">
                        {Array.from({ length: 3 }).map((_, i) => (
                            <div key={i} className="space-y-1">
                                <Skeleton className="h-4 w-[130px]" />
                                <Skeleton className="h-10 w-full" />
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
