"use client";

import { cn } from "@/lib/utils";

interface Step {
    number: number;
    title: string;
    subtitle: string;
}

interface StepsProps {
    steps: Step[];
    currentStep: number;
    onStepClick?: (step: number) => void;
}

export function Steps({ steps, currentStep, onStepClick }: StepsProps) {
    return (
        <div className="flex justify-between">
            {steps.map((step, index) => (
                <div
                    key={step.number}
                    className={cn(
                        "flex flex-1 cursor-pointer flex-col",
                        index !== steps.length - 1 && "border-r pr-8",
                        index !== 0 && "pl-8"
                    )}
                    onClick={() => onStepClick?.(index)}
                >
                    <div className="mb-2 flex items-center">
                        <div
                            className={cn(
                                "flex h-8 w-8 items-center justify-center rounded-full border-2",
                                currentStep >= index
                                    ? "border-primary bg-primary text-primary-foreground"
                                    : "border-muted-foreground text-muted-foreground"
                            )}
                        >
                            {step.number}
                        </div>
                        <div
                            className={cn(
                                "ml-4 h-0.5 flex-1",
                                index === steps.length - 1 ? "hidden" : "block",
                                currentStep > index
                                    ? "bg-primary"
                                    : "bg-muted-foreground/30"
                            )}
                        />
                    </div>
                    <div>
                        <p
                            className={cn(
                                "font-medium",
                                currentStep >= index
                                    ? "text-foreground"
                                    : "text-muted-foreground"
                            )}
                        >
                            {step.title}
                        </p>
                        <p className="text-sm text-muted-foreground">
                            {step.subtitle}
                        </p>
                    </div>
                </div>
            ))}
        </div>
    );
}
