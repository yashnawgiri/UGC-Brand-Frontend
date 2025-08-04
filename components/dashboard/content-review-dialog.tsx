import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { type Submission, SubmissionStatus } from "@/types/submission";
import { useState } from "react";
import { ContentPreview } from "./content-preview";
import { RevisionDialog } from "./revision-dialog";

interface ContentReviewDialogProps {
    content: Submission | null;
    isOpen: boolean;
    onClose: () => void;
    onReviewSubmit: (
        id: number,
        status: SubmissionStatus,
        comments?: string
    ) => void;
}

export function ContentReviewDialog({
    content,
    isOpen,
    onClose,
    onReviewSubmit,
}: ContentReviewDialogProps) {
    const [showRevisionDialog, setShowRevisionDialog] = useState(false);

    if (!content) return null;

    return (
        <>
            <Dialog open={isOpen} onOpenChange={onClose}>
                <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>Review Content</DialogTitle>
                    </DialogHeader>
                    <ContentPreview
                        content={content}
                        className="w-full"
                        onReviewSubmit={(status, comments) => {
                            onReviewSubmit(content.id, status, comments);
                            onClose();
                        }}
                        showActions={true}
                    />
                </DialogContent>
            </Dialog>

            <RevisionDialog
                isOpen={showRevisionDialog}
                onClose={() => setShowRevisionDialog(false)}
                onSubmit={(comments) => {
                    onReviewSubmit(
                        content.id,
                        SubmissionStatus.REVISION_REQUESTED,
                        comments
                    );
                    setShowRevisionDialog(false);
                    onClose();
                }}
                creatorName={content.creator.name}
            />
        </>
    );
}
