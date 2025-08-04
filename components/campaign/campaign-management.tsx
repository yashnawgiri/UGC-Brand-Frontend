"use client";

import { useState, useEffect } from "react";
import { CampaignStatus, type Campaign } from "@/types/models/campaign";
import { CampaignCard } from "./campaign-card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import Link from "next/link";
import { campaignApi } from "@/lib/api/api";
import { toast } from "@/components/ui/use-toast";

export function CampaignManagement() {
    const [isLoading, setIsLoading] = useState(true);
    const [activeTab, setActiveTab] = useState<CampaignStatus>(
        CampaignStatus.ACTIVE
    );
    const [campaigns, setCampaigns] = useState<Campaign[]>([]);

    useEffect(() => {
        loadCampaigns();
    }, [activeTab]);

    const callback = () => {
        loadCampaigns();
    };

    const loadCampaigns = async () => {
        setIsLoading(true);
        try {
            const brandId = localStorage.getItem("brandId");
            if (!brandId) return;

            const response = await campaignApi.getBrandCampaigns({});
            if (response && Array.isArray(response.data)) {
                console.log("response", response.data);
                setCampaigns(response.data);
            } else {
                setCampaigns([]);
            }
        } catch (error) {
            console.error("Error loading campaigns:", error);
            toast({
                title: "Error",
                description: "Failed to load campaigns",
                variant: "destructive",
            });
        } finally {
            setIsLoading(false);
        }
    };

    if (isLoading) {
        return (
            <div className="space-y-8">
                <div className="flex items-center justify-between">
                    <div className="space-y-1">
                        <Skeleton className="h-8 w-[200px]" />
                        <Skeleton className="h-4 w-[300px]" />
                    </div>
                </div>
                <Skeleton className="h-10 w-[400px]" />
                <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                        <Skeleton key={i} className="h-[200px] w-full" />
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="container max-w-7xl space-y-8 py-8 px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">
                        Campaign Management
                    </h2>
                    <p className="text-muted-foreground">
                        Create and manage your UGC campaigns
                    </p>
                </div>
                <Button asChild>
                    <Link href="/campaign/create">
                        <Plus className="h-4 w-4 mr-2" />
                        Create New Campaign
                    </Link>
                </Button>
            </div>

            <Tabs
                value={activeTab}
                onValueChange={(value) => setActiveTab(value as CampaignStatus)}
                className="space-y-4"
            >
                <TabsList className="grid w-full grid-cols-4 lg:w-[500px]">
                    <TabsTrigger
                        value={CampaignStatus.ACTIVE}
                        className="flex gap-2"
                    >
                        Active
                        <Badge variant="secondary">
                            {
                                campaigns.filter(
                                    (campaign) =>
                                        campaign.status ===
                                        CampaignStatus.ACTIVE
                                ).length
                            }
                        </Badge>
                    </TabsTrigger>
                    <TabsTrigger
                        value={CampaignStatus.PAUSED}
                        className="flex gap-2"
                    >
                        Paused
                        <Badge variant="secondary">
                            {
                                campaigns.filter(
                                    (campaign) =>
                                        campaign.status ===
                                        CampaignStatus.PAUSED
                                ).length
                            }
                        </Badge>
                    </TabsTrigger>
                    <TabsTrigger
                        value={CampaignStatus.DRAFT}
                        className="flex gap-2"
                    >
                        Draft
                        <Badge variant="secondary">
                            {
                                campaigns.filter(
                                    (campaign) =>
                                        campaign.status === CampaignStatus.DRAFT
                                ).length
                            }
                        </Badge>
                    </TabsTrigger>
                    <TabsTrigger
                        value={CampaignStatus.COMPLETED}
                        className="flex gap-2"
                    >
                        Past
                        <Badge variant="secondary">
                            {
                                campaigns.filter(
                                    (campaign) =>
                                        campaign.status ===
                                        CampaignStatus.COMPLETED
                                ).length
                            }
                        </Badge>
                    </TabsTrigger>
                </TabsList>
                <TabsContent
                    value={CampaignStatus.ACTIVE}
                    className="space-y-4"
                >
                    {campaigns
                        .filter(
                            (campaign) =>
                                campaign.status === CampaignStatus.ACTIVE
                        )
                        .map((campaign) => (
                            <CampaignCard
                                key={campaign.id}
                                campaign={campaign}
                                variant={CampaignStatus.ACTIVE}
                                callback={callback}
                            />
                        ))}
                </TabsContent>
                <TabsContent
                    value={CampaignStatus.PAUSED}
                    className="space-y-4"
                >
                    {campaigns
                        .filter(
                            (campaign) =>
                                campaign.status === CampaignStatus.PAUSED
                        )
                        .map((campaign) => (
                            <CampaignCard
                                key={campaign.id}
                                campaign={campaign}
                                variant={CampaignStatus.PAUSED}
                                callback={callback}
                            />
                        ))}
                </TabsContent>
                <TabsContent value={CampaignStatus.DRAFT} className="space-y-4">
                    {campaigns
                        .filter(
                            (campaign) =>
                                campaign.status === CampaignStatus.DRAFT
                        )
                        .map((campaign) => (
                            <CampaignCard
                                key={campaign.id}
                                campaign={campaign}
                                variant={CampaignStatus.DRAFT}
                                callback={callback}
                            />
                        ))}
                </TabsContent>
                <TabsContent
                    value={CampaignStatus.COMPLETED}
                    className="space-y-4"
                >
                    {campaigns
                        .filter(
                            (campaign) =>
                                campaign.status === CampaignStatus.COMPLETED
                        )
                        .map((campaign) => (
                            <CampaignCard
                                key={campaign.id}
                                campaign={campaign}
                                variant={CampaignStatus.COMPLETED}
                                callback={callback}
                            />
                        ))}
                </TabsContent>
            </Tabs>
        </div>
    );
}
