"use client";

import { useState, useEffect } from "react";
import { ReviewCampaignStatus, ReviewCampaign } from "@/types/review-campaign";
import { ReviewCampaignCard } from "./review-campaign-card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Plus } from "lucide-react";
import Link from "next/link";
import { ReviewCampaignService } from "@/lib/api/review-campaign.service";
import { toast } from "@/components/ui/use-toast";

export function ReviewCampaignManagement() {
    const [isLoading, setIsLoading] = useState(true);
    const [activeTab, setActiveTab] = useState<ReviewCampaignStatus>(
        ReviewCampaignStatus.ACTIVE
    );
    const [campaigns, setCampaigns] = useState<ReviewCampaign[]>([]);

    useEffect(() => {
        loadCampaigns();
    }, []);

    const loadCampaigns = async () => {
        setIsLoading(true);
        try {
            const response = await ReviewCampaignService.listCampaigns();
            if (response?.data) {
                setCampaigns(response.data.campaigns || []);
            }
        } catch (error) {
            console.error("Error loading review campaigns:", error);
            toast({
                title: "Error",
                description: "Failed to load review campaigns",
                variant: "destructive",
            });
        } finally {
            setIsLoading(false);
        }
    };

    const filteredCampaigns = campaigns.filter(
        (campaign) => campaign.status === activeTab
    );

    if (isLoading) {
        return (
            <div className="space-y-8">
                <div className="flex items-center justify-between">
                    <div className="space-y-1">
                        <Skeleton className="h-8 w-[200px]" />
                        <Skeleton className="h-4 w-[300px]" />
                    </div>
                    <Skeleton className="h-10 w-[150px]" />
                </div>
                <Skeleton className="h-10 w-[600px]" />
                <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                        <Skeleton key={i} className="h-[200px] w-full" />
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50/50">
            <div className="container max-w-7xl space-y-8 py-8 px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-3xl font-bold tracking-tight">
                            Review Campaign
                        </h2>
                        <p className="text-muted-foreground">
                            Create and manage your Amazon review campaigns
                        </p>
                    </div>
                    <Button asChild>
                        <Link href="/review-campaign/create">
                            <Plus className="h-4 w-4 mr-2" />
                            Create Campaign
                        </Link>
                    </Button>
                </div>

                <Tabs
                    value={activeTab}
                    onValueChange={(value) =>
                        setActiveTab(value as ReviewCampaignStatus)
                    }
                    className="space-y-4"
                >
                    <TabsList className="grid w-full grid-cols-4 lg:w-[700px]">
                        <TabsTrigger
                            value={ReviewCampaignStatus.ACTIVE}
                            className="flex gap-2"
                        >
                            Live
                            <Badge variant="secondary">
                                {
                                    campaigns.filter(
                                        (c) =>
                                            c.status ===
                                            ReviewCampaignStatus.ACTIVE
                                    ).length
                                }
                            </Badge>
                        </TabsTrigger>
                        <TabsTrigger
                            value={ReviewCampaignStatus.DRAFT}
                            className="flex gap-2"
                        >
                            Draft
                            <Badge variant="secondary">
                                {
                                    campaigns.filter(
                                        (c) =>
                                            c.status ===
                                            ReviewCampaignStatus.DRAFT
                                    ).length
                                }
                            </Badge>
                        </TabsTrigger>
                        <TabsTrigger
                            value={ReviewCampaignStatus.PAUSED}
                            className="flex gap-2"
                        >
                            Paused
                            <Badge variant="secondary">
                                {
                                    campaigns.filter(
                                        (c) =>
                                            c.status ===
                                            ReviewCampaignStatus.PAUSED
                                    ).length
                                }
                            </Badge>
                        </TabsTrigger>
                        <TabsTrigger
                            value={ReviewCampaignStatus.COMPLETED}
                            className="flex gap-2"
                        >
                            Completed
                            <Badge variant="secondary">
                                {
                                    campaigns.filter(
                                        (c) =>
                                            c.status ===
                                            ReviewCampaignStatus.COMPLETED
                                    ).length
                                }
                            </Badge>
                        </TabsTrigger>
                    </TabsList>

                    {[
                        ReviewCampaignStatus.ACTIVE,
                        ReviewCampaignStatus.DRAFT,
                        ReviewCampaignStatus.PAUSED,
                        ReviewCampaignStatus.COMPLETED,
                    ].map((status) => (
                        <TabsContent
                            key={status}
                            value={status}
                            className="space-y-4 mt-6"
                        >
                            {filteredCampaigns.length === 0 ? (
                                <div className="text-center py-12">
                                    <p className="text-muted-foreground">
                                        No {status.toLowerCase()} campaigns
                                        found
                                    </p>
                                    {status === ReviewCampaignStatus.DRAFT && (
                                        <Button asChild className="mt-4">
                                            <Link href="/review-campaign/create">
                                                Create Campaign
                                            </Link>
                                        </Button>
                                    )}
                                </div>
                            ) : (
                                filteredCampaigns.map((campaign) => (
                                    <ReviewCampaignCard
                                        key={campaign.id}
                                        campaign={campaign}
                                        onUpdate={loadCampaigns}
                                    />
                                ))
                            )}
                        </TabsContent>
                    ))}
                </Tabs>
            </div>
        </div>
    );
}
