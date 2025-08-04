"use client";

import { CampaignMetrics } from "@/components/analytics/campaign-metrics";
import { Overview } from "@/components/analytics/overview";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { AnalyticsService } from "@/lib/api/analytics.service";
import { CampaignService } from "@/lib/api/campaign.service";
import {
    BrandAnalyticsResponse,
    CampaignAnalyticsResponse,
    CampaignOption,
    PerformanceTrendPoint,
} from "@/types/dtos/analytics.dto";
import { Campaign } from "@/types/models/campaign";
import { useEffect, useState } from "react";

export default function AnalyticsPage() {
    // State management
    const [brandAnalytics, setBrandAnalytics] =
        useState<BrandAnalyticsResponse | null>(null);
    const [campaignAnalytics, setCampaignAnalytics] =
        useState<CampaignAnalyticsResponse | null>(null);
    const [performanceTrends, setPerformanceTrends] = useState<
        PerformanceTrendPoint[] | null
    >(null);
    const [campaigns, setCampaigns] = useState<CampaignOption[]>([]);
    const [selectedCampaign, setSelectedCampaign] = useState<string | null>(
        null
    );
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Fetch initial data
    useEffect(() => {
        const fetchInitialData = async () => {
            try {
                setLoading(true);
                setError(null);
                // Fetch brand analytics and campaigns in parallel
                const [brandAnalyticsResponse, campaignsResponse] =
                    await Promise.all([
                        AnalyticsService.getBrandAnalytics(),
                        CampaignService.getCampaigns(),
                    ]);

                let campaigns: CampaignOption[] = [];
                if (Array.isArray(campaignsResponse.data)) {
                    campaigns = campaignsResponse.data.map((c: Campaign) => ({
                        id: c.id,
                        name: c.name,
                        status: c.status,
                    }));
                }

                setBrandAnalytics(brandAnalyticsResponse.data);
                setCampaigns(campaigns);

                // Auto-select first active campaign if available
                const activeCampaign = campaigns.find(
                    (c) => c.status === "ACTIVE"
                );
                const defaultCampaign = activeCampaign || campaigns[0];
                if (defaultCampaign) {
                    setSelectedCampaign(defaultCampaign.id.toString());
                }

                // Fetch performance trends for all campaigns initially
                const trendsResponse =
                    await AnalyticsService.getPerformanceTrends({
                        period: "30d",
                    });
                setPerformanceTrends(trendsResponse.data);
            } catch (error: any) {
                console.error("Failed to fetch analytics data:", error);
                setError(error?.error || "Failed to load analytics data");
            } finally {
                setLoading(false);
            }
        };

        fetchInitialData();
    }, []);

    // Fetch campaign-specific data when campaign selection changes
    useEffect(() => {
        const fetchCampaignData = async () => {
            if (!selectedCampaign) return;

            try {
                const campaignId = parseInt(selectedCampaign);
                const [campaignAnalyticsResponse, trendsResponse] =
                    await Promise.all([
                        AnalyticsService.getCampaignAnalytics(campaignId),
                        AnalyticsService.getPerformanceTrends({
                            period: "30d",
                            campaignId: campaignId,
                        }),
                    ]);

                setCampaignAnalytics(campaignAnalyticsResponse.data);
                setPerformanceTrends(trendsResponse.data);
            } catch (error: any) {
                console.error("Failed to fetch campaign data:", error);
                setError(error?.error || "Failed to load campaign data");
            }
        };

        if (selectedCampaign) {
            fetchCampaignData();
        }
    }, [selectedCampaign]);

    const handleCampaignChange = (value: string) => {
        setSelectedCampaign(value);
    };

    if (loading) {
        return (
            <div className="container max-w-7xl space-y-8 py-8 px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col gap-4">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <div>
                            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
                                Analytics & Performance
                            </h1>
                            <p className="text-muted-foreground">
                                Track your campaign performance and creator
                                metrics
                            </p>
                        </div>
                        <Skeleton className="w-full sm:w-[240px] h-10" />
                    </div>
                </div>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    {[...Array(4)].map((_, i) => (
                        <Card key={i}>
                            <CardHeader>
                                <Skeleton className="h-4 w-24" />
                            </CardHeader>
                            <CardContent>
                                <Skeleton className="h-8 w-16 mb-2" />
                                <Skeleton className="h-3 w-32" />
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="container max-w-7xl space-y-8 py-8 px-4 sm:px-6 lg:px-8">
                <Alert variant="destructive">
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            </div>
        );
    }

    return (
        <div className="container max-w-7xl space-y-8 py-8 px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-4">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
                            Analytics & Performance
                        </h1>
                        <p className="text-muted-foreground">
                            Track your campaign performance and creator metrics
                        </p>
                    </div>
                    <Select
                        value={selectedCampaign || ""}
                        onValueChange={handleCampaignChange}
                    >
                        <SelectTrigger className="w-full sm:w-[240px]">
                            <SelectValue placeholder="Select campaign" />
                        </SelectTrigger>
                        <SelectContent>
                            {campaigns.map((campaign) => (
                                <SelectItem
                                    key={campaign.id}
                                    value={campaign.id.toString()}
                                >
                                    {campaign.name} (
                                    {campaign.status.toLowerCase()})
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">
                            Total Submissions
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">
                            {brandAnalytics?.totalSubmissions?.toLocaleString() ||
                                "0"}
                        </div>
                        <p className="text-xs text-muted-foreground">
                            {brandAnalytics?.submissionGrowth ||
                                "0% from last month"}
                        </p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">
                            Active Creators
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">
                            {brandAnalytics?.activeCreators?.toLocaleString() ||
                                "0"}
                        </div>
                        <p className="text-xs text-muted-foreground">
                            {brandAnalytics?.creatorsGrowth ||
                                "0% from last month"}
                        </p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">
                            Total Views
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">
                            {brandAnalytics?.totalViews
                                ? brandAnalytics.totalViews >= 1000000
                                    ? `${(
                                          brandAnalytics.totalViews / 1000000
                                      ).toFixed(1)}M`
                                    : brandAnalytics.totalViews.toLocaleString()
                                : "0"}
                        </div>
                        <p className="text-xs text-muted-foreground">
                            {brandAnalytics?.viewsGrowth ||
                                "0% from last month"}
                        </p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">
                            Avg. Engagement Rate
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">
                            {brandAnalytics?.avgEngagementRate
                                ? `${brandAnalytics.avgEngagementRate.toFixed(
                                      1
                                  )}%`
                                : "0%"}
                        </div>
                        <p className="text-xs text-muted-foreground">
                            {brandAnalytics?.engagementGrowth ||
                                "0% from last month"}
                        </p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
                <Card className="col-span-1">
                    <CardHeader>
                        <CardTitle>Performance Trends</CardTitle>
                        <CardDescription>
                            Daily submission and engagement metrics
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="pl-2">
                        <Overview data={performanceTrends || []} />
                    </CardContent>
                </Card>
                <Card className="col-span-1">
                    <CardHeader>
                        <CardTitle>Campaign Details</CardTitle>
                        <CardDescription>
                            Detailed campaign metrics and progress
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <CampaignMetrics
                            campaignData={campaignAnalytics}
                            selectedCampaignName={
                                campaigns.find(
                                    (c) => c.id.toString() === selectedCampaign
                                )?.name || ""
                            }
                        />
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
