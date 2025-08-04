import { Card } from "@/components/ui/card";
import {
    Table,
    TableBody,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import type { Submission, SubmissionStatus } from "@/types/submission";
import { ContentTableRow } from "./content-table-row";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ContentTableSkeleton } from "./content-skeletons";

interface ContentTableProps {
    content: Submission[];
    type: SubmissionStatus;
    onContentSelect: (id: string) => void;
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
    isLoading?: boolean;
}

export function ContentTable({
    content,
    onContentSelect,
    currentPage,
    totalPages,
    onPageChange,
    isLoading = false,
}: ContentTableProps) {
    if (isLoading) {
        return <ContentTableSkeleton />;
    }

    if (content.length === 0) {
        return (
            <Card className="p-6">
                <div className="text-center text-muted-foreground">
                    No content available
                </div>
            </Card>
        );
    }

    return (
        <div className="space-y-4">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Content</TableHead>
                        <TableHead>Creator</TableHead>
                        <TableHead>Metrics</TableHead>
                        <TableHead>Posted</TableHead>
                        <TableHead>Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {content.map((item) => (
                        <ContentTableRow
                            key={item.id}
                            content={item}
                            onSelect={onContentSelect}
                        />
                    ))}
                </TableBody>
            </Table>

            <div className="flex items-center justify-between">
                <div className="text-sm text-muted-foreground">
                    Showing page {currentPage} of {totalPages}
                </div>
                <div className="flex items-center space-x-2">
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onPageChange(currentPage - 1)}
                        disabled={currentPage <= 1}
                    >
                        <ChevronLeft className="h-4 w-4 mr-1" />
                        Previous
                    </Button>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onPageChange(currentPage + 1)}
                        disabled={currentPage >= totalPages}
                    >
                        Next
                        <ChevronRight className="h-4 w-4 ml-1" />
                    </Button>
                </div>
            </div>
        </div>
    );
}
