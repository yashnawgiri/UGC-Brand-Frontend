"use client";

import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { AlertTriangle } from "lucide-react";

export function OnboardingRedirectMessage() {
    const router = useRouter();

    return (
        <div className="rounded-lg border bg-amber-50 border-amber-200 p-4 my-4">
            <div className="flex items-start space-x-4">
                <AlertTriangle className="h-5 w-5 text-amber-500 mt-0.5" />
                <div className="space-y-2 flex-1">
                    <h3 className="font-medium text-amber-900">
                        Complete your profile setup
                    </h3>
                    <p className="text-sm text-amber-800">
                        You were redirected because you need to complete the
                        onboarding process before accessing other sections of
                        the platform.
                    </p>
                    <Button
                        size="sm"
                        variant="outline"
                        className="mt-2 bg-white hover:bg-amber-100 text-amber-900 border-amber-300"
                        onClick={() => router.push("/quickstart")}
                    >
                        Continue Setup
                    </Button>
                </div>
            </div>
        </div>
    );
}
