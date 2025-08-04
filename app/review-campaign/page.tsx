import type { Metadata } from "next";
import { ReviewCampaignManagement } from "@/components/review-campaign/review-campaign-management";

export const metadata: Metadata = {
    title: "Review Campaign",
    description: "Create and manage your Amazon review campaigns",
};

export default function ReviewCampaignPage() {
    return <ReviewCampaignManagement />;
}
