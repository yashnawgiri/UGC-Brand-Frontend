"use client";

import { useState, useEffect } from "react";
import {
    ReviewSubmission,
    ReviewSubmissionStatus,
} from "@/types/review-campaign";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
    CheckCircle,
    XCircle,
    ExternalLink,
    User,
    Calendar,
    Star,
} from "lucide-react";
import { ReviewCampaignService } from "@/lib/api/review-campaign.service";
import { toast } from "@/components/ui/use-toast";

interface SubmissionsListProps {
    campaignId: number;
    status: ReviewSubmissionStatus;
    onUpdate: () => void;
}

export function SubmissionsList({
    campaignId,
    status,
    onUpdate,
}: SubmissionsListProps) {
    const [submissions, setSubmissions] = useState<ReviewSubmission[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isUpdating, setIsUpdating] = useState<number | null>(null);
    const [rejectionReason, setRejectionReason] = useState("");
    const [rejectionDialogOpen, setRejectionDialogOpen] = useState(false);
    const [selectedSubmission, setSelectedSubmission] =
        useState<ReviewSubmission | null>(null);

    useEffect(() => {
        loadSubmissions();
    }, [campaignId, status]);

    const loadSubmissions = async () => {
        setIsLoading(true);
        try {
            const response = await ReviewCampaignService.getSubmissions(
                campaignId,
                1,
                50,
                status
            );
            if (response?.data) {
                setSubmissions(response.data.submissions || []);
            }
        } catch (error) {
            console.error("Failed to load submissions:", error);
            toast({
                title: "Error",
                description: "Failed to load submissions",
                variant: "destructive",
            });
        } finally {
            setIsLoading(false);
        }
    };

    const handleApprove = async (submissionId: number) => {
        setIsUpdating(submissionId);
        try {
            await ReviewCampaignService.updateSubmissionStatus(submissionId, {
                status: "APPROVED",
            });
            toast({
                title: "Success",
                description: "Review approved successfully",
            });
            onUpdate();
            loadSubmissions();
        } catch (error) {
            toast({
                title: "Error",
                description: "Failed to approve review",
                variant: "destructive",
            });
        } finally {
            setIsUpdating(null);
        }
    };

    const openRejectDialog = (submission: ReviewSubmission) => {
        setSelectedSubmission(submission);
        setRejectionReason("");
        setRejectionDialogOpen(true);
    };

    const handleReject = async () => {
        if (!selectedSubmission) return;

        setIsUpdating(selectedSubmission.id);
        try {
            await ReviewCampaignService.updateSubmissionStatus(
                selectedSubmission.id,
                {
                    status: "REJECTED",
                    rejection_reason: rejectionReason,
                }
            );
            toast({
                title: "Success",
                description: "Review rejected successfully",
            });
            setRejectionDialogOpen(false);
            onUpdate();
            loadSubmissions();
        } catch (error) {
            toast({
                title: "Error",
                description: "Failed to reject review",
                variant: "destructive",
            });
        } finally {
            setIsUpdating(null);
        }
    };

    const getStatusColor = (status: ReviewSubmissionStatus) => {
        switch (status) {
            case ReviewSubmissionStatus.SUBMITTED:
                return "bg-yellow-100 text-yellow-800";
            case ReviewSubmissionStatus.APPROVED:
                return "bg-green-100 text-green-800";
            case ReviewSubmissionStatus.REJECTED:
                return "bg-red-100 text-red-800";
            default:
                return "bg-gray-100 text-gray-800";
        }
    };

    const renderStars = (rating: number) => {
        return Array.from({ length: 5 }, (_, i) => (
            <Star
                key={i}
                className={`h-4 w-4 ${
                    i < rating
                        ? "text-yellow-400 fill-current"
                        : "text-gray-300"
                }`}
            />
        ));
    };

    if (isLoading) {
        return (
            <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                    <Skeleton key={i} className="h-[200px] w-full" />
                ))}
            </div>
        );
    }

    if (submissions.length === 0) {
        return (
            <div className="text-center py-12">
                <p className="text-muted-foreground">
                    No {status.toLowerCase()} submissions found
                </p>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            {submissions.map((submission) => (
                <Card
                    key={submission.id}
                    className="hover:shadow-md transition-shadow"
                >
                    <CardHeader className="pb-4">
                        <div className="flex items-start justify-between">
                            <div className="flex items-center gap-3">
                                <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
                                    <User className="h-5 w-5" />
                                </div>
                                <div>
                                    <p className="font-medium">
                                        {submission.creator?.first_name}{" "}
                                        {submission.creator?.last_name}
                                    </p>
                                    <p className="text-sm text-muted-foreground">
                                        {submission.creator?.email}
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <Badge
                                    className={getStatusColor(
                                        submission.status
                                    )}
                                >
                                    {submission.status}
                                </Badge>
                                <span className="text-sm text-muted-foreground">
                                    ₹{submission.reward_amount}
                                </span>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {submission.review && (
                            <div className="space-y-3">
                                {/* Review Rating */}
                                <div className="flex items-center gap-2">
                                    <div className="flex items-center gap-1">
                                        {renderStars(submission.review.rating)}
                                    </div>
                                    <span className="font-medium">
                                        {submission.review.rating}.0
                                    </span>
                                </div>

                                {/* Review Title */}
                                {submission.review.review_title && (
                                    <h4 className="font-medium text-lg">
                                        {submission.review.review_title}
                                    </h4>
                                )}

                                {/* Review Text */}
                                <div className="bg-muted p-4 rounded-lg">
                                    <p className="text-sm leading-relaxed">
                                        {submission.review.review_text}
                                    </p>
                                </div>

                                {/* Review Metadata */}
                                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                    <div className="flex items-center gap-1">
                                        <Calendar className="h-4 w-4" />
                                        {new Date(
                                            submission.review.date
                                        ).toLocaleDateString()}
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <User className="h-4 w-4" />
                                        {submission.review.user_id}
                                    </div>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        className="h-auto p-0 text-blue-600 hover:text-blue-800"
                                        asChild
                                    >
                                        <a
                                            href={submission.review.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-1"
                                        >
                                            <ExternalLink className="h-3 w-3" />
                                            View on Amazon
                                        </a>
                                    </Button>
                                </div>
                            </div>
                        )}

                        {/* Submission Info */}
                        <div className="pt-4 border-t">
                            <div className="flex items-center justify-between text-sm text-muted-foreground">
                                <span>
                                    Submitted:{" "}
                                    {new Date(
                                        submission.submitted_at
                                    ).toLocaleString()}
                                </span>
                                {submission.verified_at && (
                                    <span>
                                        Verified:{" "}
                                        {new Date(
                                            submission.verified_at
                                        ).toLocaleString()}
                                    </span>
                                )}
                            </div>
                        </div>

                        {/* Action Buttons */}
                        {submission.status ===
                            ReviewSubmissionStatus.SUBMITTED && (
                            <div className="flex gap-2 pt-4 border-t">
                                <Button
                                    onClick={() => handleApprove(submission.id)}
                                    disabled={isUpdating === submission.id}
                                    className="flex-1"
                                >
                                    <CheckCircle className="h-4 w-4 mr-2" />
                                    {isUpdating === submission.id
                                        ? "Approving..."
                                        : "Approve"}
                                </Button>
                                <Button
                                    variant="destructive"
                                    onClick={() => openRejectDialog(submission)}
                                    disabled={isUpdating === submission.id}
                                    className="flex-1"
                                >
                                    <XCircle className="h-4 w-4 mr-2" />
                                    Reject
                                </Button>
                            </div>
                        )}
                    </CardContent>
                </Card>
            ))}

            {/* Rejection Dialog */}
            <Dialog
                open={rejectionDialogOpen}
                onOpenChange={setRejectionDialogOpen}
            >
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Reject Review</DialogTitle>
                        <DialogDescription>
                            Please provide a reason for rejecting this review
                            submission.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                        <div>
                            <Label htmlFor="rejection_reason">
                                Rejection Reason
                            </Label>
                            <Textarea
                                id="rejection_reason"
                                value={rejectionReason}
                                onChange={(e) =>
                                    setRejectionReason(e.target.value)
                                }
                                placeholder="Explain why this review is being rejected..."
                                rows={4}
                            />
                        </div>
                        <div className="flex gap-2">
                            <Button
                                variant="outline"
                                onClick={() => setRejectionDialogOpen(false)}
                                className="flex-1"
                            >
                                Cancel
                            </Button>
                            <Button
                                variant="destructive"
                                onClick={handleReject}
                                disabled={
                                    !rejectionReason.trim() ||
                                    isUpdating === selectedSubmission?.id
                                }
                                className="flex-1"
                            >
                                {isUpdating === selectedSubmission?.id
                                    ? "Rejecting..."
                                    : "Reject Review"}
                            </Button>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    );
}
