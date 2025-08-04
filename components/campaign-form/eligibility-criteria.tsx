"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
export function EligibilityCriteria({
    form,
    onNext,
    onBack,
    isEdit = false,
    onCancel,
}: {
    form: any;
    onNext: () => void;
    onBack: () => void;
    isEdit?: boolean;
    onCancel: () => void;
}) {
    return (
        <div className="space-y-6">
            <div className="space-y-4">
                <h2 className="text-2xl font-bold">Eligibility Criteria</h2>
                <p className="text-muted-foreground">
                    Define who can participate in your campaign
                </p>
            </div>

            <div className="space-y-4">
                <div className="grid gap-2">
                    <Label>Minimum Follower Count</Label>
                    <Select
                        onValueChange={(value) =>
                            form.setValue("minFollowers", value)
                        }
                        defaultValue={form.watch("minFollowers")}
                    >
                        <SelectTrigger className="w-[200px]">
                            <SelectValue placeholder="Select minimum followers" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="1">1</SelectItem>
                            <SelectItem value="100">100</SelectItem>
                            <SelectItem value="500">500</SelectItem>
                            <SelectItem value="1000">1,000</SelectItem>
                            <SelectItem value="2000">2,000</SelectItem>
                            <SelectItem value="5000">5,000</SelectItem>
                            <SelectItem value="10000">10,000+</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                <div className="grid gap-2">
                    <Label>Platform</Label>
                    <Input value="Instagram" disabled />
                </div>

                <div className="grid gap-2">
                    <Label>Content Type</Label>
                    <Select
                        onValueChange={(value) =>
                            form.setValue("contentType", value)
                        }
                        defaultValue={form.watch("contentType") ?? "both"}
                    >
                        <SelectTrigger>
                            <SelectValue placeholder="Select content type" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="both">
                                Both Image & Video
                            </SelectItem>
                            <SelectItem value="VIDEO">Reel</SelectItem>
                            <SelectItem value="IMAGE">Post</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                <div className="grid gap-2">
                    <Label className="flex items-center gap-2">
                        Required Hashtags
                        <span className="text-sm text-muted-foreground">
                            (Optional)
                        </span>
                    </Label>
                    <div className="flex flex-wrap gap-2 rounded-md border p-2">
                        {form
                            .watch("hashtags")
                            ?.filter(Boolean)
                            .map((tag: string, index: number) => (
                                <div
                                    key={index}
                                    className="flex items-center gap-1 rounded-full bg-accent px-3 py-1 text-sm"
                                >
                                    <span>#{tag.trim().toLowerCase()}</span>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            const newTags = form
                                                .watch("hashtags")
                                                .filter(
                                                    (t: string) => t !== tag
                                                );
                                            form.setValue("hashtags", newTags);
                                        }}
                                        className="ml-1 rounded-full hover:bg-accent-dark"
                                    >
                                        ×
                                    </button>
                                </div>
                            ))}
                        <Input
                            placeholder="Enter hashtag and press enter"
                            className="flex-1 border-0 shadow-none focus-visible:ring-0"
                            onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                    e.preventDefault();
                                    const input = e.currentTarget.value
                                        .trim()
                                        .replace(/#/g, "");
                                    if (input) {
                                        const currentTags =
                                            form
                                                .watch("hashtags")
                                                ?.filter(Boolean) || [];
                                        if (!currentTags.includes(input)) {
                                            form.setValue("hashtags", [
                                                ...currentTags,
                                                input.trim(),
                                            ]);
                                        }
                                        e.currentTarget.value = "";
                                    }
                                }
                            }}
                        />
                    </div>
                </div>
            </div>

            <div className="flex gap-4">
                <Button variant="outline" onClick={onBack}>
                    Back
                </Button>
                <Button
                    variant="ghost"
                    onClick={onCancel}
                    className="text-destructive hover:text-destructive"
                >
                    Cancel {isEdit ? "Edit" : "Campaign"}
                </Button>
                <Button onClick={onNext}>Next: Preview</Button>
            </div>
        </div>
    );
}
