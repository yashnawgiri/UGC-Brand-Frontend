"use client";

import { Filters } from "@/components/shared/filters";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "@/hooks/use-toast";
import { useAuth } from "@/lib/api/auth-context";
import { campaignApi, submissionApi } from "@/lib/api/api";
import { Campaign, CampaignStatus } from "@/types/models/campaign";
import { formatDistanceToNow } from "date-fns";
import { CalendarDays, RefreshCcw, ThumbsUp, Users } from "lucide-react";
import { useEffect, useState } from "react";
import { ContentPreview } from "./content-preview";
import { ContentReviewDialog } from "./content-review-dialog";
import { ContentTable } from "./content-table";
import {
    Submission as LegacySubmission,
    SubmissionStatus as LegacySubmissionStatus,
    SubmissionFilters,
} from "@/types/submission";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Button } from "../ui/button";

const ITEMS_PER_PAGE = 10;

// Define an enum for submission status to match API expectations
enum SubmissionStatus {
    CREATED = "CREATED",
    APPROVED = "APPROVED",
    REJECTED = "REJECTED",
    REVISION_REQUESTED = "REVISION_REQUESTED",
}

export function ContentManagement() {
    const [filters, setFilters] = useState<SubmissionFilters>({
        status: SubmissionStatus.APPROVED,
        page: 1,
        limit: ITEMS_PER_PAGE,
        sortBy: "created_at",
        sortDirection: "desc",
        search: undefined,
        dateRange: undefined,
    });
    const [submissions, setSubmissions] = useState<LegacySubmission[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalItems, setTotalItems] = useState(0);
    const [activeTab, setActiveTab] = useState<SubmissionStatus>(
        SubmissionStatus.APPROVED
    );
    const { brand, checkAuth } = useAuth();
    const [selectedContent, setSelectedContent] =
        useState<LegacySubmission | null>(null);
    const [showFullscreen, setShowFullscreen] = useState(false);
    const [activeCampaign, setActiveCampaign] = useState<Campaign | null>(null);
    const [campaigns, setCampaigns] = useState<Campaign[]>([]);

    useEffect(() => {
        console.info("Loading active campaign");
        loadActiveCampaigns();
    }, [brand?.id]);

    useEffect(() => {
        if (!activeCampaign?.id) return;
        loadSubmissions();
    }, [activeTab, currentPage, filters, activeCampaign]);

    const loadSubmissions = async () => {
        if (!activeCampaign?.id) return;
        if (!checkAuth()) return;

        setIsLoading(true);
        try {
            const submissionFilters: SubmissionFilters = {
                status: activeTab,
                page: currentPage,
                limit: ITEMS_PER_PAGE,
                sortBy: filters.sortBy,
                sortDirection: filters.sortDirection,
                search: filters.search || undefined,
                dateRange: filters.dateRange,
            };

            console.log(
                "Loading submissions for campaign:",
                activeCampaign.id,
                "with filters:",
                submissionFilters
            );
            const response = await submissionApi.getSubmissions(
                activeCampaign.id,
                submissionFilters
            );

            // Transform the API response to match the expected LegacySubmission type
            const transformedSubmissions: LegacySubmission[] = (
                response.data || []
            ).map((sub: any) => ({
                id: sub.id,
                type: sub.type || "VIDEO", // Directly use the type from API
                url: sub.url,
                thumbnailUrl: sub.thumbnailUrl,
                mediaUrl: sub.mediaUrl,
                status: mapApiStatusToLegacyStatus(sub.status),
                caption: sub.caption || "",
                views: sub.views || 0,
                likes: sub.likes || 0,
                comments: sub.comments || 0,
                postedDate: sub.postedDate,
                approvalDate: sub.approvalDate,
                rejectionDate: sub.rejectionDate,
                rejectionReason: sub.rejectionReason,
                revisionNotes: sub.revisionNotes,
                creatorId: sub.creatorId,
                campaignId: sub.campaignId,
                createdAt: sub.createdAt,
                updatedAt: sub.updatedAt,
                tags: sub.tags || [],
                creator: {
                    id: String(sub.creator?.id || 0),
                    name: sub.creator?.name || "Unknown",
                    handle: sub.creator?.handle || "unknown",
                    avatarUrl:
                        sub.creator?.avatarUrl || "/placeholder-avatar.png",
                    followers: sub.creator?.followers || 0,
                    email: sub.creator?.email || "",
                },
            }));

            console.log("transformedSubmissions", transformedSubmissions);
            setSubmissions(transformedSubmissions);
            setTotalItems(response.total || 0);
        } catch (error) {
            console.error("Error loading submissions:", error);
            toast({
                title: "Error",
                description: "Failed to load content. Please try again.",
                variant: "destructive",
            });
            setSubmissions([]);
        } finally {
            setIsLoading(false);
        }
    };

    const refreshBrandPosts = async () => {
        const postsData = submissions.map((submission) => submission);
        for (const post of postsData) {
            await submissionApi.refreshPost(post.id);
        }
        toast({
            title: "Success",
            description: "Brand posts refreshed successfully",
        });
        loadActiveCampaigns();
    };

    // Helper function to map API status to legacy status enum
    const mapApiStatusToLegacyStatus = (
        apiStatus: string
    ): LegacySubmissionStatus => {
        switch (apiStatus) {
            case SubmissionStatus.CREATED:
                return LegacySubmissionStatus.CREATED;
            case SubmissionStatus.APPROVED:
                return LegacySubmissionStatus.APPROVED;
            case SubmissionStatus.REJECTED:
                return LegacySubmissionStatus.REJECTED;
            case SubmissionStatus.REVISION_REQUESTED:
                return LegacySubmissionStatus.REVISION_REQUESTED;
            default:
                return LegacySubmissionStatus.CREATED;
        }
    };

    const loadActiveCampaigns = async () => {
        if (!checkAuth()) return;

        try {
            console.log("Loading active campaigns");
            setIsLoading(true);
            const response = await campaignApi.getBrandCampaigns({
                status: "ACTIVE",
                metrics: true,
            });

            if (response && Array.isArray(response.data)) {
                const activeCampaigns = response.data.filter(
                    (c) => c.status === CampaignStatus.ACTIVE
                );
                setCampaigns(activeCampaigns);
                if (activeCampaigns.length > 0) {
                    setActiveCampaign(activeCampaigns[0]);
                    console.log(
                        "Active campaign found:",
                        activeCampaigns[0].id
                    );
                }
            }
        } catch (error) {
            console.error("Error loading active campaigns:", error);
            toast({
                title: "Error",
                description: "Failed to load active campaigns",
                variant: "destructive",
            });
        } finally {
            setIsLoading(false);
        }
    };

    const handleFiltersChange = (newFilters: any) => {
        setFilters(newFilters);
        setCurrentPage(1); // Reset to first page when filters change
    };

    const handleTabChange = (value: string) => {
        setActiveTab(value as SubmissionStatus);
        setCurrentPage(1);
    };

    const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);

    const handleReviewSubmission = async (
        videoId: number,
        status: string,
        comments?: string
    ) => {
        if (!checkAuth()) return;

        try {
            // Convert from UI status format (may be lowercase) to API format (uppercase)
            const apiStatus = status.toUpperCase() as
                | "APPROVED"
                | "REJECTED"
                | "REVISION_REQUESTED";

            const reviewData: {
                status: "APPROVED" | "REJECTED" | "REVISION_REQUESTED";
                rejectionReason?: string;
                revisionNotes?: string;
            } = {
                status: apiStatus,
            };

            // Add the appropriate field based on status
            if (apiStatus === "REJECTED" && comments) {
                reviewData.rejectionReason = comments;
            } else if (apiStatus === "REVISION_REQUESTED" && comments) {
                reviewData.revisionNotes = comments;
            }

            await submissionApi.reviewSubmission(videoId, reviewData);

            toast({
                title: "Success",
                description: `Content ${formatStatusForDisplay(
                    status
                )} successfully`,
            });

            loadSubmissions(); // Reload submissions after review
        } catch (error) {
            console.error("Error reviewing submission:", error);
            toast({
                title: "Error",
                description: "Failed to review content. Please try again.",
                variant: "destructive",
            });
        }
    };

    const handleContentSelect = (id: string) => {
        const content = submissions.find(
            (submission) => submission.id === parseInt(id)
        );
        if (content) {
            setSelectedContent(content);
            setShowFullscreen(true);
        }
    };

    const renderContent = () => {
        if (!submissions || submissions.length === 0) {
            return (
                <Card className="p-6">
                    <div className="text-center text-muted-foreground">
                        No content to review
                    </div>
                </Card>
            );
        }

        return (
            <div className="grid gap-6">
                {submissions.map((submission) => (
                    <ContentPreview
                        key={submission.id}
                        content={submission}
                        onReviewSubmit={(status, comments) =>
                            handleReviewSubmission(
                                submission.id,
                                status,
                                comments
                            )
                        }
                        showActions={true}
                    />
                ))}
            </div>
        );
    };

    // Helper method to format status for display
    const formatStatusForDisplay = (status: string): string => {
        return status.charAt(0) + status.slice(1).toLowerCase();
    };

    const handleCampaignChange = (campaignId: string) => {
        const campaign = campaigns.find((c) => c.id.toString() === campaignId);
        if (campaign) {
            setActiveCampaign(campaign);
            setCurrentPage(1); // Reset to first page when campaign changes
        }
    };

    return (
        <div className="container max-w-7xl space-y-8 py-8 px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight">
                    UGC Content Management
                </h1>

                {campaigns.length > 0 && (
                    <div className="min-w-[240px] flex items-center gap-2 justify-end">
                        <Button
                            variant="outline"
                            size="icon"
                            onClick={refreshBrandPosts}
                        >
                            <RefreshCcw className="h-4 w-4" />
                        </Button>
                        <Select
                            value={activeCampaign?.id.toString()}
                            onValueChange={handleCampaignChange}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Select campaign" />
                            </SelectTrigger>
                            <SelectContent>
                                {campaigns.map((campaign) => (
                                    <SelectItem
                                        key={campaign.id}
                                        value={campaign.id.toString()}
                                    >
                                        {campaign.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                )}
            </div>

            {activeCampaign && (
                <Card className="p-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-lg font-semibold">
                                {activeCampaign.name}
                            </h2>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                                <div className="flex items-center gap-2">
                                    <CalendarDays className="h-4 w-4" />
                                    <span>
                                        Started{" "}
                                        {activeCampaign.dates?.startDate
                                            ? formatDistanceToNow(
                                                  new Date(
                                                      activeCampaign.dates?.startDate
                                                  )
                                              )
                                            : "N/A"}{" "}
                                        ago
                                    </span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Users className="h-4 w-4" />
                                    <span>
                                        {
                                            activeCampaign.metrics
                                                ?.totalSubmissions
                                        }{" "}
                                        submissions
                                    </span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <ThumbsUp className="h-4 w-4" />
                                    <span>
                                        {activeCampaign.metrics?.averageEngagement.toFixed(
                                            1
                                        )}
                                        % avg. engagement
                                    </span>
                                </div>
                            </div>
                        </div>
                        <div className="text-sm text-muted-foreground">
                            <p>
                                Required hashtags:{" "}
                                {activeCampaign.hashtags.join(", ")}
                            </p>
                            <p>
                                Followers:{" "}
                                {activeCampaign.minFollowers.toLocaleString()}+
                                required
                            </p>
                        </div>
                    </div>
                </Card>
            )}

            <div className="space-y-6">
                <Tabs
                    defaultValue={SubmissionStatus.APPROVED}
                    className="space-y-4"
                    onValueChange={handleTabChange}
                >
                    <TabsList>
                        <TabsTrigger value={SubmissionStatus.APPROVED}>
                            Approved Content
                        </TabsTrigger>
                        <TabsTrigger value={SubmissionStatus.REJECTED}>
                            Rejected Content
                        </TabsTrigger>
                        <TabsTrigger value={SubmissionStatus.CREATED}>
                            Review New Content
                        </TabsTrigger>
                    </TabsList>
                    <Filters
                        showDateFilter
                        showMetricsFilter={false}
                        onFiltersChange={handleFiltersChange}
                    />
                    <TabsContent
                        value={SubmissionStatus.APPROVED}
                        className="space-y-4"
                    >
                        <ContentTable
                            content={submissions}
                            type={SubmissionStatus.APPROVED}
                            onContentSelect={handleContentSelect}
                            currentPage={currentPage}
                            totalPages={totalPages}
                            onPageChange={setCurrentPage}
                            isLoading={isLoading}
                        />
                    </TabsContent>
                    <TabsContent
                        value={SubmissionStatus.REJECTED}
                        className="space-y-4"
                    >
                        <ContentTable
                            content={submissions}
                            type={SubmissionStatus.REJECTED}
                            onContentSelect={handleContentSelect}
                            currentPage={currentPage}
                            totalPages={totalPages}
                            onPageChange={setCurrentPage}
                            isLoading={isLoading}
                        />
                    </TabsContent>
                    <TabsContent
                        value={SubmissionStatus.CREATED}
                        className="space-y-4"
                    >
                        {isLoading ? (
                            <div className="grid gap-6">
                                {Array.from({ length: 3 }).map((_, index) => (
                                    <Card
                                        key={index}
                                        className="overflow-hidden"
                                    >
                                        <div className="grid md:grid-cols-2 gap-6">
                                            <div className="p-6">
                                                <div className="aspect-video animate-pulse bg-muted rounded-md w-full" />
                                            </div>
                                            <div className="p-6 space-y-6">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 rounded-full animate-pulse bg-muted" />
                                                    <div className="space-y-2">
                                                        <div className="h-4 w-32 animate-pulse bg-muted rounded" />
                                                        <div className="h-3 w-24 animate-pulse bg-muted rounded" />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </Card>
                                ))}
                            </div>
                        ) : (
                            renderContent()
                        )}
                    </TabsContent>
                </Tabs>
            </div>

            <ContentReviewDialog
                content={selectedContent as any}
                isOpen={showFullscreen}
                onClose={() => setShowFullscreen(false)}
                onReviewSubmit={handleReviewSubmission}
            />
        </div>
    );
}
