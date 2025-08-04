"use client";

import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { LayoutWrapper } from "@/components/layout-wrapper";
import { AppSidebar } from "@/components/sidebar";
import { usePathname } from "next/navigation";
import type React from "react"; // Added import for React
import { Suspense } from "react";

export function LayoutWrapperAuth({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const isAuthPage = pathname?.startsWith("/auth");
    const isQuickstartPage = pathname?.startsWith("/quickstart");
    const isPrivacyPolicy = pathname === "/privacy-policy";
    const isDataDeletionStatus = pathname === "/data-deletion-status";

    if (isAuthPage || isQuickstartPage || isDataDeletionStatus) {
        return (
            <div className="min-h-screen flex flex-col">
                <Suspense>
                    <main className="flex-1 pb-24">{children}</main>
                </Suspense>
                <Footer />
            </div>
        );
    }

    if (isPrivacyPolicy) {
        return (
            <div className="min-h-screen flex flex-col">
                <main className="flex-1 pb-24">{children}</main>
                <Footer />
            </div>
        );
    }

    return (
        <div className="flex min-h-screen">
            <AppSidebar />
            <LayoutWrapper>
                <Header />
                <main className="flex-1 pb-24">{children}</main>
                <Footer />
            </LayoutWrapper>
        </div>
    );
}
