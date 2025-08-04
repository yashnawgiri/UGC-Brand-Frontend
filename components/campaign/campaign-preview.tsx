import { useState } from "react";
import {
    Edit2,
    X,
    Check,
    Users,
    TrendingUp,
    Clock,
    Activity,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "@/components/ui/use-toast";
import { Campaign, CampaignStatus } from "@/types/models/campaign";
import { Badge } from "@/components/ui/badge";
import { campaignApi } from "@/lib/api/api";
import { getStatusColor, MetricCard } from "./campaign-card";

interface CampaignPreviewProps {
    campaign: Campaign;
    onClose: () => void;
    callback?: () => void;
}

export function CampaignPreview({
    campaign,
    onClose,
    callback,
}: CampaignPreviewProps) {
    const [isEditing, setIsEditing] = useState(false);
    const [name, setName] = useState(campaign.name);
    const [description, setDescription] = useState(campaign.description);
    const [isLoading, setIsLoading] = useState(false);

    const handleSave = async () => {
        setIsLoading(true);
        try {
            await campaignApi.updateCampaign(campaign.id, {
                name,
                description,
                minFollowers: campaign.minFollowers,
                contentType: campaign.contentType,
                hashtags: campaign.hashtags,
                tiers: campaign.tiers,
                bonusRules: campaign.bonusRules,
            });
            toast({
                title: "Campaign updated",
                description: "Campaign details have been updated successfully.",
            });
            callback?.();
            setIsEditing(false);
        } catch (error) {
            toast({
                title: "Error",
                description: "Failed to update campaign",
                variant: "destructive",
            });
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    const canEdit = [CampaignStatus.ACTIVE, CampaignStatus.PAUSED].includes(
        campaign.status
    );

    return (
        <Dialog open onOpenChange={onClose}>
            <DialogContent className="max-w-3xl">
                <DialogHeader>
                    <div className="flex items-center ">
                        <DialogTitle>Campaign Details</DialogTitle>
                        {canEdit && !isEditing && (
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => setIsEditing(true)}
                            >
                                <Edit2 className="h-4 w-4" />
                            </Button>
                        )}
                    </div>
                </DialogHeader>

                <div className="space-y-6">
                    {isEditing ? (
                        <div className="space-y-4">
                            <div>
                                <Input
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="Campaign Name"
                                />
                            </div>
                            <div>
                                <Textarea
                                    value={description}
                                    onChange={(e) =>
                                        setDescription(e.target.value)
                                    }
                                    placeholder="Campaign Description"
                                    rows={4}
                                />
                            </div>
                            <div className="flex justify-end gap-2">
                                <Button
                                    variant="outline"
                                    onClick={() => setIsEditing(false)}
                                    disabled={isLoading}
                                >
                                    <X className="h-4 w-4 mr-2" />
                                    Cancel
                                </Button>
                                <Button
                                    onClick={handleSave}
                                    disabled={isLoading}
                                >
                                    <Check className="h-4 w-4 mr-2" />
                                    Save Changes
                                </Button>
                            </div>
                        </div>
                    ) : (
                        <>
                            <div className="space-y-2">
                                <h3 className="text-lg font-semibold">
                                    {name}
                                </h3>
                                <p className="text-muted-foreground">
                                    {description}
                                </p>
                            </div>

                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-4">
                                    <div>
                                        <h4 className="font-medium mb-2">
                                            Campaign Status
                                        </h4>
                                        <Badge
                                            className={getStatusColor(
                                                campaign.status
                                            )}
                                        >
                                            {campaign.status}
                                        </Badge>
                                    </div>

                                    <div>
                                        <h4 className="font-medium mb-2">
                                            Duration
                                        </h4>
                                        {campaign.dates?.startDate ? (
                                            <p>
                                                {new Date(
                                                    campaign.dates.startDate
                                                ).toLocaleDateString()}{" "}
                                                -
                                                {campaign.dates.endDate
                                                    ? new Date(
                                                          campaign.dates.endDate
                                                      ).toLocaleDateString()
                                                    : "Ongoing"}
                                            </p>
                                        ) : (
                                            <p>Not started</p>
                                        )}
                                    </div>

                                    <div>
                                        <h4 className="font-medium mb-2">
                                            Reward Structure
                                        </h4>
                                        <p>
                                            ₹
                                            {
                                                campaign.rewardStructure
                                                    ?.baseReward
                                            }{" "}
                                            - ₹
                                            {
                                                campaign.rewardStructure
                                                    ?.maxReward
                                            }
                                        </p>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <div>
                                        <h4 className="font-medium mb-2">
                                            Requirements
                                        </h4>
                                        <ul className="space-y-1">
                                            <li>
                                                Minimum{" "}
                                                {campaign.minFollowers.toLocaleString()}{" "}
                                                followers
                                            </li>
                                            <li>
                                                Content Type:{" "}
                                                {campaign.contentType}
                                            </li>
                                        </ul>
                                    </div>

                                    {campaign.hashtags.length > 0 && (
                                        <div>
                                            <h4 className="font-medium mb-2">
                                                Required Hashtags
                                            </h4>
                                            <div className="flex flex-wrap gap-2">
                                                {campaign.hashtags.map(
                                                    (tag, i) => (
                                                        <Badge
                                                            key={i}
                                                            variant="secondary"
                                                        >
                                                            #{tag}
                                                        </Badge>
                                                    )
                                                )}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {campaign.metrics && (
                                <div>
                                    <h4 className="font-medium mb-4">
                                        Campaign Performance
                                    </h4>
                                    <div className="grid grid-cols-4 gap-4">
                                        <MetricCard
                                            icon={<Users className="h-4 w-4" />}
                                            label="Creators"
                                            value={
                                                campaign.metrics
                                                    .totalCreators ?? 0
                                            }
                                        />
                                        <MetricCard
                                            icon={
                                                <TrendingUp className="h-4 w-4" />
                                            }
                                            label="Engagement"
                                            value={`${campaign.metrics.averageEngagement}%`}
                                            subtitle={`Max: ${campaign.metrics.maxEngagement}%`}
                                        />
                                        <MetricCard
                                            icon={<Clock className="h-4 w-4" />}
                                            label="Submissions"
                                            value={
                                                campaign.metrics
                                                    .totalSubmissions ?? 0
                                            }
                                        />
                                        <MetricCard
                                            icon={
                                                <Activity className="h-4 w-4" />
                                            }
                                            label="Interactions"
                                            value={
                                                (campaign.metrics.totalLikes ??
                                                    0) +
                                                (campaign.metrics
                                                    .totalComments ?? 0)
                                            }
                                            subtitle={`${campaign.metrics.totalViews} views`}
                                        />
                                    </div>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </DialogContent>
        </Dialog>
    );
}
