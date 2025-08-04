"use client";

import { Steps } from "@/components/ui/steps";
import { useSearchParams } from "next/navigation";
import { Package2 } from "lucide-react";
import { Suspense } from "react";
import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";
import { useAuth } from "@/lib/api/auth-context";

const steps = [
    { number: 1, title: "Complete Profile", subtitle: "Add your details" },
    { number: 2, title: "Link Facebook", subtitle: "Connect your account" },
    {
        number: 3,
        title: "Create Campaign",
        subtitle: "Launch your first campaign",
    },
];

export default function QuickstartLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const searchParams = useSearchParams();
    const stepParam = searchParams.get("step");
    const currentStep = stepParam ? parseInt(stepParam) : 0;
    const { logout } = useAuth();

    return (
        <Suspense>
            <div className="min-h-screen flex flex-col bg-muted/50">
                <div className="container mx-auto max-w-4xl py-8 px-4">
                    <div className="flex justify-between items-center mb-8">
                        <h1 className="text-2xl font-bold tracking-tight">
                            Quick Start Guide
                        </h1>
                        <Button
                            variant="ghost"
                            size="sm"
                            className="flex items-center gap-2 text-destructive hover:bg-destructive/10"
                            onClick={logout}
                        >
                            <LogOut className="h-4 w-4" />
                            <span>Logout</span>
                        </Button>
                    </div>
                    <div className="mb-8 space-y-8">
                        <div className="flex flex-col items-center space-y-2 text-center">
                            <Package2 className="h-12 w-12" />
                            <h1 className="text-3xl font-bold">
                                Welcome! Let&apos;s get you started
                            </h1>
                            <p className="text-muted-foreground">
                                Complete these steps to start managing your UGC
                                campaigns
                            </p>
                        </div>
                        <div className="flex justify-center">
                            <Steps steps={steps} currentStep={currentStep} />
                        </div>
                    </div>
                    {children}
                </div>
            </div>
        </Suspense>
    );
}
