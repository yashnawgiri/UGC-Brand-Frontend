"use client";

import { BasicDetails } from "@/components/campaign-form/basic-details";
import { EligibilityCriteria } from "@/components/campaign-form/eligibility-criteria";
import { Preview } from "@/components/campaign-form/preview";
import { RewardStructure } from "@/components/campaign-form/reward-structure";
import { Steps } from "@/components/ui/steps";
import { useToast } from "@/components/ui/use-toast";
import { campaignApi } from "@/lib/api/api";
import {
    CampaignFormData,
    bonusRules,
    defaultFollowerTiers,
} from "@/types/campaign";
import {
    CreateCampaignDTO,
    UpdateCampaignDTO,
} from "@/types/dtos/campaign.dto";
import {
    BonusRule as ModelBonusRule,
    BonusCondition,
    CampaignTier,
} from "@/types/models/campaign";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

const steps = [
    { number: 1, title: "Basic Details", subtitle: "Campaign information" },
    { number: 2, title: "Reward Structure", subtitle: "Configure rewards" },
    { number: 3, title: "Eligibility", subtitle: "Set requirements" },
    { number: 4, title: "Preview", subtitle: "Review and publish" },
];

export default function CampaignCreation() {
    const [currentStep, setCurrentStep] = useState(0);
    const searchParams = useSearchParams();
    const router = useRouter();
    const editId = searchParams.get("edit");
    const { toast } = useToast();

    const form = useForm<CampaignFormData>({
        defaultValues: {
            name: "",
            description: "",
            tiers: defaultFollowerTiers.map((tier: CampaignTier) => ({
                minFollowers: tier.minFollowers,
                maxFollowers: tier.maxFollowers || undefined,
                cashback: tier.cashback,
                minAmount: tier.minAmount,
            })),
            bonusRules: bonusRules,
            minFollowers: "1000",
            contentType: "VIDEO",
            hashtags: [],
        },
    });

    useEffect(() => {
        if (editId) {
            loadCampaign(Number(editId));
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [editId]);

    const loadCampaign = async (id: number) => {
        try {
            const campaign = await campaignApi.getCampaign(id);

            // Transform API data to form format
            const formData: CampaignFormData = {
                name: campaign.data.name,
                description: campaign.data.description,
                tiers: campaign.data.tiers.map((tier: CampaignTier) => ({
                    minFollowers: tier.minFollowers,
                    maxFollowers: tier.maxFollowers,
                    cashback: tier.cashback,
                    minAmount: tier.minAmount,
                })),
                bonusRules: campaign.data.bonusRules.map(
                    (rule: ModelBonusRule) => ({
                        type: rule.type,
                        enabled: rule.enabled,
                        conditions: rule.conditions.map(
                            (condition: BonusCondition) => ({
                                threshold: condition.threshold,
                                bonus: condition.bonus,
                                unit: condition.unit,
                                label: condition.label,
                            })
                        ),
                    })
                ),
                minFollowers: campaign.data.minFollowers.toString(),
                contentType: campaign.data.contentType || null,
                hashtags: campaign.data.hashtags || [],
            };

            form.reset(formData);
        } catch (error) {
            console.error("Error loading campaign:", error);
            toast({
                title: "Error",
                description: "Failed to load campaign details",
                variant: "destructive",
            });
        }
    };

    const handleSubmit = async (data: CampaignFormData, draft = false) => {
        try {
            // Convert form data to the expected DTO format
            const convertBonusRules = (
                rules: typeof data.bonusRules
            ): ModelBonusRule[] => {
                return rules.map(
                    (rule: {
                        type: string;
                        enabled: boolean;
                        conditions: BonusCondition[];
                    }) => ({
                        type: rule.type as
                            | "engagement"
                            | "virality"
                            | "amplification",
                        enabled: rule.enabled,
                        conditions: rule.conditions,
                    })
                );
            };

            // Convert min followers to number
            const minFollowersNum = parseInt(data.minFollowers, 10);

            if (editId) {
                const updateData: UpdateCampaignDTO = {
                    name: data.name,
                    description: data.description,
                    minFollowers: minFollowersNum,
                    contentType: data.contentType,
                    hashtags: data.hashtags.map((hashtag) =>
                        hashtag.startsWith("#") ? hashtag : `#${hashtag}`
                    ),
                    tiers: data.tiers,
                    bonusRules: convertBonusRules(data.bonusRules),
                    status: draft ? "DRAFT" : "ACTIVE",
                };

                await campaignApi.updateCampaign(Number(editId), updateData);
            } else {
                const createData: CreateCampaignDTO & { status: string } = {
                    name: data.name,
                    description: data.description,
                    minFollowers: minFollowersNum,
                    contentType: data.contentType,
                    hashtags: data.hashtags.map((hashtag) =>
                        hashtag.startsWith("#") ? hashtag : `#${hashtag}`
                    ),
                    tiers: data.tiers,
                    bonusRules: convertBonusRules(data.bonusRules),
                    status: draft ? "DRAFT" : "ACTIVE",
                };

                // Create the campaign with all properties including status
                await campaignApi.createCampaign(createData);
            }

            toast({
                title: `Campaign ${editId ? "Updated" : "Created"}`,
                description: `Campaign has been successfully ${
                    editId ? "updated" : "created"
                }`,
            });

            router.push("/campaign");
        } catch (error) {
            console.error("Campaign creation error:", error);
            toast({
                title: "Error",
                description: "Failed to save campaign",
                variant: "destructive",
            });
        }
    };

    const handleCancel = () => {
        router.push("/campaign");
    };

    return (
        <div className="mx-auto max-w-5xl px-4 py-8">
            <div className="relative mb-12 space-y-6">
                <h1 className="text-center text-3xl font-bold">
                    {editId ? "Edit Campaign" : "Create New Campaign"}
                </h1>
                <div className="relative z-10">
                    <Steps
                        steps={steps}
                        currentStep={currentStep}
                        onStepClick={setCurrentStep}
                    />
                </div>
            </div>

            <div className="mt-8">
                {currentStep === 0 && (
                    <BasicDetails
                        form={form}
                        onNext={() => setCurrentStep(1)}
                        isEdit={!!editId}
                        onCancel={handleCancel}
                    />
                )}
                {currentStep === 1 && (
                    <RewardStructure
                        form={form}
                        onNext={() => setCurrentStep(2)}
                        onBack={() => setCurrentStep(0)}
                        isEdit={!!editId}
                        onCancel={handleCancel}
                    />
                )}
                {currentStep === 2 && (
                    <EligibilityCriteria
                        form={form}
                        onNext={() => setCurrentStep(3)}
                        onBack={() => setCurrentStep(1)}
                        isEdit={!!editId}
                        onCancel={handleCancel}
                    />
                )}
                {currentStep === 3 && (
                    <Preview
                        form={form}
                        onBack={() => setCurrentStep(2)}
                        onSubmit={() => handleSubmit(form.getValues(), false)}
                        isEdit={!!editId}
                        onCancel={handleCancel}
                    />
                )}
            </div>
        </div>
    );
}
