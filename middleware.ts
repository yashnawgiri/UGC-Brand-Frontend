import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { brandApi } from "./lib/api/api";

const PUBLIC_PATHS = /^\/(api|_next|auth|favicon.ico|privacy-policy|data-deletion-status)/;
const QUICKSTART_PATHS = /^\/quickstart/;

export async function middleware(request: NextRequest) {
    console.log("middleware triggered for path:", request.nextUrl.pathname);

    // Skip middleware for public paths
    if (PUBLIC_PATHS.test(request.nextUrl.pathname)) {
        console.log("Skipping middleware for public path");
        return NextResponse.next();
    }

    // Get auth token from cookie
    const token = request.cookies.get("token")?.value;

    console.log("Token found:", !!token);

    // If no token is found, redirect to login
    if (!token) {
        console.log("No token, redirecting to login");
        return NextResponse.redirect(new URL("/auth/login", request.url));
    }

    // For authenticated routes, check if the user has completed onboarding
    try {
        // Get brand profile data (cached if possible)
        const brandData = await brandApi.getProfileWithToken(token);

        // Check if any required step is missing
        const isProfileComplete = Boolean(
            brandData.data.name &&
                brandData.data.phone &&
                brandData.data.homeUrl
        );

        const isFacebookConnected = Boolean(brandData.data.instagramProfile);

        // Check if user has skipped the Facebook connection step
        const hasFacebookSkipFlag =
            request.cookies.get("fb_connection_skipped")?.value === "true";

        console.log("isFacebookConnected", isFacebookConnected);
        console.log("hasFacebookSkipFlag", hasFacebookSkipFlag);

        // If not on quickstart path and any step is missing, redirect to the appropriate quickstart step
        if (!QUICKSTART_PATHS.test(request.nextUrl.pathname)) {
            if (!isProfileComplete) {
                console.log(
                    "Profile incomplete, redirecting to quickstart step 0"
                );
                return NextResponse.redirect(
                    new URL("/quickstart?step=0&redirected=true", request.url)
                );
            }

            // Only redirect to Facebook step if not connected AND not explicitly skipped
            if (!isFacebookConnected && !hasFacebookSkipFlag) {
                console.log(
                    "Facebook not connected and not skipped, redirecting to quickstart step 1"
                );
                return NextResponse.redirect(
                    new URL("/quickstart?step=1&redirected=true", request.url)
                );
            }
        }

        console.log("All checks passed, proceeding with request");
        return NextResponse.next();
    } catch (error) {
        console.error("Error in middleware:", error);
        // If there's an error (including 401), redirect to login
        if (error instanceof Error && error.message.includes("401")) {
            return NextResponse.redirect(new URL("/auth/login", request.url));
        }
        // For other errors, allow the request to proceed to avoid blocking users
        return NextResponse.next();
    }
}

export const config = {
    matcher: [
        // Match all paths except static assets and API routes
        "/((?!_next/static|_next/image).*)",
    ],
};
