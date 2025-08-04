/**
 * Analytics DTOs for Brand Analytics APIs
 * These interfaces match the backend analytics.dto.ts structure
 */

export interface BrandAnalyticsResponse {
    // Overview metrics (top cards in UI)
    totalSubmissions: number;
    submissionGrowth: string; // e.g., "+20.1% from last month"
    activeCreators: number;
    creatorsGrowth: string; // e.g., "+10.5% from last month"
    totalViews: number;
    viewsGrowth: string; // e.g., "+35.2% from last month"
    avgEngagementRate: number;
    engagementGrowth: string; // e.g., "+2.3% from last month"

    // Campaign summary
    activeCampaigns: number;
    completedCampaigns: number;
    totalCampaigns: number;
}

export interface CampaignAnalyticsResponse {
    // Campaign specific metrics
    campaignId: number;
    campaignName: string;
    status: string;
    submissionProgress: {
        current: number;
        target: number;
        percentage: number;
    };
    activeCreators: number;
    avgEngagement: number;
    totalViews: number;
    totalLikes: number;
    totalComments: number;
    totalShares: number;
    // Progress details (merged from CampaignProgressResponse)
    daysRemaining?: number;
    estimatedCompletion?: string;
}

export interface PerformanceTrendPoint {
    date: string; // ISO date string
    submissions: number;
    views: number;
    likes: number;
    comments: number;
    shares: number;
    engagementRate: number;
}

export interface AnalyticsFilters {
    period?: "7d" | "30d" | "90d";
    campaignId?: number;
}

// Simple campaign interface for dropdown
export interface CampaignOption {
    id: number;
    name: string;
    status: string;
}
