"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

export function BasicDetails({
    form,
    onNext,
    isEdit = false,
    onCancel,
}: {
    form: any;
    onNext: () => void;
    isEdit?: boolean;
    onCancel: () => void;
}) {
    const handleNext = () => {
        form.clearErrors();

        const data = form.getValues();
        let hasErrors = false;

        if (!data.name?.trim()) {
            form.setError("name", {
                type: "required",
                message: "Campaign name is required",
            });
            hasErrors = true;
        }

        if (!data.description?.trim()) {
            form.setError("description", {
                type: "required",
                message: "Campaign description is required",
            });
            hasErrors = true;
        }

        if (!hasErrors) {
            onNext();
        }
    };

    return (
        <div className="mx-auto max-w-2xl space-y-8 px-4 sm:px-6">
            <div>
                <h2 className="text-xl sm:text-2xl font-semibold tracking-tight">
                    Basic Campaign Details
                </h2>
                <p className="text-sm text-muted-foreground">
                    Set up the basic information for your campaign
                </p>
            </div>

            <div className="space-y-6">
                <div className="space-y-2">
                    <Label htmlFor="name">Campaign Name</Label>
                    <Input
                        id="name"
                        placeholder="Enter campaign name"
                        {...form.register("name", {
                            onChange: () => form.clearErrors("name"),
                        })}
                        className={cn(
                            "w-full",
                            form.formState.errors.name && "border-red-500"
                        )}
                    />
                    {form.formState.errors.name && (
                        <p className="text-sm text-red-500">
                            {form.formState.errors.name.message}
                        </p>
                    )}
                </div>

                <div className="space-y-2">
                    <Label htmlFor="description">Campaign Description</Label>
                    <Textarea
                        id="description"
                        placeholder="Describe your campaign goals and requirements"
                        className={cn(
                            "min-h-[120px] w-full",
                            form.formState.errors.description &&
                                "border-red-500"
                        )}
                        {...form.register("description", {
                            onChange: () => form.clearErrors("description"),
                        })}
                    />
                    {form.formState.errors.description && (
                        <p className="text-sm text-red-500">
                            {form.formState.errors.description.message}
                        </p>
                    )}
                </div>
            </div>

            <div className="flex flex-col-reverse sm:flex-row justify-end gap-4">
                <Button
                    variant="ghost"
                    onClick={onCancel}
                    className="text-destructive hover:text-destructive"
                >
                    Cancel {isEdit ? "Edit" : "Campaign"}
                </Button>
                <Button
                    onClick={handleNext}
                    className="bg-[#7C3AED] px-8 text-white hover:bg-[#7C3AED]/90"
                >
                    Next: Reward Structure
                </Button>
            </div>
        </div>
    );
}
