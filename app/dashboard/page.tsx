"use client";

import { ContentManagement } from "@/components/dashboard/content-management";
import { Suspense, useEffect, useState } from "react";
import DashboardLoading from "./loading";
import { FacebookConnectAnnouncementBar } from "@/components/ui/announcement-bar";
import { useAuth } from "@/lib/api/auth-context";

export default function DashboardPage() {
    const { brand, isFacebookConnected } = useAuth();
    const [showFacebookAnnouncement, setShowFacebookAnnouncement] =
        useState(false);

    useEffect(() => {
        // Only show the announcement if:
        // 1. Brand exists
        // 2. Facebook is not connected
        // 3. User hasn't skipped the Facebook connection step
        if (brand && !isFacebookConnected(brand)) {
            // Check if there's a skip cookie
            const skipFacebookConnection = document.cookie
                .split("; ")
                .find((row) => row.startsWith("fb_connection_skipped="))
                ?.split("=")[1];

            console.log("skipFacebookConnection", skipFacebookConnection);
            // Only show announcement if user hasn't explicitly skipped it
            setShowFacebookAnnouncement(skipFacebookConnection === "true");
        } else {
            setShowFacebookAnnouncement(false);
        }
    }, [brand, isFacebookConnected]);

    return (
        <div className="space-y-4">
            {showFacebookAnnouncement && <FacebookConnectAnnouncementBar />}
            <Suspense fallback={<DashboardLoading />}>
                <ContentManagement />
            </Suspense>
        </div>
    );
}
