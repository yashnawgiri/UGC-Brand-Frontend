"use client";

import { Suspense, useEffect, useState } from "react";
import { ProfileStep } from "@/components/quickstart/profile-step";
import { FacebookStep } from "@/components/quickstart/facebook-step";
import { CampaignStep } from "@/components/quickstart/campaign-step";
import { useRouter, useSearchParams } from "next/navigation";
import { OnboardingRedirectMessage } from "@/components/ui/onboarding-redirect-message";
import { BrandService } from "@/lib/api/brand.service";
import { brandApi } from "@/lib/api/api";

export default function QuickstartPage() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const [currentStep, setCurrentStep] = useState(
        parseInt(searchParams.get("step") || "0")
    );
    const [showRedirectMessage, setShowRedirectMessage] = useState(false);
    const [categories, setCategories] = useState<string[]>([]);
    const [formData, setFormData] = useState({
        brandName: "",
        homeUrl: "",
        phone: "",
        email: "",
        logoUrl: "",
        category: "",
        description: "",
        facebookConnected: false,
        facebookSkipped: false,
        campaign: {
            name: "",
            description: "",
            startDate: null as Date | null,
            endDate: null as Date | null,
            contentType: "reel",
            minFollowers: "1000",
        },
    });
    const [isLoading, setIsLoading] = useState(true);

    // Fetch profile data and set correct step
    useEffect(() => {
        const fetchProfileAndSetStep = async () => {
            try {
                setIsLoading(true);
                const response = await BrandService.getProfile();
                const brand = response.data;

                if (brand) {
                    // Update form data with brand info
                    setFormData((prev) => ({
                        ...prev,
                        brandName: brand.name || "",
                        homeUrl: brand.homeUrl || "",
                        phone: brand.phone || "",
                        email: brand.email || "",
                        logoUrl: brand.logo || "",
                        category: brand.category || "",
                        description: brand.description || "",
                        facebookConnected: Boolean(brand.instagramProfile),
                    }));

                    // Determine appropriate step based on profile completeness
                    const profileComplete = Boolean(
                        brand.name && brand.phone && brand.homeUrl
                    );
                    const instagramConnected = Boolean(brand.instagramProfile);

                    // Override step from URL if profile incompleteness requires earlier step
                    const paramStep = searchParams.get("step")
                        ? parseInt(searchParams.get("step") || "0")
                        : 0;

                    if (!profileComplete) {
                        // If profile is incomplete, force step 0
                        setCurrentStep(0);
                        if (paramStep !== 0) {
                            router.replace("/quickstart?step=0");
                        }
                    } else if (
                        !instagramConnected &&
                        paramStep > 1 &&
                        !formData.facebookSkipped
                    ) {
                        // If Instagram not connected but trying to skip ahead (and user hasn't explicitly skipped)
                        setCurrentStep(1);
                        router.replace("/quickstart?step=1");
                    } else {
                        // Otherwise use the step from URL
                        setCurrentStep(paramStep);
                    }
                }
            } catch (error) {
                console.error("Failed to fetch profile:", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchProfileAndSetStep();
    }, [searchParams, router, formData.facebookSkipped]);

    // Update step when URL parameter changes
    useEffect(() => {
        // Check if the user was redirected from another page
        const redirected = searchParams.get("redirected");
        if (redirected === "true") {
            setShowRedirectMessage(true);
        }

        if (categories.length === 0) {
            fetchCategories();
        }
    }, [searchParams]);

    const handleStepComplete = (stepData: any) => {
        setFormData((prev) => ({ ...prev, ...stepData }));
        const nextStep = currentStep + 1;
        setCurrentStep(nextStep);
        // Update URL to reflect new step
        router.push(`/quickstart?step=${nextStep}`);
    };

    const handleStepBack = () => {
        if (currentStep > 0) {
            const prevStep = currentStep - 1;
            setCurrentStep(prevStep);
            // Update URL to reflect new step
            router.push(`/quickstart?step=${prevStep}`);
        }
    };

    if (isLoading) {
        return (
            <div className="flex justify-center items-center py-12">
                Loading...
            </div>
        );
    }

    async function fetchCategories() {
        const response = await brandApi.getCategories();
        setCategories(response.data);
    }

    return (
        <div className="space-y-8">
            {showRedirectMessage && <OnboardingRedirectMessage />}

            {currentStep === 0 && (
                <ProfileStep
                    onComplete={handleStepComplete}
                    initialData={formData}
                    key="profile-step"
                    categories={categories}
                />
            )}
            {currentStep === 1 && (
                <Suspense>
                    <FacebookStep
                        onComplete={(data) => {
                            // If user skipped Facebook connection, mark it as skipped
                            if (!data.facebookConnected) {
                                setFormData((prev) => ({
                                    ...prev,
                                    facebookSkipped: true,
                                    facebookConnected: false,
                                }));
                            }
                            handleStepComplete(data);
                        }}
                        initialData={formData}
                        onBack={handleStepBack}
                        key="facebook-step"
                    />
                </Suspense>
            )}
            {currentStep === 2 && (
                <CampaignStep key="campaign-step" onBack={handleStepBack} />
            )}
        </div>
    );
}
