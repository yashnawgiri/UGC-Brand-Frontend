import type { Metadata } from 'next'
import { CampaignDashboardPage } from "@/components/review-campaign/campaign-dashboard";

export const metadata: Metadata = {
    title: 'Campaign Dashboard',
    description: 'View campaign performance and manage review submissions',
}

export default function CampaignDetailPage() {
    return <CampaignDashboardPage />;
}
