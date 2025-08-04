"use client";

import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";

export function LayoutWrapper({ children }: { children: React.ReactNode }) {
    const [isCollapsed, setIsCollapsed] = useState(false);

    // Listen for changes in sidebar state
    useEffect(() => {
        const handleStorageChange = () => {
            const sidebarState = localStorage.getItem("sidebar-collapsed");
            setIsCollapsed(sidebarState === "true");
        };

        // Initial check
        handleStorageChange();

        window.addEventListener("storage", handleStorageChange);
        return () => window.removeEventListener("storage", handleStorageChange);
    }, []);

    return (
        <div
            className={cn(
                "flex-1 flex flex-col transition-all duration-300",
                isCollapsed ? "ml-[70px]" : "ml-64"
            )}
        >
            {children}
        </div>
    );
}
