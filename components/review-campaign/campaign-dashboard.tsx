"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import {
    CampaignDashboard,
    ReviewSubmissionStatus,
    ReviewCampaign,
} from "@/types/review-campaign";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, Edit } from "lucide-react";
import Link from "next/link";
import { ReviewCampaignService } from "@/lib/api/review-campaign.service";
import { SubmissionsList } from "./submissions-list";
import { toast } from "@/components/ui/use-toast";
import { UrlPreview } from "@/components/ui/url-preview";

export function CampaignDashboardPage() {
    const params = useParams();
    const campaignId = parseInt(params.id as string);
    const [dashboard, setDashboard] = useState<CampaignDashboard | null>(null);
    const [campaign, setCampaign] = useState<ReviewCampaign | null>(null);
    const [activeTab, setActiveTab] = useState<ReviewSubmissionStatus>(
        ReviewSubmissionStatus.SUBMITTED
    );
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (campaignId) {
            loadData();
        }
    }, [campaignId]);

    const loadData = async () => {
        setIsLoading(true);
        try {
            const [dashboardResponse, campaignResponse] = await Promise.all([
                ReviewCampaignService.getCampaignDashboard(campaignId),
                ReviewCampaignService.getCampaign(campaignId),
            ]);

            if (dashboardResponse?.data) {
                setDashboard(dashboardResponse.data);
            }
            if (campaignResponse?.data) {
                setCampaign(campaignResponse.data);
            }
        } catch (error) {
            console.error("Failed to load campaign data:", error);
            toast({
                title: "Error",
                description: "Failed to load campaign data",
                variant: "destructive",
            });
        } finally {
            setIsLoading(false);
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case "ACTIVE":
                return "bg-green-100 text-green-800";
            case "DRAFT":
                return "bg-gray-100 text-gray-800";
            case "PAUSED":
                return "bg-yellow-100 text-yellow-800";
            case "COMPLETED":
                return "bg-blue-100 text-blue-800";
            default:
                return "bg-gray-100 text-gray-800";
        }
    };

    if (isLoading) {
        return (
            <div className="container max-w-7xl space-y-8 py-8">
                <div className="flex items-center gap-4">
                    <Skeleton className="h-8 w-16" />
                    <Skeleton className="h-8 w-[300px]" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    {[1, 2, 3, 4].map((i) => (
                        <Skeleton key={i} className="h-[120px]" />
                    ))}
                </div>
                <Skeleton className="h-10 w-[400px]" />
                <Skeleton className="h-[400px] w-full" />
            </div>
        );
    }

    if (!dashboard || !campaign) {
        return (
            <div className="container max-w-7xl py-8">
                <div className="text-center">
                    <p className="text-muted-foreground">Campaign not found</p>
                    <Button asChild className="mt-4">
                        <Link href="/review-campaign">Back to Campaigns</Link>
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50/50">
            <div className="container max-w-7xl space-y-8 py-8 px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Button variant="ghost" size="sm" asChild>
                            <Link href="/review-campaign">
                                <ArrowLeft className="h-4 w-4 mr-2" />
                                Back
                            </Link>
                        </Button>
                        <div>
                            <h2 className="text-3xl font-bold">
                                {dashboard.campaign.name}
                            </h2>
                            <div className="flex items-center gap-4 mt-2">
                                <Badge
                                    className={getStatusColor(
                                        dashboard.campaign.status
                                    )}
                                >
                                    {dashboard.campaign.status}
                                </Badge>
                                <span className="text-muted-foreground">
                                    Total Spent: ₹
                                    {dashboard.campaign.spent_amount}
                                </span>
                            </div>
                        </div>
                    </div>
                    <Button asChild>
                        <Link href={`/review-campaign/${campaignId}/edit`}>
                            <Edit className="h-4 w-4 mr-2" />
                            Edit Campaign
                        </Link>
                    </Button>
                </div>

                {/* Campaign Info */}
                <Card>
                    <CardContent className="pt-6">
                        <div className="grid grid-cols-1 gap-6">
                            <div>
                                <p className="text-sm text-muted-foreground mb-1">
                                    Amazon Store URL
                                </p>
                                {campaign.amazon_config?.amazon_store_url ? (
                                    <UrlPreview
                                        url={
                                            campaign.amazon_config
                                                .amazon_store_url
                                        }
                                        className="mt-2"
                                    />
                                ) : (
                                    <p className="text-sm font-mono text-gray-400 break-all">
                                        Not set
                                    </p>
                                )}
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <p className="text-sm text-muted-foreground mb-1">
                                        Reward Amount
                                    </p>
                                    <p className="text-sm font-medium">
                                        ₹
                                        {campaign.reward_rules?.[0]?.amount ||
                                            0}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground mb-1">
                                        Created
                                    </p>
                                    <p className="text-sm font-medium">
                                        {new Date(
                                            campaign.created_at
                                        ).toLocaleDateString()}
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="flex gap-2 mt-4">
                            {campaign.require_images && (
                                <Badge variant="outline" className="text-xs">
                                    Images Required
                                </Badge>
                            )}
                            {campaign.require_verification && (
                                <Badge variant="outline" className="text-xs">
                                    Verification Required
                                </Badge>
                            )}
                        </div>
                    </CardContent>
                </Card>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <Card>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm">
                                Total Reviews
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                {dashboard.stats.total_reviews}
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm">
                                Avg Rating
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                {dashboard.stats.avg_rating > 0
                                    ? `${dashboard.stats.avg_rating.toFixed(
                                          1
                                      )}⭐`
                                    : "N/A"}
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm">
                                Pending Review
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-yellow-600">
                                {dashboard.stats.pending_submissions}
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm">Approved</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-green-600">
                                {dashboard.stats.approved_submissions}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Submissions Tabs */}
                <Tabs
                    value={activeTab}
                    onValueChange={(value) =>
                        setActiveTab(value as ReviewSubmissionStatus)
                    }
                    className="space-y-4"
                >
                    <TabsList>
                        <TabsTrigger
                            value={ReviewSubmissionStatus.SUBMITTED}
                            className="flex gap-2"
                        >
                            Review
                            <Badge variant="secondary">
                                {dashboard.stats.pending_submissions}
                            </Badge>
                        </TabsTrigger>
                        <TabsTrigger
                            value={ReviewSubmissionStatus.APPROVED}
                            className="flex gap-2"
                        >
                            Approved
                            <Badge variant="secondary">
                                {dashboard.stats.approved_submissions}
                            </Badge>
                        </TabsTrigger>
                        <TabsTrigger
                            value={ReviewSubmissionStatus.REJECTED}
                            className="flex gap-2"
                        >
                            Rejected
                            <Badge variant="secondary">
                                {dashboard.stats.rejected_submissions}
                            </Badge>
                        </TabsTrigger>
                    </TabsList>

                    {Object.values(ReviewSubmissionStatus).map((status) => (
                        <TabsContent key={status} value={status}>
                            <SubmissionsList
                                campaignId={campaignId}
                                status={status}
                                onUpdate={loadData}
                            />
                        </TabsContent>
                    ))}
                </Tabs>
            </div>
        </div>
    );
}
