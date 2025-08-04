import type { Metadata } from "next";
import { EditReviewCampaignForm } from "@/components/review-campaign/edit-review-campaign-form";

export const metadata: Metadata = {
    title: "Edit Review Campaign",
    description: "Update your Amazon review campaign settings",
};

export default function EditReviewCampaignPage() {
    return <EditReviewCampaignForm />;
}
