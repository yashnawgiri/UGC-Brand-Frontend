"use client";

import { useState } from "react";
import {
    CreateReviewCampaignDto,
    ReviewCampaignStatus,
} from "@/types/review-campaign";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ReviewCampaignService } from "@/lib/api/review-campaign.service";
import { toast } from "@/components/ui/use-toast";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { UrlPreview } from "@/components/ui/url-preview";

export function ReviewCampaignForm() {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState<CreateReviewCampaignDto>({
        name: "",
        amazon_store_url: "",
        reward_amount: 0,
        require_images: false,
        require_verification: true,
    });
    const [description, setDescription] = useState("");

    const validateForm = () => {
        if (
            !formData.name ||
            formData.name.length < 3 ||
            formData.name.length > 100
        ) {
            toast({
                title: "Validation Error",
                description:
                    "Campaign name must be between 3 and 100 characters",
                variant: "destructive",
            });
            return false;
        }

        if (!formData.amazon_store_url) {
            toast({
                title: "Validation Error",
                description: "Amazon store URL is required",
                variant: "destructive",
            });
            return false;
        }

        if (
            !formData.reward_amount ||
            formData.reward_amount < 1 ||
            formData.reward_amount > 10000
        ) {
            toast({
                title: "Validation Error",
                description: "Reward amount must be between ₹1 and ₹10,000",
                variant: "destructive",
            });
            return false;
        }

        return true;
    };

    const handleSubmit = async (isDraft = false) => {
        if (!validateForm()) return;

        setIsLoading(true);
        try {
            const response = await ReviewCampaignService.createCampaign(
                formData
            );

            if (!isDraft && response?.data) {
                // If publishing, also update status to ACTIVE
                await ReviewCampaignService.updateCampaign(response.data.id, {
                    status: ReviewCampaignStatus.ACTIVE,
                });
            }

            toast({
                title: "Success",
                description: `Campaign ${
                    isDraft ? "saved as draft" : "published"
                } successfully`,
            });

            router.push("/review-campaign");
        } catch (error: any) {
            console.error("Error creating campaign:", error);
            toast({
                title: "Error",
                description:
                    error?.response?.data?.message ||
                    "Failed to create campaign",
                variant: "destructive",
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="container max-w-4xl space-y-8 py-8">
            <div className="flex items-center gap-4">
                <Button variant="ghost" size="sm" asChild>
                    <Link href="/review-campaign">
                        <ArrowLeft className="h-4 w-4 mr-2" />
                        Back
                    </Link>
                </Button>
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">
                        Create Campaign
                    </h2>
                    <p className="text-muted-foreground">
                        Set up your Amazon review campaign
                    </p>
                </div>
            </div>

            <div className="grid gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Basic Details</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="name">
                                Name <span className="text-red-500">*</span>
                            </Label>
                            <Input
                                id="name"
                                value={formData.name}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        name: e.target.value,
                                    })
                                }
                                placeholder="Campaign name (3-100 characters)"
                                maxLength={100}
                            />
                            <p className="text-xs text-muted-foreground">
                                {formData.name.length}/100 characters
                            </p>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="description">Description</Label>
                            <Textarea
                                id="description"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                placeholder="Campaign description (optional)"
                                rows={3}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="platform">Platform</Label>
                            <Input
                                id="platform"
                                value="Amazon (fixed)"
                                disabled
                                className="bg-muted"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="amazon_store_url">
                                Amazon Store URL{" "}
                                <span className="text-red-500">*</span>
                            </Label>
                            <Input
                                id="amazon_store_url"
                                value={formData.amazon_store_url}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        amazon_store_url: e.target.value,
                                    })
                                }
                                placeholder="https://www.amazon.in/stores/BrandName/page/..."
                                className="font-mono text-sm"
                            />
                            <p className="text-xs text-muted-foreground">
                                Must be a valid Amazon store, shop, or brand
                                page URL
                            </p>
                            {formData.amazon_store_url && (
                                <UrlPreview url={formData.amazon_store_url} />
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="reward_amount">
                                Reward Amount (₹){" "}
                                <span className="text-red-500">*</span>
                            </Label>
                            <Input
                                id="reward_amount"
                                type="number"
                                min="1"
                                max="10000"
                                value={formData.reward_amount || ""}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        reward_amount:
                                            parseInt(e.target.value) || 0,
                                    })
                                }
                                placeholder="Amount in rupees (1-10,000)"
                            />
                            <p className="text-xs text-muted-foreground">
                                Amount paid to creators for approved reviews
                            </p>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Requirements</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                                <Label htmlFor="require_images">
                                    Require Images
                                </Label>
                                <p className="text-sm text-muted-foreground">
                                    Creators must include images with their
                                    reviews
                                </p>
                            </div>
                            <Switch
                                id="require_images"
                                checked={formData.require_images}
                                onCheckedChange={(checked) =>
                                    setFormData({
                                        ...formData,
                                        require_images: checked,
                                    })
                                }
                            />
                        </div>

                        <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                                <Label htmlFor="require_verification">
                                    Require Verification
                                </Label>
                                <p className="text-sm text-muted-foreground">
                                    Reviews must be from verified purchases
                                </p>
                            </div>
                            <Switch
                                id="require_verification"
                                checked={formData.require_verification}
                                onCheckedChange={(checked) =>
                                    setFormData({
                                        ...formData,
                                        require_verification: checked,
                                    })
                                }
                            />
                        </div>
                    </CardContent>
                </Card>

                <div className="flex gap-4">
                    <Button
                        variant="outline"
                        onClick={() => handleSubmit(true)}
                        disabled={isLoading}
                        className="flex-1"
                    >
                        {isLoading ? "Saving..." : "Save as Draft"}
                    </Button>
                    <Button
                        onClick={() => handleSubmit(false)}
                        disabled={isLoading}
                        className="flex-1"
                    >
                        {isLoading ? "Publishing..." : "Publish"}
                    </Button>
                </div>
            </div>
        </div>
    );
}
