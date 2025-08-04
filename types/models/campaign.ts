export enum CampaignStatus {
    DRAFT = 'DRAFT',
    ACTIVE = 'ACTIVE',
    COMPLETED = 'COMPLETED',
    PAUSED = 'PAUSED'
}

export type ContentType = 'IMAGE' | 'VIDEO';

export interface CampaignTier {
    minFollowers: number;
    maxFollowers: number | null;
    cashback: number;
    minAmount: number;
}

export interface BonusCondition {
    threshold: number;
    bonus: number;
    unit: string;
    label?: string;
}

export interface BonusRule {
    type: 'engagement' | 'virality' | 'amplification';
    enabled: boolean;
    conditions: BonusCondition[];
}

export interface CampaignMetrics {
    totalCreators: number;
    totalSubmissions: number;
    totalViews: number;
    totalLikes: number;
    totalComments: number;
    averageEngagement: number;
    maxEngagement: number;
}

export interface CampaignDates {
    startDate: Date;
    endDate: Date;
}

export interface Campaign {
    id: number;
    name: string;
    description: string;
    minFollowers: number;
    contentType: ContentType | null;
    hashtags: string[];
    status: CampaignStatus;
    tiers: CampaignTier[];
    bonusRules: BonusRule[];
    brandId: number;
    createdAt: Date;
    updatedAt: Date;
    metrics?: CampaignMetrics;
    dates?: CampaignDates;
    rewardStructure?: {
        baseReward: number;
        maxReward: number;
    };
} 