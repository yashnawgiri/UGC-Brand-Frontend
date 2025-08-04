export enum ReviewCampaignStatus {
    DRAFT = "DRAFT",
    ACTIVE = "ACTIVE",
    PAUSED = "PAUSED",
    COMPLETED = "COMPLETED",
}

export enum ReviewSubmissionStatus {
    SUBMITTED = "SUBMITTED",
    APPROVED = "APPROVED",
    REJECTED = "REJECTED",
}

export interface ReviewCampaign {
    id: number;
    name: string;
    brand_id: number;
    status: ReviewCampaignStatus;
    amazon_config: {
        amazon_store_url: string;
    };
    reward_rules: Array<{
        type: string;
        amount: number;
    }>;
    require_images: boolean;
    require_verification: boolean;
    created_at: string;
    updated_at: string;
    submission_count?: number;
    total_spent?: number;
}

export interface CreateReviewCampaignDto {
    name: string;
    amazon_store_url: string;
    reward_amount: number;
    require_images?: boolean;
    require_verification?: boolean;
}

export interface UpdateReviewCampaignDto {
    name?: string;
    amazon_store_url?: string;
    reward_amount?: number;
    require_images?: boolean;
    require_verification?: boolean;
    status?: ReviewCampaignStatus;
}

export interface ReviewSubmission {
    id: number;
    review_campaign_id: number;
    creator_id: number;
    review_id?: number;
    status: ReviewSubmissionStatus;
    order_id?: string;
    submitted_at: string;
    verified_at?: string;
    reward_amount: number;
    created_at: string;
    updated_at: string;
    creator?: {
        id: number;
        first_name: string;
        last_name: string;
        email: string;
        username?: string;
    };
    review?: {
        id: number;
        url: string;
        rating: number;
        review_text: string;
        review_title?: string;
        date: string;
        user_id: string;
    };
}

export interface CampaignDashboard {
    campaign: {
        id: number;
        name: string;
        status: ReviewCampaignStatus;
        spent_amount: number;
    };
    stats: {
        total_submissions: number;
        approved_submissions: number;
        pending_submissions: number;
        rejected_submissions: number;
        avg_rating: number;
        total_reviews: number;
    };
    recent_submissions: any[];
}

export interface ReviewCampaignListResponse {
    campaigns: ReviewCampaign[];
    total: number;
    page: number;
    limit: number;
}

export interface ReviewSubmissionListResponse {
    submissions: ReviewSubmission[];
    total: number;
    page: number;
    limit: number;
    stats: {
        total_submissions: number;
        approved: number;
        pending: number;
        rejected: number;
        total_rewards_paid: number;
    };
}

export interface UpdateSubmissionStatusDto {
    status: "APPROVED" | "REJECTED";
    rejection_reason?: string;
}
