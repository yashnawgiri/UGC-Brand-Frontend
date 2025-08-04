import { ContentType } from "@/types/models/campaign";

export enum SubmissionStatus {
    CREATED = "CREATED",
    APPROVED = "APPROVED",
    REJECTED = "REJECTED",
    REVISION_REQUESTED = "REVISION_REQUESTED",
}

export interface Creator {
    id: string;
    name: string;
    handle: string;
    avatarUrl?: string;
    followers: number;
    email?: string;
}

export interface Submission {
    id: number;
    type: ContentType;
    url: string;
    thumbnailUrl?: string;
    mediaUrl: string;
    status: SubmissionStatus;
    caption?: string;
    views: number;
    likes: number;
    comments: number;
    postedDate?: string;
    approvalDate?: string;
    rejectionDate?: string;
    rejectionReason?: string;
    revisionNotes?: string;
    tags: string[];
    creatorId: number;
    campaignId: number;
    createdAt: string;
    updatedAt: string;
    creator: Creator;
}

export interface SubmissionResponse {
    data: Submission[];
    total: number;
    page: number;
    limit: number;
}

export interface SubmissionFilters {
    status?: SubmissionStatus | string | null;
    page?: number | null;
    limit?: number | null;
    sortBy?: string | null;
    sortDirection?: "asc" | "desc" | null;
    searchTerm?: string | null;
    startDate?: string | null;
    endDate?: string | null;
    minFollowers?: number | null;
    maxFollowers?: number | null;
    minViews?: number | null;
    maxViews?: number | null;
    minLikes?: number | null;
    maxLikes?: number | null;
    minEngagement?: number | null;
    maxEngagement?: number | null;
    // Additional fields from models/submission
    search?: string;
    dateRange?: {
        from: Date;
        to: Date;
    };
    creator?: string;
    platform?: string;
}

export interface ReviewSubmissionDTO {
    status: SubmissionStatus | string;
    rejectionReason?: string;
    revisionNotes?: string;
}
