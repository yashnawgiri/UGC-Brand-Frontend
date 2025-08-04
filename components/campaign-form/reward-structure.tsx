"use client";

import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip";
import { HelpCircle, Plus, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface FollowerTier {
    minFollowers: number;
    maxFollowers: number | null;
    cashback: number;
    minAmount: number;
    error?: string;
}

interface BonusCondition {
    threshold: number;
    bonus: number;
    unit?: string;
    label?: string;
    error?: string;
}

interface BonusRule {
    type: "engagement" | "virality" | "amplification";
    enabled: boolean;
    conditions: BonusCondition[];
}

const defaultTiers: FollowerTier[] = [
    { minFollowers: 1000, maxFollowers: 1999, cashback: 5, minAmount: 50 },
    { minFollowers: 2000, maxFollowers: 4999, cashback: 10, minAmount: 100 },
    { minFollowers: 5000, maxFollowers: null, cashback: 20, minAmount: 200 },
];

const defaultBonusRules: BonusRule[] = [
    {
        type: "engagement",
        enabled: true,
        conditions: [
            { threshold: 5, bonus: 100, unit: "%" },
            { threshold: 10, bonus: 1000, unit: "%" },
        ],
    },
    {
        type: "virality",
        enabled: true,
        conditions: [
            { threshold: 50000, bonus: 1000, unit: "views" },
            { threshold: 100000, bonus: 3000, unit: "views" },
        ],
    },
    {
        type: "amplification",
        enabled: true,
        conditions: [
            { threshold: -1, bonus: 2000, label: "Reel reposted by brand" },
        ],
    },
];

export function RewardStructure({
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
    const [tiers, setTiers] = useState<FollowerTier[]>(
        form.getValues().tiers || defaultTiers
    );
    const [bonusRules, setBonusRules] =
        useState<BonusRule[]>(defaultBonusRules);

    // Follower Tier Functions
    const validateTierRange = useCallback(
        (index: number, value: number): string | undefined => {
            if (value < 0) return "Followers cannot be negative";
            if (index > 0 && value <= tiers[index - 1].minFollowers) {
                return `Must be greater than ${tiers[index - 1].minFollowers}`;
            }
            return undefined;
        },
        [tiers]
    );

    const updateTierRange = useCallback(
        (index: number, value: number) => {
            const newTiers = [...tiers];
            const error = validateTierRange(index, value);

            newTiers[index] = {
                ...newTiers[index],
                minFollowers: value,
                error,
            };

            // set max followers of last tier to current tier min followers - 1
            if (index > 0) {
                newTiers[index - 1].maxFollowers = value - 1;
            }

            setTiers(newTiers);
            form.setValue("tiers", newTiers);
        },
        [tiers, form, validateTierRange]
    );

    const addFollowerTier = useCallback(() => {
        const lastTier = tiers[tiers.length - 1];
        const newMinFollowers = lastTier.minFollowers * 2;

        // set last tier max followers to new min followers - 1
        lastTier.maxFollowers = newMinFollowers - 1;

        setTiers([
            ...tiers,
            {
                minFollowers: newMinFollowers,
                maxFollowers: null,
                cashback: lastTier.cashback,
                minAmount: lastTier.minAmount * 2,
            },
        ]);
    }, [tiers]);

    const removeFollowerTier = (index: number) => {
        const newTiers = [...tiers];
        newTiers.splice(index, 1);

        // Update maxFollowers for remaining tiers
        newTiers.forEach((tier, i) => {
            if (i < newTiers.length - 1) {
                tier.maxFollowers = newTiers[i + 1].minFollowers - 1;
            } else {
                tier.maxFollowers = null; // Last tier has no max
            }
        });

        setTiers(newTiers);
        form.setValue("tiers", newTiers);
    };

    // Bonus Rule Functions
    const toggleBonusRule = useCallback(
        (ruleIndex: number) => {
            const newRules = [...bonusRules];
            newRules[ruleIndex].enabled = !newRules[ruleIndex].enabled;
            setBonusRules(newRules);
            form.setValue("bonusRules", newRules);
        },
        [bonusRules, form]
    );

    const validateBonusThreshold = useCallback(
        (rule: BonusRule, index: number, value: string): string | undefined => {
            if (rule.type === "amplification") return undefined;

            const numValue = parseFloat(value);
            if (isNaN(numValue) || numValue < 0) return "Invalid value";

            if (index > 0) {
                const prevValue = rule.conditions[index - 1].threshold;
                if (numValue <= prevValue)
                    return `Must be greater than ${prevValue}${
                        rule.conditions[index - 1].unit
                    }`;
            }

            return undefined;
        },
        []
    );

    const addBonusCondition = useCallback(
        (ruleIndex: number) => {
            const rule = bonusRules[ruleIndex];
            const lastCondition = rule.conditions[rule.conditions.length - 1];

            const newCondition: BonusCondition = {
                threshold:
                    rule.type === "amplification"
                        ? 0
                        : lastCondition.threshold * 2,
                bonus: lastCondition.bonus * 2,
                unit: lastCondition.unit,
                label: rule.type === "amplification" ? "New Action" : undefined,
            };

            const newRules = [...bonusRules];
            newRules[ruleIndex].conditions.push(newCondition);
            setBonusRules(newRules);
        },
        [bonusRules]
    );

    const removeBonusCondition = (
        ruleIndex: number,
        conditionIndex: number
    ) => {
        const newRules = [...bonusRules];
        newRules[ruleIndex] = {
            ...newRules[ruleIndex],
            conditions: newRules[ruleIndex].conditions.filter(
                (_, i) => i !== conditionIndex
            ),
        };
        setBonusRules(newRules);
        form.setValue(
            `bonusRules.${ruleIndex}.conditions`,
            newRules[ruleIndex].conditions
        );
    };

    const updateBonusThreshold = (
        ruleIndex: number,
        conditionIndex: number,
        value: string
    ) => {
        const newRules = [...bonusRules];
        if (value === "") {
            newRules[ruleIndex].conditions[conditionIndex].threshold = 0;
        } else {
            newRules[ruleIndex].conditions[conditionIndex].threshold =
                parseInt(value);
        }
        // validate threshold
        const error = validateBonusThreshold(
            newRules[ruleIndex],
            conditionIndex,
            value
        );
        newRules[ruleIndex].conditions[conditionIndex].error = error;
        setBonusRules(newRules);
        form.setValue(
            `bonusRules.${ruleIndex}.conditions.${conditionIndex}.threshold`,
            value
        );
    };

    const updateBonusAmount = (
        ruleIndex: number,
        conditionIndex: number,
        value: string
    ) => {
        const newRules = [...bonusRules];
        newRules[ruleIndex].conditions[conditionIndex].bonus = parseInt(value);
        setBonusRules(newRules);
        form.setValue(
            `bonusRules.${ruleIndex}.conditions.${conditionIndex}.bonus`,
            parseInt(value)
        );
    };

    return (
        <div className="space-y-6 px-4 sm:px-6">
            <div className="space-y-4">
                <h2 className="text-xl sm:text-2xl font-bold">
                    Reward Structure
                </h2>
                <p className="text-muted-foreground">
                    Configure cashback rates and bonus rewards for different
                    follower tiers
                </p>
            </div>

            <div className="space-y-6">
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <h3 className="text-lg font-semibold">
                            Follower Tiers
                        </h3>
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={addFollowerTier}
                            className="text-xs"
                        >
                            <Plus className="mr-1 h-3 w-3" />
                            Add Tier
                        </Button>
                    </div>
                    <div className="overflow-x-auto rounded-md border">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Follower Range</TableHead>
                                    <TableHead>Cashback %</TableHead>
                                    <TableHead>Minimum Amount (₹)</TableHead>
                                    <TableHead className="w-[100px]"></TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {tiers.map((tier, index) => (
                                    <TableRow key={index}>
                                        <TableCell>
                                            <div className="flex items-center gap-2">
                                                <Input
                                                    type="number"
                                                    value={tier.minFollowers}
                                                    onChange={(e) =>
                                                        updateTierRange(
                                                            index,
                                                            parseInt(
                                                                e.target.value
                                                            )
                                                        )
                                                    }
                                                    className="w-24"
                                                />
                                                <span>-</span>
                                                <span>
                                                    {tier.maxFollowers
                                                        ? tier.maxFollowers.toLocaleString()
                                                        : "∞"}
                                                </span>
                                            </div>
                                            {tier.error && (
                                                <div className="text-xs text-destructive mt-2 ml-2">
                                                    {tier.error}
                                                </div>
                                            )}
                                        </TableCell>
                                        <TableCell>
                                            <Input
                                                type="number"
                                                className="w-24"
                                                defaultValue={tier.cashback}
                                                {...form.register(
                                                    `tiers.${index}.cashback`
                                                )}
                                            />
                                        </TableCell>
                                        <TableCell>
                                            <Input
                                                type="number"
                                                className="w-24"
                                                defaultValue={tier.minAmount}
                                                {...form.register(
                                                    `tiers.${index}.minAmount`
                                                )}
                                            />
                                        </TableCell>
                                        <TableCell>
                                            {tiers.length > 1 && (
                                                <Button
                                                    type="button"
                                                    variant="ghost"
                                                    size="sm"
                                                    onClick={() =>
                                                        removeFollowerTier(
                                                            index
                                                        )
                                                    }
                                                    className="h-8 w-8 p-0 text-destructive"
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </Button>
                                            )}
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                </div>

                <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Bonus Rules</h3>
                    {bonusRules.map((rule, ruleIndex) => (
                        <div
                            key={rule.type}
                            className="space-y-2 border rounded-lg p-4"
                        >
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <Switch
                                        checked={rule.enabled}
                                        onCheckedChange={() =>
                                            toggleBonusRule(ruleIndex)
                                        }
                                    />
                                    <Label
                                        className={cn(
                                            !rule.enabled &&
                                                "text-muted-foreground"
                                        )}
                                    >
                                        {rule.type === "engagement"
                                            ? "Engagement Rate"
                                            : rule.type === "virality"
                                            ? "Virality Bonus"
                                            : "Brand Amplification"}
                                    </Label>
                                    {rule.type === "engagement" && (
                                        <TooltipProvider>
                                            <Tooltip delayDuration={0}>
                                                <TooltipTrigger asChild>
                                                    <HelpCircle className="h-4 w-4 text-muted-foreground hover:text-foreground cursor-help" />
                                                </TooltipTrigger>
                                                <TooltipContent
                                                    side="right"
                                                    className="max-w-[280px]"
                                                >
                                                    <p className="text-sm">
                                                        Engagement rate measures
                                                        content performance
                                                        through audience
                                                        interaction.
                                                        <br />
                                                        <br />
                                                        Formula: (Likes +
                                                        Comments) / Views × 100
                                                    </p>
                                                </TooltipContent>
                                            </Tooltip>
                                        </TooltipProvider>
                                    )}
                                    {rule.type !== "amplification" && (
                                        <Button
                                            type="button"
                                            variant="outline"
                                            size="sm"
                                            onClick={() =>
                                                addBonusCondition(ruleIndex)
                                            }
                                            className="text-xs"
                                        >
                                            <Plus className="mr-1 h-3 w-3" />
                                            Add Tier
                                        </Button>
                                    )}
                                </div>
                            </div>

                            {rule.enabled && (
                                <div className="overflow-x-auto rounded-md border">
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead>Threshold</TableHead>
                                                <TableHead>
                                                    Bonus Amount (₹)
                                                </TableHead>
                                                <TableHead className="w-[100px]"></TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {rule.conditions.map(
                                                (condition, condIndex) => (
                                                    <TableRow key={condIndex}>
                                                        <TableCell>
                                                            {rule.type ===
                                                            "amplification" ? (
                                                                <Input
                                                                    value={
                                                                        condition.label
                                                                    }
                                                                    disabled
                                                                />
                                                            ) : (
                                                                <div className="flex items-center gap-2">
                                                                    <Input
                                                                        value={
                                                                            condition.threshold
                                                                        }
                                                                        onChange={(
                                                                            e
                                                                        ) =>
                                                                            updateBonusThreshold(
                                                                                ruleIndex,
                                                                                condIndex,
                                                                                e
                                                                                    .target
                                                                                    .value
                                                                            )
                                                                        }
                                                                    />
                                                                    <span>
                                                                        {
                                                                            condition.unit
                                                                        }
                                                                    </span>
                                                                </div>
                                                            )}
                                                            {condition.error && (
                                                                <div className="text-xs text-destructive mt-2 ml-2">
                                                                    {
                                                                        condition.error
                                                                    }
                                                                </div>
                                                            )}
                                                        </TableCell>
                                                        <TableCell>
                                                            <div className="flex items-center gap-2">
                                                                <span>₹</span>
                                                                <Input
                                                                    type="number"
                                                                    value={
                                                                        condition.bonus
                                                                    }
                                                                    onChange={(
                                                                        e
                                                                    ) =>
                                                                        updateBonusAmount(
                                                                            ruleIndex,
                                                                            condIndex,
                                                                            e
                                                                                .target
                                                                                .value
                                                                        )
                                                                    }
                                                                />
                                                            </div>
                                                        </TableCell>
                                                        <TableCell>
                                                            {rule.conditions
                                                                .length > 1 && (
                                                                <Button
                                                                    type="button"
                                                                    variant="ghost"
                                                                    size="sm"
                                                                    onClick={() =>
                                                                        removeBonusCondition(
                                                                            ruleIndex,
                                                                            condIndex
                                                                        )
                                                                    }
                                                                    className="h-8 w-8 p-0 text-destructive"
                                                                >
                                                                    <Trash2 className="h-4 w-4" />
                                                                </Button>
                                                            )}
                                                        </TableCell>
                                                    </TableRow>
                                                )
                                            )}
                                        </TableBody>
                                    </Table>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            <div className="flex flex-col-reverse sm:flex-row gap-4">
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
                <Button onClick={onNext}>Next: Eligibility Criteria</Button>
            </div>
        </div>
    );
}
