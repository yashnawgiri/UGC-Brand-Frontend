import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";

interface RejectionDialogProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (reason: string) => void;
    creatorName: string;
}

export function RejectionDialog({
    isOpen,
    onClose,
    onSubmit,
    creatorName,
}: RejectionDialogProps) {
    const [reason, setReason] = useState("");

    const handleSubmit = () => {
        onSubmit(reason);
        setReason("");
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Reject Content from {creatorName}</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 py-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">
                            Rejection Reason
                        </label>
                        <Textarea
                            placeholder="Please provide a reason for rejection..."
                            value={reason}
                            onChange={(e) => setReason(e.target.value)}
                            rows={4}
                        />
                    </div>
                </div>
                <div className="flex justify-end gap-2">
                    <Button variant="outline" onClick={onClose}>
                        Cancel
                    </Button>
                    <Button
                        variant="destructive"
                        onClick={handleSubmit}
                        disabled={!reason.trim()}
                    >
                        Reject Content
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
}
