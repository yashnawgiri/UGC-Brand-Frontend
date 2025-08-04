"use client";

import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { useToast } from "@/components/ui/use-toast";
import { BrandService } from "@/lib/api/brand.service";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { format } from "date-fns";
import {
    AlertCircle,
    Check,
    Facebook,
    InfoIcon,
    Instagram,
    Shield,
} from "lucide-react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import Cookies from "js-cookie";

interface InstagramProfileDetails {
    id: string;
    username: string;
    followers?: number;
    profilePicture?: string;
    facebookPageId?: string;
    facebookPageName?: string;
    businessAccountId?: string;
    tokenExpiry?: Date;
}

interface FacebookStepProps {
    onComplete: (data: { facebookConnected: boolean }) => void;
    initialData: { facebookConnected: boolean };
    onBack?: () => void;
}

export function FacebookStep({
    onComplete,
    initialData,
    onBack,
}: FacebookStepProps) {
    const [isConnected, setIsConnected] = useState(
        initialData.facebookConnected
    );
    const [isLoading, setIsLoading] = useState(false);
    const [instagramDetails, setInstagramDetails] =
        useState<InstagramProfileDetails | null>(null);
    const { toast } = useToast();
    const searchParams = useSearchParams();

    // Fetch brand profile on component mount to check Instagram connection
    useEffect(() => {
        const checkProfile = async () => {
            try {
                const result = await BrandService.getProfile();

                if (result.data?.instagramProfile) {
                    setIsConnected(true);

                    // Extract and format Instagram profile details
                    const profile = result.data.instagramProfile;
                    setInstagramDetails({
                        id: profile.id,
                        username: profile.username,
                        followers: profile.followers,
                        profilePicture: profile.profilePicture,
                        facebookPageId: profile.facebookPageId,
                        facebookPageName: profile.facebookPageName,
                        businessAccountId: profile.businessAccountId,
                        tokenExpiry: profile.tokenExpiry
                            ? new Date(profile.tokenExpiry)
                            : undefined,
                    });
                }
            } catch (error) {
                console.error("Failed to fetch brand profile:", error);
            }
        };

        checkProfile();
    }, []);

    // Check for access token in URL on component mount
    useEffect(() => {
        const accessToken = searchParams.get("access_token");
        const state = searchParams.get("state");

        // Validate state to prevent CSRF
        if (state === localStorage.getItem("fb_auth_state")) {
            if (accessToken) {
                handleTokenReceived(accessToken);
            }

            // Clear state from localStorage
            localStorage.removeItem("fb_auth_state");
        } else if (state) {
            toast({
                title: "Authentication Error",
                description: "Invalid state parameter, possible CSRF attack",
                variant: "destructive",
            });
        }

        // Check for error
        const error = searchParams.get("error");
        if (error) {
            toast({
                title: "Authentication Error",
                description: "Failed to connect with Facebook ",
                variant: "destructive",
            });
            console.error(error);
        }
    }, [searchParams, toast]);

    const handleTokenReceived = async (token: string) => {
        setIsLoading(true);
        try {
            // Save token to backend
            const result = await BrandService.saveFbAuthToken(token);

            setIsConnected(true);

            // If the result includes Instagram profile details, store them
            if (result.data?.instagramProfile) {
                const profile = result.data.instagramProfile;
                setInstagramDetails({
                    id: profile.id,
                    username: profile.username,
                    followers: profile.followers,
                    profilePicture: profile.profilePicture,
                    facebookPageId: profile.facebookPageId,
                    facebookPageName: profile.facebookPageName,
                    businessAccountId: profile.businessAccountId,
                    tokenExpiry: profile.tokenExpiry
                        ? new Date(profile.tokenExpiry)
                        : undefined,
                });
            }

            toast({
                title: "Connected",
                description:
                    "Facebook account and Instagram business profile connected successfully",
            });

            // Clear the URL fragment
            if (typeof window !== "undefined") {
                window.history.replaceState(
                    {},
                    document.title,
                    window.location.pathname
                );
            }

            // Complete this step
            onComplete({ facebookConnected: true });
        } catch (error) {
            toast({
                title: "Error",
                description: "Failed to connect Facebook/Instagram accounts",
                variant: "destructive",
            });
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleConnect = async () => {
        setIsLoading(true);
        try {
            // Get OAuth URL from backend
            const result = await BrandService.getFacebookOAuthUrl();

            if (result.data?.url) {
                // Store state in localStorage for CSRF validation
                if (result.data.state) {
                    localStorage.setItem("fb_auth_state", result.data.state);
                }

                // Redirect to Facebook login
                window.location.href = result.data.url;
            } else {
                throw new Error("Failed to get Facebook OAuth URL");
            }
        } catch (error) {
            toast({
                title: "Error",
                description: "Failed to initiate Facebook login",
                variant: "destructive",
            });
            console.error(error);
            setIsLoading(false);
        }
    };

    const handleSkipStep = () => {
        Cookies.set("fb_connection_skipped", "true", { expires: 365 }); // Set for 1 year

        toast({
            title: "Facebook Integration Skipped",
            description:
                "You can connect your Facebook account later from the dashboard",
        });
        onComplete({ facebookConnected: false });
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Connect Social Accounts</CardTitle>
                <CardDescription>
                    Link your Facebook and Instagram business accounts
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="rounded-lg border bg-muted/50 p-6">
                    <div className="flex flex-col items-center space-y-4 text-center">
                        <div className="flex items-center space-x-4">
                            <Facebook className="h-12 w-12 text-[#1877F2]" />
                            <Instagram className="h-12 w-12 text-[#E4405F]" />
                        </div>
                        <div className="space-y-2">
                            <h3 className="font-semibold">
                                Social Media Integration
                            </h3>
                            <p className="text-sm text-muted-foreground">
                                Connect your Facebook account to access your
                                Instagram business profile and manage your UGC
                                campaigns
                            </p>
                        </div>
                    </div>
                </div>

                {/* Meta Trust Badge */}
                <div className="flex items-center gap-2 rounded-md border border-blue-100 bg-blue-50 p-3">
                    <Shield className="h-5 w-5 text-blue-600" />
                    <span className="text-sm font-medium text-blue-600">
                        Trusted by Meta
                    </span>
                </div>

                {/* Permissions Education */}
                <Accordion
                    type="single"
                    collapsible
                    className="w-full border rounded-md"
                >
                    <AccordionItem value="permissions">
                        <AccordionTrigger className="px-4 font-medium">
                            <div className="flex items-center gap-2">
                                <InfoIcon className="h-4 w-4 text-blue-600" />
                                <span>Permissions we request and why</span>
                            </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-4 pb-4">
                            <div className="space-y-3 text-sm">
                                <p className="text-muted-foreground">
                                    To provide the best UGC campaign management
                                    experience, we need the following
                                    permissions:
                                </p>
                                <ul className="space-y-2 list-disc pl-5">
                                    <li>
                                        <span className="font-medium">
                                            Instagram basic
                                        </span>
                                        : To access your profile information
                                    </li>
                                    <li>
                                        <span className="font-medium">
                                            Instagram manage comments
                                        </span>
                                        : To monitor and respond to UGC campaign
                                        mentions
                                    </li>
                                    <li>
                                        <span className="font-medium">
                                            Instagram insights
                                        </span>
                                        : To analyze campaign performance
                                        metrics
                                    </li>
                                    <li>
                                        <span className="font-medium">
                                            Pages management
                                        </span>
                                        : To link with your business page and
                                        receive webhooks
                                    </li>
                                    <li>
                                        <span className="font-medium">
                                            Business management
                                        </span>
                                        : To properly connect with your
                                        Instagram business profile
                                    </li>
                                </ul>
                                <p className="text-xs mt-2">
                                    We will never post anything to your accounts
                                    without your explicit permission.
                                </p>
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>

                {isConnected ? (
                    <div className="space-y-4">
                        <div className="flex items-center justify-center gap-2 rounded-lg border border-green-500 bg-green-500/10 p-4 text-green-500">
                            <Check className="h-5 w-5" />
                            <span>Successfully connected to Facebook</span>
                        </div>

                        {instagramDetails && (
                            <div className="rounded-lg border p-4 space-y-3">
                                <div className="flex items-center space-x-4">
                                    {instagramDetails.profilePicture && (
                                        <Image
                                            src={
                                                instagramDetails.profilePicture
                                            }
                                            alt={instagramDetails.username}
                                            width={1000}
                                            height={1000}
                                            className="h-12 w-12 rounded-full object-cover"
                                        />
                                    )}
                                    <div>
                                        <h4 className="font-medium">
                                            {instagramDetails.username}
                                        </h4>
                                        {instagramDetails.followers && (
                                            <p className="text-sm text-muted-foreground">
                                                {instagramDetails.followers.toLocaleString()}{" "}
                                                followers
                                            </p>
                                        )}
                                    </div>
                                </div>

                                {/* Display additional account details */}
                                <div className="text-sm space-y-1 pt-2 border-t">
                                    {instagramDetails.facebookPageName && (
                                        <div className="flex justify-between">
                                            <span className="text-muted-foreground">
                                                Facebook Page:
                                            </span>
                                            <span>
                                                {
                                                    instagramDetails.facebookPageName
                                                }
                                            </span>
                                        </div>
                                    )}

                                    {instagramDetails.tokenExpiry && (
                                        <div className="flex justify-between">
                                            <span className="text-muted-foreground">
                                                Token Expires:
                                            </span>
                                            <span>
                                                {format(
                                                    instagramDetails.tokenExpiry,
                                                    "PPP"
                                                )}
                                            </span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                ) : (
                    <div className="rounded-md border-l-4 border-amber-400 bg-amber-50 p-4">
                        <div className="flex">
                            <div className="flex-shrink-0">
                                <AlertCircle className="h-5 w-5 text-amber-400" />
                            </div>
                            <div className="ml-3">
                                <p className="text-sm text-amber-700">
                                    You need to connect your Instagram business
                                    account to continue. We use this to help
                                    manage your UGC campaigns.
                                </p>
                            </div>
                        </div>
                    </div>
                )}

                <div className="flex flex-col space-y-4 pt-6">
                    {!isConnected ? (
                        <>
                            <Button
                                onClick={handleConnect}
                                className="w-full bg-[#1877F2] hover:bg-[#1877F2]/90"
                                disabled={isLoading}
                            >
                                {isLoading ? (
                                    "Connecting..."
                                ) : (
                                    <>Connect with Facebook</>
                                )}
                            </Button>
                            <Button
                                variant="outline"
                                onClick={handleSkipStep}
                                className="w-full"
                            >
                                Skip for now
                            </Button>
                        </>
                    ) : (
                        <Button
                            className="w-full bg-[#7C3AED] hover:bg-[#7C3AED]/90"
                            onClick={() =>
                                onComplete({ facebookConnected: true })
                            }
                        >
                            Continue
                        </Button>
                    )}
                    {onBack && (
                        <Button
                            variant="outline"
                            className="w-full"
                            onClick={onBack}
                        >
                            Back
                        </Button>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}
