"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { useEffect } from "react";

export function Preview({
    form,
    onBack,
    onSubmit,
    isEdit = false,
    onCancel,
}: {
    form: any;
    onBack: () => void;
    onSubmit: (draft?: boolean) => void;
    isEdit?: boolean;
    onCancel: () => void;
}) {
    const formData = form.watch();

    useEffect(() => {
        console.log("formData", formData);
    }, [formData]);

    return (
        <div className="space-y-6">
            <div className="space-y-4">
                <h2 className="text-2xl font-bold">Campaign Preview</h2>
                <p className="text-muted-foreground">
                    Review your campaign details before publishing
                </p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>{formData.name}</CardTitle>
                    <CardDescription>{formData.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-4">
                            <div>
                                <h3 className="font-medium mb-2">
                                    Reward Structure
                                </h3>
                                <div className="space-y-1">
                                    {formData.tiers?.map(
                                        (tier: any, index: number) => (
                                            <div
                                                key={index}
                                                className="flex items-center justify-between"
                                            >
                                                <span>
                                                    {tier.minFollowers.toLocaleString()}{" "}
                                                    -{" "}
                                                    {tier.maxFollowers
                                                        ? tier.maxFollowers.toLocaleString()
                                                        : "∞"}
                                                </span>
                                                <span>
                                                    ₹{tier.minAmount} (
                                                    {tier.cashback}%)
                                                </span>
                                            </div>
                                        )
                                    )}
                                </div>
                            </div>

                            <div>
                                <h3 className="font-medium mb-2">
                                    Bonus Rules
                                </h3>
                                {formData.bonusRules
                                    .filter((rule: any) => rule.enabled)
                                    .map((rule: any, index: number) => (
                                        <div key={index}>
                                            <h4 className="text-sm font-medium">
                                                {rule.type}
                                            </h4>
                                            <ul className="list-disc list-inside text-sm text-muted-foreground">
                                                {rule.conditions.map(
                                                    (
                                                        condition: any,
                                                        i: number
                                                    ) => (
                                                        <li key={i}>
                                                            {
                                                                condition.threshold
                                                            }
                                                            {condition.unit &&
                                                                ` ${condition.unit}`}{" "}
                                                            = ₹{condition.bonus}
                                                        </li>
                                                    )
                                                )}
                                            </ul>
                                        </div>
                                    ))}
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <h3 className="font-medium mb-2">
                                    Requirements
                                </h3>
                                <ul className="space-y-1 text-muted-foreground">
                                    <li>
                                        Minimum {formData.minFollowers}{" "}
                                        followers
                                    </li>
                                    <li>
                                        Content Type: {formData.contentType}
                                    </li>
                                </ul>
                            </div>

                            {formData.hashtags?.length > 0 && (
                                <div>
                                    <h3 className="font-medium mb-2">
                                        Required Hashtags
                                    </h3>
                                    <div className="flex flex-wrap gap-2">
                                        {formData.hashtags.map(
                                            (tag: string, i: number) => (
                                                <Badge
                                                    key={i}
                                                    variant="secondary"
                                                >
                                                    #{tag}
                                                </Badge>
                                            )
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </CardContent>
            </Card>

            <div className="flex justify-end gap-4">
                <Button variant="outline" onClick={onBack}>
                    Back
                </Button>
                <Button
                    variant="ghost"
                    onClick={onCancel}
                    className="text-destructive"
                >
                    Cancel
                </Button>
                {!isEdit && (
                    <Button variant="outline" onClick={() => onSubmit(true)}>
                        Save as Draft
                    </Button>
                )}
                <Button onClick={() => onSubmit()}>
                    {isEdit ? "Update Campaign" : "Publish Campaign"}
                </Button>
            </div>
        </div>
    );
}
