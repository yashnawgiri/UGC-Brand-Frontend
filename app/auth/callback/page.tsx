"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Loader2 } from "lucide-react";

export default function AuthCallback() {
    const router = useRouter();
    const queryParams = useSearchParams();

    useEffect(() => {
        // Parse hash fragment if present (Facebook returns token in fragment)
        const hash = window.location.hash;
        const state = queryParams.get("state");

        // Determine where to redirect
        let redirectPath = "/quickstart?step=1";

        // If hash fragment exists, include it
        if (hash) {
            redirectPath += `&${hash.slice(1)}`;
        }

        if (state) {
            redirectPath += `&state=${state}`;
        }

        console.log("Callback redirectPath", redirectPath);

        // Redirect back to the original page
        router.replace(redirectPath);
    }, [router, queryParams]);

    return (
        <div className="flex h-screen w-full items-center justify-center">
            <div className="flex flex-col items-center gap-4">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <p className="text-lg">
                    Processing authentication, please wait...
                </p>
            </div>
        </div>
    );
}
