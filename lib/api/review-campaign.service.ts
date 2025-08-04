import { ApiResult } from "@/types/api/response";
import {
    ReviewCampaign,
    CreateReviewCampaignDto,
    UpdateReviewCampaignDto,
    ReviewSubmission,
    CampaignDashboard,
    ReviewCampaignListResponse,
    ReviewSubmissionListResponse,
    ReviewSubmissionStatus,
    UpdateSubmissionStatusDto,
} from "@/types/review-campaign";
import { apiClient } from "./client";

export class ReviewCampaignService {
    static async createCampaign(
        data: CreateReviewCampaignDto
    ): ApiResult<ReviewCampaign> {
        try {
            return await apiClient.post<ReviewCampaign>(
                "/brand/review-campaigns",
                data
            );
        } catch (error) {
            console.error("Failed to create review campaign:", error);
            throw error;
        }
    }

    static async listCampaigns(
        page = 1,
        limit = 10
    ): ApiResult<ReviewCampaignListResponse> {
        try {
            return await apiClient.get<ReviewCampaignListResponse>(
                "/brand/review-campaigns",
                {
                    params: { page, limit },
                }
            );
        } catch (error) {
            console.error("Failed to fetch review campaigns:", error);
            throw error;
        }
    }

    static async getCampaign(id: number): ApiResult<ReviewCampaign> {
        try {
            return await apiClient.get<ReviewCampaign>(
                `/brand/review-campaigns/${id}`
            );
        } catch (error) {
            console.error(`Failed to fetch campaign ${id}:`, error);
            throw error;
        }
    }

    static async updateCampaign(
        id: number,
        data: UpdateReviewCampaignDto
    ): ApiResult<ReviewCampaign> {
        try {
            return await apiClient.put<ReviewCampaign>(
                `/brand/review-campaigns/${id}`,
                data
            );
        } catch (error) {
            console.error(`Failed to update campaign ${id}:`, error);
            throw error;
        }
    }

    static async getCampaignDashboard(
        id: number
    ): ApiResult<CampaignDashboard> {
        try {
            return await apiClient.get<CampaignDashboard>(
                `/brand/review-campaigns/${id}/dashboard`
            );
        } catch (error) {
            console.error(
                `Failed to fetch dashboard for campaign ${id}:`,
                error
            );
            throw error;
        }
    }

    static async getSubmissions(
        campaignId: number,
        page = 1,
        limit = 10,
        status?: ReviewSubmissionStatus
    ): ApiResult<ReviewSubmissionListResponse> {
        try {
            const params: any = { page, limit };
            if (status) params.status = status;

            return await apiClient.get<ReviewSubmissionListResponse>(
                `/brand/review-campaigns/${campaignId}/submissions`,
                { params }
            );
        } catch (error) {
            console.error("Failed to fetch submissions:", error);
            throw error;
        }
    }

    static async updateSubmissionStatus(
        submissionId: number,
        data: UpdateSubmissionStatusDto
    ): ApiResult<void> {
        try {
            return await apiClient.put<void>(
                `/brand/review-campaigns/submissions/${submissionId}/status`,
                data
            );
        } catch (error) {
            console.error("Failed to update submission status:", error);
            throw error;
        }
    }

    static async getSubmissionDetails(
        submissionId: number
    ): ApiResult<ReviewSubmission> {
        try {
            return await apiClient.get<ReviewSubmission>(
                `/brand/review-campaigns/submissions/${submissionId}`
            );
        } catch (error) {
            console.error(`Failed to fetch submission ${submissionId}:`, error);
            throw error;
        }
    }
}
