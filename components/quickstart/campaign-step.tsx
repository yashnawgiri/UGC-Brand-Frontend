"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent,
} from "@/components/ui/card";

interface CampaignStepProps {
    onBack?: () => void;
}

export function CampaignStep({ onBack }: CampaignStepProps) {
    const router = useRouter();

    const handleCreateCampaign = () => {
        router.push("/campaign");
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Create Your First Campaign</CardTitle>
                <CardDescription>
                    Let&apos;s set up a campaign to start collecting UGC
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                    Campaigns allow you to collect and manage user-generated
                    content. You can define eligibility criteria, reward
                    structures, and more.
                </p>

                <div className="flex justify-between">
                    {onBack && (
                        <Button variant="outline" onClick={onBack}>
                            Back
                        </Button>
                    )}

                    <Button
                        onClick={handleCreateCampaign}
                        className="bg-[#7C3AED] hover:bg-[#7C3AED]/90"
                    >
                        Create New Campaign
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}
