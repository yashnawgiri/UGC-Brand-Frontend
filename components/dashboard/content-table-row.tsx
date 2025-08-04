import { Button } from "@/components/ui/button";
import { TableCell, TableRow } from "@/components/ui/table";
import { type Submission } from "@/types/submission";
import { formatDistanceToNow } from "date-fns";
import { ExternalLink, Eye, MessageCircle, Play, ThumbsUp } from "lucide-react";
import { useState } from "react";
import Image from "next/image";
interface ContentTableRowProps {
    content: Submission;
    onSelect: (id: string) => void;
}

export function ContentTableRow({ content, onSelect }: ContentTableRowProps) {
    const [isPlaying, setIsPlaying] = useState(false);
    const engagementRate = isNaN(
        ((content.likes + content.comments) / content.views) * 100
    )
        ? 0
        : (((content.likes + content.comments) / content.views) * 100).toFixed(
              1
          );

    const renderMedia = () => {
        if (content.type === "VIDEO") {
            return (
                <div className="relative w-40 h-24 rounded-md overflow-hidden">
                    {!isPlaying ? (
                        <button
                            onClick={() => setIsPlaying(true)}
                            className="relative w-full h-full group"
                        >
                            <Image
                                src={content.thumbnailUrl || ""}
                                alt={content.caption || "Video thumbnail"}
                                className="object-cover w-full h-full"
                                width={1000}
                                height={1000}
                            />
                            <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/50 transition">
                                <Play className="w-8 h-8 text-white" />
                            </div>
                        </button>
                    ) : (
                        <video
                            src={content.url}
                            controls
                            autoPlay
                            className="w-full h-full"
                            onEnded={() => setIsPlaying(false)}
                        />
                    )}
                </div>
            );
        }

        return (
            <div className="relative w-40 h-24 rounded-md overflow-hidden">
                <Image
                    src={content.mediaUrl}
                    alt={content.caption || "Content thumbnail"}
                    className="object-cover w-full h-full"
                    width={1000}
                    height={1000}
                />
            </div>
        );
    };

    return (
        <TableRow>
            <TableCell>
                <div className="flex items-center gap-4">{renderMedia()}</div>
            </TableCell>
            <TableCell>
                <div className="flex flex-col items-center gap-2">
                    <Image
                        src={content.creator.avatarUrl || "/placeholder.svg"}
                        alt={content.creator.name}
                        className="w-8 h-8 rounded-full"
                        width={1000}
                        height={1000}
                    />
                    <div>
                        <p className="font-medium">{content.creator.name}</p>
                        <p className="text-sm text-muted-foreground">
                            @{content.creator.handle}
                        </p>
                        <p className="text-xs text-muted-foreground">
                            {content.creator.followers >= 1000000
                                ? `${(
                                      content.creator.followers / 1000000
                                  ).toFixed(1)}M`
                                : content.creator.followers >= 1000
                                ? `${(content.creator.followers / 1000).toFixed(
                                      1
                                  )}K`
                                : content.creator.followers}{" "}
                            followers
                        </p>
                    </div>
                </div>
            </TableCell>
            <TableCell>
                <div className="grid grid-cols-3 gap-4 bg-muted p-3 rounded-lg">
                    <div className="text-center">
                        <div className="flex items-center justify-center gap-1">
                            <Eye className="h-4 w-4 text-muted-foreground" />
                            <span className="font-medium">
                                {content.views.toLocaleString()}
                            </span>
                        </div>
                        <p className="text-xs text-muted-foreground">Views</p>
                    </div>
                    <div className="text-center">
                        <div className="flex items-center justify-center gap-1">
                            <ThumbsUp className="h-4 w-4 text-muted-foreground" />
                            <span className="font-medium">
                                {content.likes.toLocaleString()}
                            </span>
                        </div>
                        <p className="text-xs text-muted-foreground">Likes</p>
                    </div>
                    <div className="text-center">
                        <div className="flex items-center justify-center gap-1">
                            <MessageCircle className="h-4 w-4 text-muted-foreground" />
                            <span className="font-medium">
                                {content.comments.toLocaleString()}
                            </span>
                        </div>
                        <p className="text-xs text-muted-foreground">
                            Comments
                        </p>
                    </div>
                </div>
                <p className="text-sm font-medium text-center mt-2">
                    {engagementRate}% engagement
                </p>
            </TableCell>
            <TableCell>
                <div className="space-y-1">
                    <p className="text-sm">
                        {content.postedDate
                            ? formatDistanceToNow(
                                  new Date(content.postedDate)
                              ) + " ago"
                            : "N/A"}
                    </p>
                    {content.approvalDate && (
                        <p className="text-sm text-muted-foreground">
                            Approved{" "}
                            {formatDistanceToNow(
                                new Date(content.approvalDate)
                            )}{" "}
                            ago
                        </p>
                    )}
                </div>
            </TableCell>
            <TableCell>
                <div className="flex items-center gap-2">
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onSelect(content.id.toString())}
                    >
                        <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-4 w-4">
                        <a
                            href={content.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-muted-foreground hover:text-foreground"
                        >
                            <ExternalLink className="h-4 w-4" />
                        </a>
                    </Button>
                </div>
            </TableCell>
        </TableRow>
    );
}
