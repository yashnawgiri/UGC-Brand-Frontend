export enum CampaignStatus {
    DRAFT = "DRAFT",
    ACTIVE = "ACTIVE",
    COMPLETED = "COMPLETED",
    PAUSED = "PAUSED",
}

export type ContentType = "IMAGE" | "VIDEO";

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
    type: "engagement" | "virality" | "amplification";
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

export interface CampaignFormData {
    name: string;
    description: string;
    minFollowers: string;
    contentType: ContentType | null;
    hashtags: string[];
    tiers: CampaignTier[];
    bonusRules: BonusRule[];
}

export const defaultFollowerTiers: CampaignTier[] = [
    { minFollowers: 1000, maxFollowers: 1999, cashback: 5, minAmount: 50 },
    { minFollowers: 2000, maxFollowers: 4999, cashback: 10, minAmount: 100 },
    { minFollowers: 5000, maxFollowers: null, cashback: 20, minAmount: 200 },
];

export const bonusRules: BonusRule[] = [
    {
        type: "engagement",
        enabled: true,
        conditions: [
            { threshold: 5, bonus: 100, unit: "%" },
            { threshold: 10, bonus: 1000, unit: "%" },
        ],
    },
    {
        type: "virality",
        enabled: true,
        conditions: [
            { threshold: 50000, bonus: 1000, unit: "views" },
            { threshold: 100000, bonus: 3000, unit: "views" },
        ],
    },
    {
        type: "amplification",
        enabled: true,
        conditions: [
            {
                threshold: -1,
                bonus: 2000,
                unit: "repost",
                label: "Reel reposted by brand",
            },
        ],
    },
];
