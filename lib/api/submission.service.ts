import { apiClient } from "./client";

import { ApiPaginatedResponse, ApiResult } from "@/types/api/response";
import {
    ReviewSubmissionDTO,
    SubmissionFilters,
    SubmissionResponse,
} from "@/types/submission";

export class SubmissionService {
    /**
     * Get submissions for a campaign
     */
    static async getSubmissions(
        campaignId: number,
        filters: SubmissionFilters
    ): Promise<ApiPaginatedResponse<SubmissionResponse>> {
        try {
            return await apiClient.getPaginated(
                `brand/campaigns/${campaignId}/submissions`,
                {
                    params: filters,
                }
            );
        } catch (error) {
            console.error(
                `Failed to fetch submissions for campaign ${campaignId}:`,
                error
            );
            throw error;
        }
    }

    /**
     * Review a submission (approve/reject/request revision)
     */
    static async reviewSubmission(
        submissionId: number,
        data: ReviewSubmissionDTO
    ): ApiResult<void> {
        try {
            return await apiClient.put(
                `brand/submissions/${submissionId}/review`,
                data
            );
        } catch (error) {
            console.error(
                `Failed to review submission ${submissionId}:`,
                error
            );
            throw error;
        }
    }
    static async refreshPost(postId: number): ApiResult<void> {
        try {
            return await apiClient.post(`brand/submissions/${postId}/refresh`);
        } catch (error) {
            console.error(`Failed to refresh post ${postId}:`, error);
            throw error;
        }
    }
}
