"use client";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { X, Facebook } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

interface AnnouncementBarProps {
    title: string;
    description: string;
    actionLabel?: string;
    actionHref?: string;
    variant?: "default" | "destructive" | "warning" | "info";
    icon?: React.ReactNode;
    dismissable?: boolean;
}

export function AnnouncementBar({
    title,
    description,
    actionLabel,
    actionHref,
    variant = "info",
    icon,
    dismissable = true,
}: AnnouncementBarProps) {
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        // load from localStore 
        const hideAnnouncementBarUntil = localStorage.getItem(
            "hide_announcement_bar_until"
        );
        if (hideAnnouncementBarUntil) {
            const expiry = new Date(hideAnnouncementBarUntil);
            if (new Date() < expiry) {
                setIsVisible(false);
            }
        }
    }, []);

    if (!isVisible) return null;

    // Determine alert background and text colors based on variant
    const getAlertClasses = () => {
        switch (variant) {
            case "destructive":
                return "bg-destructive/15 border-destructive/30 text-destructive";
            case "warning":
                return "bg-yellow-50 border-yellow-100 text-yellow-800";
            case "info":
                return "bg-blue-50 border-blue-100 text-blue-800";
            default:
                return "bg-background border-border";
        }
    };

    return (
        <Alert
            className={`relative mb-4 flex items-center justify-between ${getAlertClasses()}`}
        >
            <div className="flex items-center gap-3">
                {icon}
                <div>
                    <AlertTitle>{title}</AlertTitle>
                    <AlertDescription>{description}</AlertDescription>
                </div>
            </div>
            <div className="flex items-center gap-2">
                {actionLabel && actionHref && (
                    <Button
                        variant="outline"
                        size="sm"
                        className="h-8 border-current text-current hover:bg-current hover:bg-opacity-10 hover:text-current"
                        asChild
                    >
                        <Link href={actionHref}>{actionLabel}</Link>
                    </Button>
                )}
                {dismissable && (
                    <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0 text-current hover:bg-current hover:bg-opacity-10 hover:text-current"
                        onClick={() => {
                            setIsVisible(false);
                            localStorage.setItem(
                                "hide_announcement_bar_until",
                                new Date(new Date().getTime() + 10 * 60 * 1000).toISOString() // 10 mins
                            );
                        }}
                    >
                        <X className="h-4 w-4" />
                        <span className="sr-only">Dismiss</span>
                    </Button>
                )}
            </div>
        </Alert>
    );
}

export function FacebookConnectAnnouncementBar() {
    return (
        <AnnouncementBar
            title="Facebook Not Connected"
            description="Connect your Facebook account to access Instagram business features and manage your UGC campaigns more effectively."
            actionLabel="Connect Now"
            actionHref="/quickstart?step=1"
            variant="info"
            icon={<Facebook className="h-5 w-5 text-blue-500" />}
        />
    );
}
