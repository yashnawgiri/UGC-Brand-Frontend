"use client";

import { useState } from "react";
import { Check, ChevronsUpDown } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from "@/components/ui/command";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { Badge } from "@/components/ui/badge";

interface DateRange {
    from: Date | undefined;
    to?: Date | undefined;
}

interface FiltersProps {
    showMetricsFilter?: boolean;
    showDateFilter?: boolean;
    onFiltersChange: (filters: any) => void;
}

const metrics = [
    { label: "Views > 1,000", value: "views_1k" },
    { label: "Views > 10,000", value: "views_10k" },
    { label: "Likes > 100", value: "likes_100" },
    { label: "Likes > 1,000", value: "likes_1k" },
    { label: "Engagement > 5%", value: "engagement_5" },
    { label: "Engagement > 10%", value: "engagement_10" },
];

const followerRanges = [
    { label: "1K - 5K", value: "1k_5k" },
    { label: "5K - 10K", value: "5k_10k" },
    { label: "10K - 50K", value: "10k_50k" },
    { label: "50K - 100K", value: "50k_100k" },
    { label: "100K+", value: "100k_plus" },
];

export function Filters({
    showDateFilter = true,
    onFiltersChange,
}: FiltersProps) {
    const [dateRange, setDateRange] = useState<DateRange>({
        from: undefined,
        to: undefined,
    });
    const [openMetrics, setOpenMetrics] = useState(false);
    const [selectedMetrics, setSelectedMetrics] = useState<string[]>([]);
    const [selectedFollowerRanges, setSelectedFollowerRanges] = useState<
        string[]
    >([]);

    const handleDateSelect = (range: DateRange | undefined) => {
        setDateRange(range || { from: undefined, to: undefined });
        onFiltersChange({
            ...(range || { from: undefined, to: undefined }),
            metrics: selectedMetrics,
            followerRanges: selectedFollowerRanges,
        });
    };

    const handleMetricSelect = (value: string) => {
        const updated = selectedMetrics.includes(value)
            ? selectedMetrics.filter((m) => m !== value)
            : [...selectedMetrics, value];
        setSelectedMetrics(updated);
        onFiltersChange({
            ...dateRange,
            metrics: updated,
            followerRanges: selectedFollowerRanges,
        });
    };

    const handleFollowerRangeSelect = (value: string) => {
        const updated = selectedFollowerRanges.includes(value)
            ? selectedFollowerRanges.filter((r) => r !== value)
            : [...selectedFollowerRanges, value];
        setSelectedFollowerRanges(updated);
        onFiltersChange({
            ...dateRange,
            metrics: selectedMetrics,
            followerRanges: updated,
        });
    };

    return (
        <div className="flex flex-wrap items-center gap-2">
            {showDateFilter && (
                <Popover>
                    <PopoverTrigger asChild>
                        <Button
                            variant="outline"
                            className={cn(
                                "justify-start text-left font-normal",
                                !dateRange.from && "text-muted-foreground"
                            )}
                        >
                            {dateRange.from ? (
                                dateRange.to ? (
                                    <>
                                        {format(dateRange.from, "LLL dd, y")} -{" "}
                                        {format(dateRange.to, "LLL dd, y")}
                                    </>
                                ) : (
                                    format(dateRange.from, "LLL dd, y")
                                )
                            ) : (
                                "Date Range"
                            )}
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                            initialFocus
                            mode="range"
                            defaultMonth={dateRange.from}
                            selected={dateRange}
                            onSelect={handleDateSelect}
                            numberOfMonths={2}
                        />
                    </PopoverContent>
                </Popover>
            )}

            <Popover>
                <PopoverTrigger asChild>
                    <Button variant="outline" className="justify-between">
                        Follower Range
                        <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="w-[200px] p-0">
                    <Command>
                        <CommandInput placeholder="Search ranges..." />
                        <CommandList>
                            <CommandEmpty>No range found.</CommandEmpty>
                            <CommandGroup>
                                {followerRanges.map((range) => (
                                    <CommandItem
                                        key={range.value}
                                        onSelect={() =>
                                            handleFollowerRangeSelect(
                                                range.value
                                            )
                                        }
                                    >
                                        <Check
                                            className={cn(
                                                "mr-2 h-4 w-4",
                                                selectedFollowerRanges.includes(
                                                    range.value
                                                )
                                                    ? "opacity-100"
                                                    : "opacity-0"
                                            )}
                                        />
                                        {range.label}
                                    </CommandItem>
                                ))}
                            </CommandGroup>
                        </CommandList>
                    </Command>
                </PopoverContent>
            </Popover>

            <Popover open={openMetrics} onOpenChange={setOpenMetrics}>
                <PopoverTrigger asChild>
                    <Button
                        variant="outline"
                        role="combobox"
                        aria-expanded={openMetrics}
                        className="justify-between"
                    >
                        Metrics
                        <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="w-[200px] p-0">
                    <Command>
                        <CommandInput placeholder="Search metrics..." />
                        <CommandList>
                            <CommandEmpty>No metric found.</CommandEmpty>
                            <CommandGroup>
                                {metrics.map((metric) => (
                                    <CommandItem
                                        key={metric.value}
                                        onSelect={() =>
                                            handleMetricSelect(metric.value)
                                        }
                                    >
                                        <Check
                                            className={cn(
                                                "mr-2 h-4 w-4",
                                                selectedMetrics.includes(
                                                    metric.value
                                                )
                                                    ? "opacity-100"
                                                    : "opacity-0"
                                            )}
                                        />
                                        {metric.label}
                                    </CommandItem>
                                ))}
                            </CommandGroup>
                        </CommandList>
                    </Command>
                </PopoverContent>
            </Popover>

            {/* Active Filters */}
            <div className="flex flex-wrap gap-2">
                {selectedFollowerRanges.map((range) => (
                    <Badge
                        key={range}
                        variant="secondary"
                        className="cursor-pointer"
                        onClick={() => handleFollowerRangeSelect(range)}
                    >
                        {followerRanges.find((r) => r.value === range)?.label}
                        <Check className="ml-1 h-3 w-3" />
                    </Badge>
                ))}
                {selectedMetrics.map((metric) => (
                    <Badge
                        key={metric}
                        variant="secondary"
                        className="cursor-pointer"
                        onClick={() => handleMetricSelect(metric)}
                    >
                        {metrics.find((m) => m.value === metric)?.label}
                        <Check className="ml-1 h-3 w-3" />
                    </Badge>
                ))}
            </div>
        </div>
    );
}
