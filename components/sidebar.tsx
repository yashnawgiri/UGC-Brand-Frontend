"use client";

import { Button } from "@/components/ui/button";
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip";
import { useAuth } from "@/lib/api/auth-context";
import { useBrandData } from "@/lib/api/brand-context";
import { cn } from "@/lib/utils";
import {
    BarChart2,
    Calculator,
    ChevronLeft,
    ChevronRight,
    Home,
    LogOut,
    Package2,
    Phone,
    Settings,
    Star,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export function AppSidebar() {
    const pathname = usePathname();
    const [isCollapsed, setIsCollapsed] = useState(false);
    const { brandData } = useBrandData();
    const { logout } = useAuth();

    const brandName = brandData?.name || "Ripples UGC";
    const brandLogo = brandData?.logo;

    const menuItems = [
        {
            title: "Home - UGC Content",
            icon: Home,
            href: "/dashboard",
            active: pathname === "/dashboard",
        },
        {
            title: "Campaign Setup",
            icon: Settings,
            href: "/campaign",
            active:
                pathname.startsWith("/campaign") &&
                !pathname.startsWith("/review-campaign"),
        },
        {
            title: "Review Campaign",
            icon: Star,
            href: "/review-campaign",
            active: pathname.startsWith("/review-campaign"),
        },
        {
            title: "Analytics & Performance",
            icon: BarChart2,
            href: "/analytics",
            active: pathname === "/analytics",
        },
        {
            title: "Pricing Calculator",
            icon: Calculator,
            href: "/pricing-calculator",
            active: pathname === "/pricing-calculator",
        },
        {
            title: "Contact Us",
            icon: Phone,
            href: "/contact",
            active: pathname === "/contact",
        },
        {
            title: "Settings",
            icon: Settings,
            href: "/settings",
            active: pathname === "/settings",
        },
    ];

    const handleLogout = () => {
        logout();
    };

    return (
        <div
            className={cn(
                "fixed top-0 left-0 z-30 flex h-full flex-col border-r bg-background transition-all duration-300",
                isCollapsed ? "w-[70px]" : "w-64"
            )}
        >
            <div className="sticky top-0 flex h-16 items-center justify-between border-b px-4">
                <div
                    className={cn(
                        "flex items-center gap-2",
                        isCollapsed && "hidden"
                    )}
                >
                    {brandLogo ? (
                        <div className="h-6 w-6 overflow-hidden">
                            <Image
                                src={brandLogo}
                                alt={`${brandName} logo`}
                                width={24}
                                height={24}
                                className="h-full w-full object-contain"
                            />
                        </div>
                    ) : (
                        <Package2 className="h-6 w-6" />
                    )}
                    <span className="font-semibold">{brandName}</span>
                </div>
                <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8"
                    onClick={() => setIsCollapsed(!isCollapsed)}
                >
                    {isCollapsed ? (
                        <ChevronRight className="h-4 w-4" />
                    ) : (
                        <ChevronLeft className="h-4 w-4" />
                    )}
                </Button>
            </div>
            <TooltipProvider delayDuration={0}>
                <nav className="flex-1 space-y-1 p-2">
                    {menuItems.map((item) => (
                        <Tooltip key={item.title}>
                            <TooltipTrigger asChild>
                                <Link
                                    href={item.href}
                                    className={cn(
                                        "flex h-10 items-center gap-2 rounded-md px-3 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
                                        item.active && "bg-accent",
                                        isCollapsed && "justify-center"
                                    )}
                                >
                                    <item.icon className="h-4 w-4" />
                                    {!isCollapsed && <span>{item.title}</span>}
                                </Link>
                            </TooltipTrigger>
                            {isCollapsed && (
                                <TooltipContent side="right">
                                    {item.title}
                                </TooltipContent>
                            )}
                        </Tooltip>
                    ))}
                </nav>
            </TooltipProvider>

            {/* Logout Button */}
            <div className="p-2 mt-auto border-t">
                <TooltipProvider delayDuration={0}>
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <Button
                                variant="ghost"
                                className={cn(
                                    "flex h-9 w-full items-center gap-2 rounded-md px-3 text-sm font-medium text-destructive transition-colors hover:bg-destructive/10",
                                    isCollapsed && "justify-center"
                                )}
                                onClick={handleLogout}
                            >
                                <LogOut className="h-4 w-4" />
                                {!isCollapsed && <span>Logout</span>}
                            </Button>
                        </TooltipTrigger>
                        {isCollapsed && (
                            <TooltipContent side="right">Logout</TooltipContent>
                        )}
                    </Tooltip>
                </TooltipProvider>
            </div>
        </div>
    );
}
