"use client";

import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";

interface RevisionDialogProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (comments: string) => void;
    creatorName: string;
}

export function RevisionDialog({
    isOpen,
    onClose,
    onSubmit,
    creatorName,
}: RevisionDialogProps) {
    const [comments, setComments] = useState("");

    const handleSubmit = () => {
        onSubmit(comments);
        setComments("");
        onClose();
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle>Request Revision</DialogTitle>
                    <DialogDescription>
                        Send revision comments to {creatorName}. Be specific
                        about what needs to be changed.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <Textarea
                        placeholder="Enter your revision comments here..."
                        value={comments}
                        onChange={(e) => setComments(e.target.value)}
                        className="min-h-[150px]"
                    />
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={onClose}>
                        Cancel
                    </Button>
                    <Button onClick={handleSubmit} disabled={!comments.trim()}>
                        Send Request
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
