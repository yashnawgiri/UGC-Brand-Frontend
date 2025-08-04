import {
    Bell,
    Video,
    CheckCircle,
    Users,
    TrendingUp,
    AlertCircle,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface Notification {
    id: string;
    type: "submission" | "campaign" | "system";
    title: string;
    description: string;
    timestamp: string;
    read: boolean;
    icon: keyof typeof icons;
    action?: {
        label: string;
        href: string;
    };
}

const icons = {
    video: Video,
    check: CheckCircle,
    users: Users,
    trending: TrendingUp,
    alert: AlertCircle,
    bell: Bell,
};

const notifications: Notification[] = [
    {
        id: "1",
        type: "submission",
        title: "New UGC submission",
        description:
            "@creator1 submitted a new video for Summer Collection campaign",
        timestamp: "2 minutes ago",
        read: false,
        icon: "video",
        action: {
            label: "Review submission",
            href: "/dashboard",
        },
    },
    {
        id: "2",
        type: "campaign",
        title: "Campaign milestone reached",
        description: "Summer Collection campaign reached 100 submissions!",
        timestamp: "1 hour ago",
        read: false,
        icon: "check",
        action: {
            label: "View campaign",
            href: "/campaign",
        },
    },
    {
        id: "3",
        type: "campaign",
        title: "New campaign performers",
        description: "5 new creators qualified for your active campaigns",
        timestamp: "3 hours ago",
        read: true,
        icon: "users",
        action: {
            label: "View creators",
            href: "/creators",
        },
    },
    {
        id: "4",
        type: "submission",
        title: "Viral UGC content",
        description: "A submission from @creator2 reached 1M views!",
        timestamp: "5 hours ago",
        read: true,
        icon: "trending",
        action: {
            label: "View analytics",
            href: "/analytics",
        },
    },
    {
        id: "5",
        type: "system",
        title: "System maintenance",
        description:
            "Scheduled maintenance in 24 hours. Service might be interrupted.",
        timestamp: "1 day ago",
        read: true,
        icon: "alert",
    },
];

interface NotificationsListProps {
    filter?: string;
}

export function NotificationsList({ filter = "all" }: NotificationsListProps) {
    const filteredNotifications = notifications.filter((notification) => {
        if (filter === "unread") return !notification.read;
        if (filter === "submissions") return notification.type === "submission";
        if (filter === "campaigns") return notification.type === "campaign";
        return true;
    });

    return (
        <div className="space-y-4">
            {filteredNotifications.map((notification) => {
                const Icon = icons[notification.icon];
                return (
                    <Card
                        key={notification.id}
                        className={`p-4 transition-colors hover:bg-muted/50 ${
                            !notification.read
                                ? "border-l-4 border-l-primary"
                                : ""
                        }`}
                    >
                        <div className="flex items-start gap-4">
                            <div
                                className={`rounded-full p-2 ${
                                    !notification.read
                                        ? "bg-primary/10 text-primary"
                                        : "bg-muted text-muted-foreground"
                                }`}
                            >
                                <Icon className="h-4 w-4" />
                            </div>
                            <div className="flex-1 space-y-1">
                                <p
                                    className={`text-sm font-medium ${
                                        !notification.read
                                            ? ""
                                            : "text-muted-foreground"
                                    }`}
                                >
                                    {notification.title}
                                </p>
                                <p className="text-sm text-muted-foreground">
                                    {notification.description}
                                </p>
                                <div className="flex items-center justify-between">
                                    <p className="text-xs text-muted-foreground">
                                        {notification.timestamp}
                                    </p>
                                    {notification.action && (
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            className="text-xs"
                                            asChild
                                        >
                                            <Link
                                                href={notification.action.href}
                                            >
                                                {notification.action.label}
                                            </Link>
                                        </Button>
                                    )}
                                </div>
                            </div>
                        </div>
                    </Card>
                );
            })}

            {filteredNotifications.length === 0 && (
                <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center">
                    <Bell className="h-8 w-8 text-muted-foreground/50" />
                    <h3 className="mt-4 text-lg font-semibold">
                        No notifications
                    </h3>
                    <p className="text-sm text-muted-foreground">
                        {filter === "all"
                            ? "You're all caught up! No notifications to show."
                            : `No ${filter} notifications to show.`}
                    </p>
                </div>
            )}
        </div>
    );
}
