"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { NotificationsList } from "@/components/notifications/notifications-list";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function NotificationsPage() {
    const [selectedTab, setSelectedTab] = useState("all");

    return (
        <div className="container max-w-4xl py-8">
            <div className="mb-8 space-y-4">
                <h1 className="text-3xl font-bold">Notifications</h1>
                <div className="flex items-center justify-between">
                    <Tabs
                        defaultValue="all"
                        className="w-full"
                        onValueChange={setSelectedTab}
                    >
                        <TabsList>
                            <TabsTrigger value="all">All</TabsTrigger>
                            <TabsTrigger value="unread">Unread</TabsTrigger>
                            <TabsTrigger value="submissions">
                                Submissions
                            </TabsTrigger>
                            <TabsTrigger value="campaigns">
                                Campaigns
                            </TabsTrigger>
                        </TabsList>
                    </Tabs>
                    <Button variant="outline" size="sm">
                        Mark all as read
                    </Button>
                </div>
            </div>

            <NotificationsList filter={selectedTab} />
        </div>
    );
}
