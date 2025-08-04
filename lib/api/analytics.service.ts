import { ApiResult } from "@/types/api/response";
import {
    AnalyticsFilters,
    BrandAnalyticsResponse,
    CampaignAnalyticsResponse,
    CampaignOption,
    PerformanceTrendPoint,
} from "@/types/dtos/analytics.dto";
import { apiClient } from "./client";

export class AnalyticsService {
    /**
     * Get overall brand analytics dashboard data
     */
    static async getBrandAnalytics(): ApiResult<BrandAnalyticsResponse> {
        try {
            return await apiClient.get<BrandAnalyticsResponse>(
                "/brands/analytics"
            );
        } catch (error) {
            console.error("Failed to fetch brand analytics:", error);
            throw error;
        }
    }

    /**
     * Get analytics and progress for a specific campaign
     */
    static async getCampaignAnalytics(
        campaignId: number
    ): ApiResult<CampaignAnalyticsResponse> {
        try {
            return await apiClient.get<CampaignAnalyticsResponse>(
                `/brands/analytics/campaigns/${campaignId}`
            );
        } catch (error) {
            console.error(
                `Failed to fetch campaign analytics for ${campaignId}:`,
                error
            );
            throw error;
        }
    }

    /**
     * Get performance trends data for charts
     */
    static async getPerformanceTrends(
        filters?: AnalyticsFilters
    ): ApiResult<PerformanceTrendPoint[]> {
        try {
            return await apiClient.get<PerformanceTrendPoint[]>(
                "/brands/analytics/trends",
                {
                    params: filters,
                }
            );
        } catch (error) {
            console.error("Failed to fetch performance trends:", error);
            throw error;
        }
    }

    /**
     * Get campaigns for dropdown selection
     * This reuses the existing campaign service endpoint but returns simplified data
     */
    static async getCampaignsForDropdown(): ApiResult<CampaignOption[]> {
        try {
            // Get campaigns from the existing endpoint
            const response = await apiClient.get<{ data: any[] }>("/campaigns");

            // Transform the data to match our CampaignOption interface
            const campaigns: CampaignOption[] =
                response.data?.data?.map((campaign: any) => ({
                    id: campaign.id,
                    name: campaign.name,
                    status: campaign.status,
                })) || [];

            return {
                data: campaigns,
                status: response.status,
            };
        } catch (error) {
            console.error("Failed to fetch campaigns for dropdown:", error);
            throw error;
        }
    }
}
