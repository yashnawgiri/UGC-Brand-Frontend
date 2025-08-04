import type { Metadata } from "next";
import { ReviewCampaignForm } from "@/components/review-campaign/review-campaign-form";

export const metadata: Metadata = {
    title: "Create Review Campaign",
    description: "Set up your Amazon review campaign",
};

export default function CreateReviewCampaignPage() {
    return <ReviewCampaignForm />;
}
