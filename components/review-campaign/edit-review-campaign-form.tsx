"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import {
    UpdateReviewCampaignDto,
    ReviewCampaign,
    ReviewCampaignStatus,
} from "@/types/review-campaign";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ReviewCampaignService } from "@/lib/api/review-campaign.service";
import { toast } from "@/components/ui/use-toast";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { UrlPreview } from "@/components/ui/url-preview";

export function EditReviewCampaignForm() {
    const params = useParams();
    const router = useRouter();
    const campaignId = parseInt(params.id as string);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [campaign, setCampaign] = useState<ReviewCampaign | null>(null);
    const [formData, setFormData] = useState<UpdateReviewCampaignDto>({});
    const [description, setDescription] = useState("");

    useEffect(() => {
        if (campaignId) {
            loadCampaign();
        }
    }, [campaignId]);

    const loadCampaign = async () => {
        setIsLoading(true);
        try {
            const response = await ReviewCampaignService.getCampaign(
                campaignId
            );
            if (response?.data) {
                const campaignData = response.data;
                setCampaign(campaignData);
                setFormData({
                    name: campaignData.name,
                    amazon_store_url:
                        campaignData.amazon_config?.amazon_store_url,
                    reward_amount: campaignData.reward_rules?.[0]?.amount || 0,
                    require_images: campaignData.require_images,
                    require_verification: campaignData.require_verification,
                    status: campaignData.status,
                });
            }
        } catch (error) {
            console.error("Failed to load campaign:", error);
            toast({
                title: "Error",
                description: "Failed to load campaign data",
                variant: "destructive",
            });
        } finally {
            setIsLoading(false);
        }
    };

    const validateForm = () => {
        if (
            formData.name &&
            (formData.name.length < 3 || formData.name.length > 100)
        ) {
            toast({
                title: "Validation Error",
                description:
                    "Campaign name must be between 3 and 100 characters",
                variant: "destructive",
            });
            return false;
        }

        if (
            formData.reward_amount &&
            (formData.reward_amount < 1 || formData.reward_amount > 10000)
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

    const handleSubmit = async () => {
        if (!validateForm()) return;

        setIsSaving(true);
        try {
            await ReviewCampaignService.updateCampaign(campaignId, formData);

            toast({
                title: "Success",
                description: "Campaign updated successfully",
            });

            router.push(`/review-campaign/${campaignId}`);
        } catch (error: any) {
            console.error("Error updating campaign:", error);
            toast({
                title: "Error",
                description:
                    error?.response?.data?.message ||
                    "Failed to update campaign",
                variant: "destructive",
            });
        } finally {
            setIsSaving(false);
        }
    };

    const getStatusColor = (status: ReviewCampaignStatus) => {
        switch (status) {
            case ReviewCampaignStatus.ACTIVE:
                return "bg-green-100 text-green-800";
            case ReviewCampaignStatus.DRAFT:
                return "bg-gray-100 text-gray-800";
            case ReviewCampaignStatus.PAUSED:
                return "bg-yellow-100 text-yellow-800";
            case ReviewCampaignStatus.COMPLETED:
                return "bg-blue-100 text-blue-800";
            default:
                return "bg-gray-100 text-gray-800";
        }
    };

    if (isLoading) {
        return (
            <div className="container max-w-4xl space-y-8 py-8">
                <div className="flex items-center gap-4">
                    <Skeleton className="h-8 w-16" />
                    <div className="space-y-2">
                        <Skeleton className="h-8 w-[300px]" />
                        <Skeleton className="h-4 w-[200px]" />
                    </div>
                </div>
                <div className="space-y-6">
                    <Skeleton className="h-[400px] w-full" />
                    <Skeleton className="h-[200px] w-full" />
                </div>
            </div>
        );
    }

    if (!campaign) {
        return (
            <div className="container max-w-4xl py-8">
                <div className="text-center">
                    <p className="text-muted-foreground">Campaign not found</p>
                    <Button asChild className="mt-4">
                        <Link href="/review-campaign">Back to Campaigns</Link>
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <div className="container max-w-4xl space-y-8 py-8">
            <div className="flex items-center gap-4">
                <Button variant="ghost" size="sm" asChild>
                    <Link href={`/review-campaign/${campaignId}`}>
                        <ArrowLeft className="h-4 w-4 mr-2" />
                        Back
                    </Link>
                </Button>
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">
                        Edit Campaign
                    </h2>
                    <p className="text-muted-foreground">
                        Update your Amazon review campaign settings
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
                            <Label htmlFor="name">Campaign Name</Label>
                            <Input
                                id="name"
                                value={formData.name || ""}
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
                                {(formData.name || "").length}/100 characters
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
                                Amazon Store URL
                            </Label>
                            <Input
                                id="amazon_store_url"
                                value={formData.amazon_store_url || ""}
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
                                Reward Amount (₹)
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
                                checked={formData.require_images || false}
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
                                checked={formData.require_verification || false}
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

                <Card>
                    <CardHeader>
                        <CardTitle>Campaign Status</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <div className="flex items-center gap-4">
                                <Label>Current Status:</Label>
                                <div
                                    className={`px-2 py-1 rounded-md text-xs font-medium ${getStatusColor(
                                        campaign.status
                                    )}`}
                                >
                                    {campaign.status}
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="status">Update Status</Label>
                                <select
                                    id="status"
                                    value={formData.status || campaign.status}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            status: e.target
                                                .value as ReviewCampaignStatus,
                                        })
                                    }
                                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    <option value={ReviewCampaignStatus.DRAFT}>
                                        Draft
                                    </option>
                                    <option value={ReviewCampaignStatus.ACTIVE}>
                                        Active
                                    </option>
                                    <option value={ReviewCampaignStatus.PAUSED}>
                                        Paused
                                    </option>
                                    <option
                                        value={ReviewCampaignStatus.COMPLETED}
                                    >
                                        Completed
                                    </option>
                                </select>
                                <p className="text-xs text-muted-foreground">
                                    Change the campaign status to control
                                    visibility and submissions
                                </p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <div className="flex gap-4">
                    <Button
                        variant="outline"
                        onClick={() =>
                            router.push(`/review-campaign/${campaignId}`)
                        }
                        className="flex-1"
                    >
                        Cancel
                    </Button>
                    <Button
                        onClick={handleSubmit}
                        disabled={isSaving}
                        className="flex-1"
                    >
                        {isSaving ? "Updating..." : "Update Campaign"}
                    </Button>
                </div>
            </div>
        </div>
    );
}
