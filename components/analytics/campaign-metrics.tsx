import { Progress } from "@/components/ui/progress";
import { CampaignAnalyticsResponse } from "@/types/dtos/analytics.dto";
import {
    MessageSquare,
    Share2,
    ThumbsUp,
    TrendingUp,
    Users,
    Video,
} from "lucide-react";

interface CampaignMetricsProps {
    campaignData: CampaignAnalyticsResponse | null;
    selectedCampaignName: string;
}

export function CampaignMetrics({
    campaignData,
    selectedCampaignName,
}: CampaignMetricsProps) {
    // Show message if no campaign selected
    if (!campaignData) {
        return (
            <div className="space-y-6">
                <div className="text-center text-muted-foreground py-8">
                    {selectedCampaignName
                        ? `Loading campaign data for ${selectedCampaignName}...`
                        : "Please select a campaign to view metrics"}
                </div>
            </div>
        );
    }

    const metrics = {
        submissions: campaignData.submissionProgress.current,
        targetSubmissions: campaignData.submissionProgress.target,
        creators: campaignData.activeCreators,
        avgEngagement: campaignData.avgEngagement,
        views: campaignData.totalViews,
        likes: campaignData.totalLikes,
        comments: campaignData.totalComments,
        shares: campaignData.totalShares,
    };

    return (
        <div className="space-y-6">
            <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">
                        Submission Progress
                    </span>
                    <span className="font-medium">
                        {metrics.submissions} / {metrics.targetSubmissions}
                    </span>
                </div>
                <Progress
                    value={
                        (metrics.submissions / metrics.targetSubmissions) * 100
                    }
                    className="h-2"
                />
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2 rounded-lg border p-4">
                    <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm font-medium">
                            Active Creators
                        </span>
                    </div>
                    <div className="text-2xl font-bold">{metrics.creators}</div>
                </div>

                <div className="space-y-2 rounded-lg border p-4">
                    <div className="flex items-center gap-2">
                        <TrendingUp className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm font-medium">
                            Avg. Engagement
                        </span>
                    </div>
                    <div className="text-2xl font-bold">
                        {metrics.avgEngagement}%
                    </div>
                </div>

                <div className="space-y-2 rounded-lg border p-4">
                    <div className="flex items-center gap-2">
                        <Video className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm font-medium">Total Views</span>
                    </div>
                    <div className="text-2xl font-bold">
                        {metrics.views.toLocaleString()}
                    </div>
                </div>

                <div className="space-y-2 rounded-lg border p-4">
                    <div className="flex items-center gap-2">
                        <ThumbsUp className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm font-medium">Total Likes</span>
                    </div>
                    <div className="text-2xl font-bold">
                        {metrics.likes.toLocaleString()}
                    </div>
                </div>

                <div className="space-y-2 rounded-lg border p-4">
                    <div className="flex items-center gap-2">
                        <MessageSquare className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm font-medium">Comments</span>
                    </div>
                    <div className="text-2xl font-bold">
                        {metrics.comments.toLocaleString()}
                    </div>
                </div>

                <div className="space-y-2 rounded-lg border p-4">
                    <div className="flex items-center gap-2">
                        <Share2 className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm font-medium">Shares</span>
                    </div>
                    <div className="text-2xl font-bold">
                        {metrics.shares.toLocaleString()}
                    </div>
                </div>
            </div>
        </div>
    );
}
