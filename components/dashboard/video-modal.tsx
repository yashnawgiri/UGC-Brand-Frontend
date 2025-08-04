import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { X } from "lucide-react";
import { useState } from "react";
import Image from "next/image";
interface VideoModalProps {
    isOpen: boolean;
    onClose: () => void;
    videoUrl: string;
    thumbnailUrl?: string;
}

export function VideoModal({
    isOpen,
    onClose,
    videoUrl,
    thumbnailUrl,
}: VideoModalProps) {
    const [isLoading, setIsLoading] = useState(true);

    const handleVideoLoad = () => {
        setIsLoading(false);
    };

    console.log("videoUrl", videoUrl);

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-md p-0 h-[80vh] flex items-center justify-center overflow-hidden">
                <DialogHeader className="sr-only">
                    <DialogTitle>Video Content</DialogTitle>
                </DialogHeader>
                <div className="relative w-full h-full flex items-center justify-center bg-black">
                    <button
                        onClick={onClose}
                        className="absolute top-2 right-2 z-50 rounded-full bg-black/50 p-1 text-white hover:bg-black/70"
                    >
                        <X className="h-5 w-5" />
                    </button>

                    {isLoading && thumbnailUrl && (
                        <div className="absolute inset-0 bg-black flex items-center justify-center">
                            <Image
                                src={thumbnailUrl}
                                alt="Video thumbnail"
                                className="max-h-full max-w-full object-contain"
                                width={100}
                                height={100}
                            />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-16 h-16 border-4 border-muted-foreground border-t-primary rounded-full animate-spin"></div>
                            </div>
                        </div>
                    )}

                    <video
                        src={videoUrl}
                        controls
                        autoPlay
                        playsInline
                        className="max-h-full max-w-full"
                        style={{ maxHeight: "calc(80vh - 2rem)" }}
                        onLoadedData={handleVideoLoad}
                    />
                </div>
            </DialogContent>
        </Dialog>
    );
}
