"use client";

import { Bell, Video, CheckCircle, User, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/lib/api/auth-context";
import { useBrandData } from "@/lib/api/brand-context";

export function Header() {
    const { user, logout } = useAuth();
    const { brandData } = useBrandData();

    const brandName = brandData?.name || "Ripples UGC Platform";
    const brandLogo = brandData?.logo;
    const brandUrl = brandData?.homeUrl;

    return (
        <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b bg-background px-6">
            <div className="flex items-center gap-3">
                {brandLogo && (
                    <div className="h-8 w-8 overflow-hidden rounded-md">
                        <Image
                            src={brandLogo}
                            alt={`${brandName} logo`}
                            width={32}
                            height={32}
                            className="h-full w-full object-contain"
                        />
                    </div>
                )}
                {brandUrl ? (
                    <a
                        href={brandUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xl font-semibold hover:underline"
                    >
                        {brandName}
                    </a>
                ) : (
                    <div className="text-xl font-semibold">{brandName}</div>
                )}
            </div>
            <div className="flex items-center gap-4">
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="relative"
                        >
                            <Bell className="h-4 w-4" />
                            {/* <span className="absolute -right-1 -top-1 h-4 w-4 rounded-full bg-red-500 text-[10px] font-medium text-white">
                                2
                            </span> */}
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-[380px]">
                        <div className="flex items-center justify-between p-4">
                            <div className="text-sm font-medium">
                                Notifications
                            </div>
                            <div className="flex items-center gap-2">
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    className="text-xs text-muted-foreground"
                                >
                                    Mark all as read
                                </Button>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    className="text-xs"
                                    asChild
                                >
                                    <Link href="/notifications">See all</Link>
                                </Button>
                            </div>
                        </div>
                        <DropdownMenuSeparator />
                        <div className="max-h-[300px] overflow-y-auto">
                            <div className="p-4 hover:bg-muted">
                                <div className="flex items-start gap-4">
                                    <div className="rounded-full bg-primary/10 p-2">
                                        <Video className="h-4 w-4 text-primary" />
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-sm">
                                            New UGC submission from @creator1
                                        </p>
                                        <p className="text-xs text-muted-foreground">
                                            2 minutes ago
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="p-4 hover:bg-muted">
                                <div className="flex items-start gap-4">
                                    <div className="rounded-full bg-green-500/10 p-2">
                                        <CheckCircle className="h-4 w-4 text-green-500" />
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-sm">
                                            Campaign &quot;Summer
                                            Collection&quot; reached 100
                                            submissions!
                                        </p>
                                        <p className="text-xs text-muted-foreground">
                                            1 hour ago
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </DropdownMenuContent>
                </DropdownMenu>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                            <User className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <div className="flex items-center justify-start gap-2 p-2">
                            <div className="flex flex-col space-y-1">
                                <p className="text-sm font-medium leading-none">
                                    {user?.name}
                                </p>
                                <p className="text-xs leading-none text-muted-foreground">
                                    {user?.email}
                                </p>
                            </div>
                        </div>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem asChild>
                            <Link href="/settings">Settings</Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem
                            onClick={logout}
                            className="text-red-600"
                        >
                            <LogOut className="mr-2 h-4 w-4" />
                            Logout
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </header>
    );
}
