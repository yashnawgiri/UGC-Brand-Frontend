"use client";

import { PerformanceTrendPoint } from "@/types/dtos/analytics.dto";
import {
    Line,
    LineChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";

interface OverviewProps {
    data: PerformanceTrendPoint[];
}

export function Overview({ data }: OverviewProps) {
    console.log("Overview", data);
    // Transform the data for the chart
    const chartData = data.map((point) => ({
        date: new Date(point.date).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
        }),
        submissions: point.submissions,
        engagement: point.engagementRate,
        views: point.views,
    }));

    // Show message if no data
    if (!data || data.length === 0) {
        return (
            <div className="h-[350px] w-full flex items-center justify-center text-muted-foreground">
                No performance data available
            </div>
        );
    }
    return (
        <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <LineChart
                    data={chartData}
                    margin={{ top: 5, right: 20, bottom: 5, left: 0 }}
                >
                    <XAxis
                        dataKey="date"
                        stroke="#888888"
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                        tick={{ fontSize: 12 }}
                        tickFormatter={(value) => {
                            // On smaller screens, show shorter date format
                            return window.innerWidth < 500
                                ? value.split(" ")[1]
                                : value;
                        }}
                    />
                    <YAxis
                        stroke="#888888"
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                        tickFormatter={(value) => `${value}`}
                        width={35}
                    />
                    <Tooltip
                        contentStyle={{
                            backgroundColor: "hsl(var(--background))",
                            border: "1px solid hsl(var(--border))",
                            borderRadius: "var(--radius)",
                        }}
                    />
                    <Line
                        type="monotone"
                        dataKey="submissions"
                        stroke="#7C3AED"
                        strokeWidth={2}
                        dot={false}
                        name="Submissions"
                    />
                    <Line
                        type="monotone"
                        dataKey="engagement"
                        stroke="#10B981"
                        strokeWidth={2}
                        dot={false}
                        name="Engagement %"
                    />
                    <Line
                        type="monotone"
                        dataKey="views"
                        stroke="#3B82F6"
                        strokeWidth={2}
                        dot={false}
                        name="Views"
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
}
