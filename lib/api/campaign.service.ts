import {
    ApiPaginatedResponse,
    ApiResponse,
    ApiResult,
} from "@/types/api/response";
import {
    CampaignFilters,
    CreateCampaignDTO,
    UpdateCampaignDTO,
} from "@/types/dtos/campaign.dto";
import { Campaign } from "@/types/models/campaign";
import { apiClient } from "./client";

export class CampaignService {
    static async getCampaigns(
        filters?: CampaignFilters
    ): ApiResult<ApiPaginatedResponse<Campaign>> {
        try {
            return await apiClient.get<ApiPaginatedResponse<Campaign>>(
                "/campaigns",
                {
                    params: filters,
                }
            );
        } catch (error) {
            console.error("Failed to fetch campaigns:", error);
            throw error;
        }
    }

    static async getCampaign(id: number): ApiResult<Campaign> {
        try {
            const response = await apiClient.get<Campaign>(
                `${"/campaigns"}/${id}`
            );

            if (!response.data && typeof response.data === "object") {
                const normalizedResponse: ApiResponse<Campaign> = {
                    data: response.data as unknown as Campaign,
                    status: response.status,
                };
                return normalizedResponse;
            }

            return response;
        } catch (error) {
            console.error(`Failed to fetch campaign ${id}:`, error);
            throw error;
        }
    }

    static async createCampaign(data: CreateCampaignDTO): ApiResult<Campaign> {
        try {
            return await apiClient.post<Campaign>("/campaigns", data);
        } catch (error) {
            console.error("Failed to create campaign:", error);
            throw error;
        }
    }

    static async updateCampaign(
        id: number,
        data: UpdateCampaignDTO
    ): ApiResult<Campaign> {
        try {
            return await apiClient.put<Campaign>(`${"/campaigns"}/${id}`, data);
        } catch (error) {
            console.error(`Failed to update campaign ${id}:`, error);
            throw error;
        }
    }

    static async deleteCampaign(id: number): ApiResult<void> {
        try {
            return await apiClient.delete<void>(`/campaigns/${id}`);
        } catch (error) {
            console.error(`Failed to delete campaign ${id}:`, error);
            throw error;
        }
    }

    static async pauseCampaign(id: number): ApiResult<Campaign> {
        try {
            return await apiClient.patch<Campaign>(
                `${"/campaigns"}/${id}/status`,
                {
                    status: "PAUSED",
                }
            );
        } catch (error) {
            console.error(`Failed to pause campaign ${id}:`, error);
            throw error;
        }
    }

    static async resumeCampaign(id: number): ApiResult<Campaign> {
        try {
            return await apiClient.patch<Campaign>(
                `${"/campaigns"}/${id}/status`,
                {
                    status: "ACTIVE",
                }
            );
        } catch (error) {
            console.error(`Failed to resume campaign ${id}:`, error);
            throw error;
        }
    }

    static async updateCampaignStatus(
        id: number,
        status: string
    ): ApiResult<Campaign> {
        try {
            return await apiClient.patch<Campaign>(
                `${"/campaigns"}/${id}/status`,
                {
                    status: status,
                }
            );
        } catch (error) {
            console.error(`Failed to update campaign status ${id}:`, error);
            throw error;
        }
    }
}
