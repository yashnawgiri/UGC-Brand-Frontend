import type React from "react"; // Added import for React
import { Suspense } from "react";

export default function CampaignLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <Suspense>
            <div className="flex min-h-[calc(100vh-4rem)] flex-col">
                <div className="container py-8">{children}</div>
            </div>
        </Suspense>
    );
}
