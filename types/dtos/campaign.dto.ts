import { BonusRule, CampaignTier, ContentType } from "../models/campaign";

export interface CreateCampaignDTO {
    name: string;
    description: string;
    minFollowers: number;
    contentType: ContentType | "both" | null;
    hashtags: string[];
    tiers: CampaignTier[];
    bonusRules: BonusRule[];
    startDate?: string;
    endDate?: string;
}

export interface UpdateCampaignDTO extends Partial<CreateCampaignDTO> {
    status?: "DRAFT" | "ACTIVE" | "PAUSED";
}

export interface CampaignFilters {
    status?: "ACTIVE" | "DRAFT" | "COMPLETED" | "PAUSED";
    dateRange?: {
        from: Date;
        to: Date;
    };
    search?: string;
    page?: number;
    limit?: number;
    sortBy?: string;
    sortDirection?: "asc" | "desc";
    metrics?: boolean;
}
