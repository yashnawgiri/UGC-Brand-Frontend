"use client";

import { ReviewCampaign, ReviewCampaignStatus } from "@/types/review-campaign";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Eye, Edit, Play, Pause, CheckCircle } from "lucide-react";
import Link from "next/link";
import { ReviewCampaignService } from "@/lib/api/review-campaign.service";
import { toast } from "@/components/ui/use-toast";

interface ReviewCampaignCardProps {
    campaign: ReviewCampaign;
    onUpdate: () => void;
}

export function ReviewCampaignCard({
    campaign,
    onUpdate,
}: ReviewCampaignCardProps) {
    const getStatusColor = (status: ReviewCampaignStatus) => {
        switch (status) {
            case ReviewCampaignStatus.ACTIVE:
                return "bg-green-100 text-green-800";
            case ReviewCampaignStatus.DRAFT:
                return "bg-gray-100 text-gray-800";
            case ReviewCampaignStatus.PAUSED:
                return "bg-yellow-100 text-yellow-800";
            case ReviewCampaignStatus.COMPLETED:
                return "bg-blue-100 text-blue-800";
            default:
                return "bg-gray-100 text-gray-800";
        }
    };

    const handleStatusChange = async (newStatus: ReviewCampaignStatus) => {
        try {
            await ReviewCampaignService.updateCampaign(campaign.id, {
                status: newStatus,
            });
            toast({
                title: "Success",
                description: `Campaign status updated to ${newStatus.toLowerCase()}`,
            });
            onUpdate();
        } catch (error) {
            toast({
                title: "Error",
                description: "Failed to update campaign status",
                variant: "destructive",
            });
        }
    };

    const canActivate =
        campaign.status === ReviewCampaignStatus.DRAFT ||
        campaign.status === ReviewCampaignStatus.PAUSED;
    const canPause = campaign.status === ReviewCampaignStatus.ACTIVE;
    const canComplete =
        campaign.status === ReviewCampaignStatus.ACTIVE ||
        campaign.status === ReviewCampaignStatus.PAUSED;

    const handleCardClick = () => {
        window.location.href = `/review-campaign/${campaign.id}`;
    };

    return (
        <Card
            className="hover:shadow-md transition-shadow cursor-pointer"
            onClick={handleCardClick}
        >
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                <div className="flex-1">
                    <CardTitle className="text-lg">{campaign.name}</CardTitle>
                    <div className="flex items-center gap-4 mt-2">
                        <Badge className={getStatusColor(campaign.status)}>
                            {campaign.status}
                        </Badge>
                        <span className="text-sm text-muted-foreground">
                            Reward: ₹{campaign.reward_rules?.[0]?.amount || 0}
                        </span>
                    </div>
                </div>
                <div
                    className="flex items-center gap-2"
                    onClick={(e) => e.stopPropagation()}
                >
                    <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0"
                        asChild
                    >
                        <Link href={`/review-campaign/${campaign.id}`}>
                            <Eye className="h-4 w-4" />
                        </Link>
                    </Button>
                    <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0"
                        asChild
                    >
                        <Link href={`/review-campaign/${campaign.id}/edit`}>
                            <Edit className="h-4 w-4" />
                        </Link>
                    </Button>
                    {canActivate && (
                        <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0 text-green-600 hover:text-green-700"
                            onClick={(e) => {
                                e.stopPropagation();
                                handleStatusChange(ReviewCampaignStatus.ACTIVE);
                            }}
                        >
                            <Play className="h-4 w-4" />
                        </Button>
                    )}
                    {canPause && (
                        <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0 text-yellow-600 hover:text-yellow-700"
                            onClick={(e) => {
                                e.stopPropagation();
                                handleStatusChange(ReviewCampaignStatus.PAUSED);
                            }}
                        >
                            <Pause className="h-4 w-4" />
                        </Button>
                    )}
                    {canComplete && (
                        <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0 text-blue-600 hover:text-blue-700"
                            onClick={(e) => {
                                e.stopPropagation();
                                handleStatusChange(
                                    ReviewCampaignStatus.COMPLETED
                                );
                            }}
                        >
                            <CheckCircle className="h-4 w-4" />
                        </Button>
                    )}
                </div>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                        <p className="text-muted-foreground">Submissions</p>
                        <p className="font-medium">
                            {campaign.submission_count || 0}
                        </p>
                    </div>
                    <div>
                        <p className="text-muted-foreground">Total Spent</p>
                        <p className="font-medium">
                            ₹{campaign.total_spent || 0}
                        </p>
                    </div>
                    <div>
                        <p className="text-muted-foreground">Created</p>
                        <p className="font-medium">
                            {new Date(campaign.created_at).toLocaleDateString()}
                        </p>
                    </div>
                </div>
                <div className="mt-4">
                    <p className="text-sm text-muted-foreground mb-1">
                        Amazon Store
                    </p>
                    {campaign.amazon_config?.amazon_store_url ? (
                        <a
                            href={campaign.amazon_config.amazon_store_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm font-mono text-blue-600 hover:text-blue-800 underline hover:underline-offset-2 truncate block"
                        >
                            {campaign.amazon_config.amazon_store_url}
                        </a>
                    ) : (
                        <p className="text-sm font-mono text-gray-400 truncate">
                            Not set
                        </p>
                    )}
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
    );
}
