"use client";

import { useState } from "react";
import {
    CalendarDays,
    Edit,
    Play,
    Pause,
    Users,
    TrendingUp,
    Clock,
    Activity,
    Power,
    Eye,
    Wallet,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "@/components/ui/use-toast";
import { Campaign, CampaignStatus } from "@/types/models/campaign";
import { campaignApi } from "@/lib/api/api";
import { CampaignPreview } from "./campaign-preview";

export function getStatusColor(status: Campaign["status"]) {
    switch (status) {
        case "ACTIVE":
            return "bg-green-500/10 text-green-500 mt-1";
        case "DRAFT":
            return "bg-orange-500/10 text-orange-500 mt-1";
        case "COMPLETED":
            return "bg-gray-500/10 text-gray-500 mt-1";
        case "PAUSED":
            return "bg-yellow-500/10 text-yellow-500 mt-1";
        default:
            return "bg-gray-500/10 text-gray-500 mt-1";
    }
}

interface CampaignCardProps {
    campaign: Campaign;
    variant: CampaignStatus;
    callback?: () => void;
}

export function CampaignCard({
    campaign,
    variant,
    callback,
}: CampaignCardProps) {
    const [showStatusDialog, setShowStatusDialog] = useState(false);
    const [showPreview, setShowPreview] = useState(false);
    const [targetStatus, setTargetStatus] = useState<CampaignStatus | null>(
        null
    );
    const [isLoading, setIsLoading] = useState(false);

    const statusMessages: Record<
        string,
        { title: string; description: string; action: string }
    > = {
        [CampaignStatus.ACTIVE]: {
            title: "Activate Campaign",
            description: "Are you sure you want to activate this campaign?",
            action: "Activate",
        },
        [CampaignStatus.PAUSED]: {
            title: "Pause Campaign",
            description:
                "Are you sure you want to pause this campaign? You can resume it later.",
            action: "Pause",
        },
        [CampaignStatus.COMPLETED]: {
            title: "Complete Campaign",
            description:
                "Are you sure you want to complete this campaign? This action cannot be undone.",
            action: "Complete",
        },
    };

    const handleStatusChange = async () => {
        if (!targetStatus) return;

        setIsLoading(true);
        try {
            await campaignApi.updateCampaignStatus(campaign.id, targetStatus);
            toast({
                title: `Campaign ${targetStatus.toLowerCase()}!`,
                description: `${
                    campaign.name
                } has been ${targetStatus.toLowerCase()}.`,
            });
            callback?.();
        } catch (error) {
            toast({
                title: "Error",
                description: `Failed to update campaign status`,
                variant: "destructive",
            });
            console.error(error);
        } finally {
            setIsLoading(false);
            setShowStatusDialog(false);
            setTargetStatus(null);
        }
    };

    const renderActions = () => {
        switch (variant) {
            case CampaignStatus.ACTIVE:
                return (
                    <div className="flex gap-2">
                        <Button
                            size="icon"
                            variant="ghost"
                            className="text-destructive"
                            onClick={() => {
                                setTargetStatus(CampaignStatus.PAUSED);
                                setShowStatusDialog(true);
                            }}
                        >
                            <Pause className="h-4 w-4" />
                        </Button>
                        <Button
                            size="icon"
                            variant="ghost"
                            onClick={() => {
                                setTargetStatus(CampaignStatus.COMPLETED);
                                setShowStatusDialog(true);
                            }}
                        >
                            <Power className="h-4 w-4" />
                        </Button>
                    </div>
                );
            case CampaignStatus.PAUSED:
                return (
                    <div className="flex gap-2">
                        <Button
                            size="icon"
                            variant="ghost"
                            onClick={() => {
                                setTargetStatus(CampaignStatus.ACTIVE);
                                setShowStatusDialog(true);
                            }}
                        >
                            <Play className="h-4 w-4" />
                        </Button>
                        <Button
                            size="icon"
                            variant="ghost"
                            onClick={() => {
                                setTargetStatus(CampaignStatus.COMPLETED);
                                setShowStatusDialog(true);
                            }}
                        >
                            <Power className="h-4 w-4" />
                        </Button>
                    </div>
                );
            case CampaignStatus.DRAFT:
                return (
                    <div className="flex gap-2">
                        <Button
                            size="icon"
                            variant="ghost"
                            onClick={() => {
                                setTargetStatus(CampaignStatus.ACTIVE);
                                setShowStatusDialog(true);
                            }}
                        >
                            <Play className="h-4 w-4" />
                        </Button>
                        <Link href={`/campaign/create?edit=${campaign.id}`}>
                            <Button size="icon" variant="ghost">
                                <Edit className="h-4 w-4" />
                            </Button>
                        </Link>
                    </div>
                );
            default:
                return null;
        }
    };

    const getDuration = (start: Date, end?: Date) => {
        const startDate = new Date(start);
        const endDate = end ? new Date(end) : new Date();
        return Math.ceil(
            (endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)
        );
    };

    return (
        <Card className="group hover:shadow-md transition-all duration-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <div className="space-y-1">
                    <div className="flex items-center gap-2 mb-4">
                        <h3 className="text-xl font-semibold leading-none tracking-tight mr-2">
                            {campaign.name}
                        </h3>
                        <Badge className={getStatusColor(campaign.status)}>
                            {campaign.status.charAt(0) +
                                campaign.status.slice(1).toLowerCase()}
                        </Badge>
                    </div>
                    {campaign.dates?.startDate && (
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <CalendarDays className="h-4 w-4" />
                            <span>
                                {new Date(
                                    campaign.dates.startDate
                                ).toLocaleDateString()}
                                {campaign.dates.endDate && (
                                    <>
                                        {" - "}
                                        {new Date(
                                            campaign.dates.endDate
                                        ).toLocaleDateString()}
                                        {" • "}
                                        {getDuration(
                                            campaign.dates.startDate,
                                            campaign.dates.endDate
                                        )}{" "}
                                        days
                                    </>
                                )}
                            </span>
                        </div>
                    )}
                </div>

                <div className="flex gap-2">
                    <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => setShowPreview(true)}
                    >
                        <Eye className="h-4 w-4" />
                    </Button>
                    {renderActions()}
                </div>
            </CardHeader>

            <CardContent>
                {(variant === CampaignStatus.DRAFT || !campaign.metrics) && (
                    <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="flex items-center gap-2">
                                <Wallet className="h-4 w-4 text-muted-foreground" />
                                <span className="text-sm text-muted-foreground">
                                    ₹{campaign.rewardStructure?.baseReward} - ₹
                                    {campaign.rewardStructure?.maxReward}
                                </span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Users className="h-4 w-4 text-muted-foreground" />
                                <span className="text-sm text-muted-foreground">
                                    Min. {campaign.minFollowers} followers
                                </span>
                            </div>
                        </div>
                        {campaign.hashtags.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                                {campaign.hashtags.map((tag, i) => (
                                    <Badge key={i} variant="secondary">
                                        {tag}
                                    </Badge>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {(variant === CampaignStatus.ACTIVE ||
                    variant === CampaignStatus.PAUSED ||
                    variant === CampaignStatus.COMPLETED) &&
                    campaign.metrics && (
                        <div className="mt-4 grid grid-cols-4 gap-4">
                            <MetricCard
                                icon={<Users className="h-4 w-4" />}
                                label="Creators"
                                value={campaign.metrics.totalCreators ?? 0}
                            />
                            <MetricCard
                                icon={<TrendingUp className="h-4 w-4" />}
                                label="Engagement"
                                value={`${campaign.metrics.averageEngagement}%`}
                                subtitle={`Max: ${campaign.metrics.maxEngagement}%`}
                            />
                            <MetricCard
                                icon={<Clock className="h-4 w-4" />}
                                label="Submissions"
                                value={campaign.metrics.totalSubmissions ?? 0}
                            />
                            <MetricCard
                                icon={<Activity className="h-4 w-4" />}
                                label="Interactions"
                                value={
                                    (campaign.metrics.totalLikes ?? 0) +
                                    (campaign.metrics.totalComments ?? 0)
                                }
                                subtitle={`${
                                    campaign.metrics.totalViews ?? 0
                                } views`}
                            />
                        </div>
                    )}
            </CardContent>

            <Dialog open={showStatusDialog} onOpenChange={setShowStatusDialog}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>
                            {statusMessages[targetStatus!]?.title}
                        </DialogTitle>
                        <DialogDescription>
                            {statusMessages[targetStatus!]?.description}
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button
                            variant="outline"
                            onClick={() => setShowStatusDialog(false)}
                            disabled={isLoading}
                        >
                            Cancel
                        </Button>
                        <Button
                            onClick={handleStatusChange}
                            disabled={isLoading}
                        >
                            {isLoading
                                ? "Processing..."
                                : statusMessages[targetStatus!]?.action}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {showPreview && (
                <CampaignPreview
                    campaign={campaign}
                    onClose={() => setShowPreview(false)}
                    callback={callback}
                />
            )}
        </Card>
    );
}

interface MetricCardProps {
    icon: React.ReactNode;
    label: string;
    value: number | string;
    subtitle?: string;
}

export function MetricCard({ icon, label, value, subtitle }: MetricCardProps) {
    return (
        <div className="space-y-1">
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
                {icon}
                <span>{label}</span>
            </div>
            <p className="text-2xl font-bold">{value}</p>
            {subtitle && (
                <p className="text-sm text-muted-foreground">{subtitle}</p>
            )}
        </div>
    );
}
