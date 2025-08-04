import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SubmissionStatus, type Submission } from "@/types/submission";
import { formatDistanceToNow } from "date-fns";
import {
    Check,
    ExternalLink,
    Eye,
    MessageCircle,
    PlayIcon,
    ThumbsUp,
    X,
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { ContentPreviewSkeleton } from "./content-skeletons";
import { RejectionDialog } from "./rejection-dialog";
import { RevisionDialog } from "./revision-dialog";
import { VideoModal } from "./video-modal";

interface ContentPreviewProps {
    content: Submission;
    className?: string;
    onReviewSubmit: (status: SubmissionStatus, comments?: string) => void;
    showActions?: boolean;
    isLoading?: boolean;
}

export function ContentPreview({
    content,
    className,
    onReviewSubmit,
    showActions,
    isLoading = false,
}: ContentPreviewProps) {
    const [showVideoModal, setShowVideoModal] = useState(false);
    const [showRevisionDialog, setShowRevisionDialog] = useState(false);
    const [showRejectionDialog, setShowRejectionDialog] = useState(false);

    if (isLoading) {
        return <ContentPreviewSkeleton />;
    }

    // Safely calculate engagement rate
    const views = content.views || 0;
    const likes = content.likes || 0;
    const comments = content.comments || 0;

    const engagementRate =
        views > 0 ? (((likes + comments) / views) * 100).toFixed(1) : "0.0";

    const renderMedia = () => {
        if (content.type === "IMAGE") {
            return (
                <div
                    className={`relative aspect-video rounded-md overflow-hidden ${className}`}
                >
                    <Image
                        src={content.mediaUrl}
                        alt={content.caption || "Content preview"}
                        fill
                        className="object-cover"
                    />
                </div>
            );
        }

        return (
            <div
                className={`relative aspect-video rounded-md overflow-hidden ${className}`}
            >
                <button
                    onClick={() => setShowVideoModal(true)}
                    className="relative w-full h-full"
                >
                    <Image
                        src={content.thumbnailUrl || "/video-placeholder.jpg"}
                        alt={content.caption || "Video thumbnail"}
                        fill
                        className="object-cover"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-16 h-16 bg-black/50 rounded-full flex items-center justify-center">
                            <PlayIcon className="w-8 h-8 text-white" />
                        </div>
                    </div>
                </button>
            </div>
        );
    };

    return (
        <>
            <Card className="overflow-hidden">
                <div className="grid md:grid-cols-2 gap-6">
                    <div className="p-6">{renderMedia()}</div>
                    <div className="p-6 space-y-6">
                        <div className="flex items-start justify-between">
                            <div>
                                <div className="flex items-center gap-3 mb-2">
                                    <Image
                                        src={
                                            content.creator.avatarUrl ||
                                            "/placeholder.svg"
                                        }
                                        width={1000}
                                        height={1000}
                                        alt={content.creator.name}
                                        className="w-10 h-10 rounded-full"
                                    />
                                    <div>
                                        <h3 className="font-semibold">
                                            {content.creator.name}
                                        </h3>
                                        <p className="text-sm text-muted-foreground">
                                            @{content.creator.handle}
                                        </p>
                                    </div>
                                </div>
                                <p className="text-sm text-muted-foreground mt-4">
                                    {content.caption}
                                </p>
                                {content.tags && content.tags.length > 0 && (
                                    <div className="mt-2 flex flex-wrap gap-1">
                                        {content.tags.map((tag, i) => (
                                            <span
                                                key={i}
                                                className="text-xs bg-muted px-2 py-1 rounded-full text-primary"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>
                            <a
                                href={content.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-muted-foreground hover:text-foreground"
                            >
                                <ExternalLink className="h-5 w-5" />
                            </a>
                        </div>

                        <div className="grid grid-cols-3 gap-4 p-4 bg-muted rounded-lg">
                            <div className="text-center">
                                <div className="flex items-center justify-center gap-2 text-lg font-semibold">
                                    <Eye className="h-4 w-4 text-muted-foreground" />
                                    {views.toLocaleString()}
                                </div>
                                <p className="text-xs text-muted-foreground mt-1">
                                    Views
                                </p>
                            </div>
                            <div className="text-center">
                                <div className="flex items-center justify-center gap-2 text-lg font-semibold">
                                    <ThumbsUp className="h-4 w-4 text-muted-foreground" />
                                    {likes.toLocaleString()}
                                </div>
                                <p className="text-xs text-muted-foreground mt-1">
                                    Likes
                                </p>
                            </div>
                            <div className="text-center">
                                <div className="flex items-center justify-center gap-2 text-lg font-semibold">
                                    <MessageCircle className="h-4 w-4 text-muted-foreground" />
                                    {comments.toLocaleString()}
                                </div>
                                <p className="text-xs text-muted-foreground mt-1">
                                    Comments
                                </p>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">
                                    Engagement Rate
                                </span>
                                <span className="font-medium">
                                    {engagementRate}%
                                </span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">
                                    Posted
                                </span>
                                <span>
                                    {content.postedDate
                                        ? formatDistanceToNow(
                                              new Date(content.postedDate)
                                          ) + " ago"
                                        : "N/A"}
                                </span>
                            </div>
                            {content.approvalDate && (
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">
                                        Approved
                                    </span>
                                    <span>
                                        {formatDistanceToNow(
                                            new Date(content.approvalDate)
                                        )}{" "}
                                        ago
                                    </span>
                                </div>
                            )}
                        </div>

                        {showActions && (
                            <div className="flex gap-2 mt-6">
                                <Button
                                    className="flex-1 bg-green-500 hover:bg-green-600"
                                    onClick={() =>
                                        onReviewSubmit(
                                            SubmissionStatus.APPROVED
                                        )
                                    }
                                >
                                    <Check className="h-4 w-4 mr-2" />
                                    Approve
                                </Button>
                                <Button
                                    variant="destructive"
                                    className="flex-1"
                                    onClick={() => setShowRejectionDialog(true)}
                                >
                                    <X className="h-4 w-4 mr-2" />
                                    Reject
                                </Button>
                                <Button
                                    variant="outline"
                                    className="flex-1"
                                    onClick={() => setShowRevisionDialog(true)}
                                >
                                    <MessageCircle className="h-4 w-4 mr-2" />
                                    Revise
                                </Button>
                            </div>
                        )}
                    </div>
                </div>
            </Card>

            {/* Video Modal for vertical playback */}
            {content.type === "VIDEO" && (
                <VideoModal
                    isOpen={showVideoModal}
                    onClose={() => setShowVideoModal(false)}
                    videoUrl={content.mediaUrl}
                    thumbnailUrl={content.thumbnailUrl}
                />
            )}

            <RevisionDialog
                isOpen={showRevisionDialog}
                onClose={() => setShowRevisionDialog(false)}
                onSubmit={(notes) => {
                    onReviewSubmit(SubmissionStatus.REVISION_REQUESTED, notes);
                    setShowRevisionDialog(false);
                }}
                creatorName={content.creator.name}
            />

            <RejectionDialog
                isOpen={showRejectionDialog}
                onClose={() => setShowRejectionDialog(false)}
                onSubmit={(reason) => {
                    onReviewSubmit(SubmissionStatus.REJECTED, reason);
                    setShowRejectionDialog(false);
                }}
                creatorName={content.creator.name}
            />
        </>
    );
}
