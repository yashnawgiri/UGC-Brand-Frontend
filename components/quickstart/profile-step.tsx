"use client";

import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/use-toast";
import { brandApi } from "@/lib/api/api";
import { useAuth } from "@/lib/api/auth-context";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { Textarea } from "../ui/textarea";

interface ProfileData {
    brandName: string;
    homeUrl: string;
    phone: string;
    logoUrl?: string;
    category: string;
    description: string;
}

interface ProfileStepProps {
    onComplete: (data: ProfileData) => void;
    initialData: ProfileData;
    categories: string[];
}

export function ProfileStep({ onComplete, categories }: ProfileStepProps) {
    const { brand } = useAuth();
    const { toast } = useToast();
    const [formData, setFormData] = useState<ProfileData>({
        brandName: "",
        homeUrl: "",
        phone: "",
        logoUrl: "",
        category: "",
        description: "",
    });
    const [errors, setErrors] = useState<Partial<ProfileData>>({});

    useEffect(() => {
        // Prefill with brand data if available
        if (brand) {
            setFormData({
                brandName: brand.name,
                homeUrl: brand.homeUrl || "",
                phone: brand.phone ? brand.phone.replace("+91", "") : "",
                logoUrl: brand.logo || "",
                category: brand.category || "",
                description: brand.description || "",
            });
        }
    }, [brand]);

    const validateForm = () => {
        const newErrors: Partial<ProfileData> = {};

        if (!formData.brandName.trim()) {
            newErrors.brandName = "Brand name is required";
        }

        // URL validation requiring https://
        if (
            !/^https:\/\/[\w-]+(\.[\w-]+)+([\w.,@?^=%&:/~+#-]*[\w@?^=%&/~+#-])?$/.test(
                formData.homeUrl
            )
        ) {
            newErrors.homeUrl = "Please enter a valid HTTPS URL";
        }

        // Phone validation: exactly 10 digits
        if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ""))) {
            newErrors.phone = "Please enter a valid 10-digit phone number";
        }

        // Logo URL validation (optional field)
        if (
            formData.logoUrl &&
            !formData.logoUrl.trim().startsWith("https://")
        ) {
            newErrors.logoUrl = "Logo URL must be a valid HTTPS URL";
        }

        if (!formData.category) {
            newErrors.category = "Please select a category";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (validateForm()) {
            try {
                const response = await brandApi.updateProfile({
                    name: formData.brandName,
                    website: formData.homeUrl,
                    phone: `${formData.phone}`,
                    logo: formData.logoUrl || undefined,
                    category: formData.category,
                    description: formData.description,
                });
                onComplete(formData);
                toast({
                    title: "Profile Updated",
                    description: "Your profile has been updated successfully",
                });
                console.log("response", response);
            } catch (error) {
                toast({
                    title: "Error",
                    description: "Failed to update profile",
                    variant: "destructive",
                });
                console.error(error);
            }
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        // Clear error when user starts typing
        if (errors[name as keyof ProfileData]) {
            setErrors((prev) => ({ ...prev, [name]: undefined }));
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <Card>
                <CardHeader>
                    <CardTitle>Complete Your Profile</CardTitle>
                    <CardDescription>
                        Add your brand details to get started
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="space-y-2">
                        <Label htmlFor="brandName">Brand Name</Label>
                        <Input
                            id="brandName"
                            name="brandName"
                            placeholder="Enter your brand name"
                            value={formData.brandName}
                            onChange={handleChange}
                            className={errors.brandName ? "border-red-500" : ""}
                        />
                        {errors.brandName && (
                            <div className="flex items-center gap-2 text-sm text-red-500">
                                <X className="h-4 w-4" />
                                {errors.brandName}
                            </div>
                        )}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="homeUrl">Website URL</Label>
                        <Input
                            id="homeUrl"
                            name="homeUrl"
                            placeholder="https://yourbrand.com"
                            value={formData.homeUrl}
                            onChange={handleChange}
                            className={errors.homeUrl ? "border-red-500" : ""}
                        />
                        {errors.homeUrl && (
                            <div className="flex items-center gap-2 text-sm text-red-500">
                                <X className="h-4 w-4" />
                                {errors.homeUrl}
                            </div>
                        )}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="logoUrl">Logo URL (Optional)</Label>
                        <Input
                            id="logoUrl"
                            name="logoUrl"
                            placeholder="https://yourbrand.com/logo.png"
                            value={formData.logoUrl || ""}
                            onChange={handleChange}
                            className={errors.logoUrl ? "border-red-500" : ""}
                        />
                        {errors.logoUrl && (
                            <div className="flex items-center gap-2 text-sm text-red-500">
                                <X className="h-4 w-4" />
                                {errors.logoUrl}
                            </div>
                        )}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                                +91
                            </span>
                            <Input
                                id="phone"
                                name="phone"
                                type="tel"
                                className="pl-12"
                                value={formData.phone}
                                onChange={handleChange}
                                placeholder="Enter 10-digit number"
                            />
                        </div>
                        {errors.phone && (
                            <div className="flex items-center gap-2 text-sm text-red-500">
                                <X className="h-4 w-4" />
                                {errors.phone}
                            </div>
                        )}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="category">Category</Label>
                        <Select
                            value={formData.category}
                            onValueChange={(value) =>
                                setFormData((prev) => ({
                                    ...prev,
                                    category: value,
                                }))
                            }
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Select a category" />
                            </SelectTrigger>
                            <SelectContent>
                                {categories.map((category: string) => (
                                    <SelectItem
                                        key={category.split("_").join(" ")}
                                        value={category}
                                    >
                                        {category.split("_").join(" ")}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="description">Description</Label>
                        <Textarea
                            id="description"
                            name="description"
                            placeholder="Enter your brand description"
                            value={formData.description}
                            onChange={(e) =>
                                setFormData((prev) => ({
                                    ...prev,
                                    description: e.target.value,
                                }))
                            }
                            className={
                                errors.description ? "border-red-500" : ""
                            }
                        />
                        {errors.description && (
                            <div className="flex items-center gap-2 text-sm text-red-500">
                                <X className="h-4 w-4" />
                                {errors.description}
                            </div>
                        )}
                    </div>

                    <Button
                        type="submit"
                        className="w-full bg-[#7C3AED] hover:bg-[#7C3AED]/90"
                    >
                        Continue
                    </Button>
                </CardContent>
            </Card>
        </form>
    );
}
