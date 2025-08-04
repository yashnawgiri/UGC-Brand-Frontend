"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/lib/api/auth-context";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useToast } from "@/components/ui/use-toast";
import { brandApi } from "@/lib/api/api";
import { BrandService } from "@/lib/api/brand.service";
import Image from "next/image";
import { PasswordInput } from "@/components/ui/password-input";
import {
    ExternalLink,
    InstagramIcon,
    ShoppingBag,
    CheckCircle,
    RefreshCcw,
} from "lucide-react";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { InstagramProfile } from "@/types/models/brand";

export default function SettingsPage() {
    const { brand, setBrand } = useAuth();
    const [categories, setCategories] = useState<string[]>([]);
    const { toast } = useToast();
    const [isEditing, setIsEditing] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [isShopifyLoading, setIsShopifyLoading] = useState(false);
    const [instagramProfile, setInstagramProfile] =
        useState<InstagramProfile | null>(null);
    const [isRefreshingInstagramProfile, setIsRefreshingInstagramProfile] =
        useState(false);
    const [shopifyStatus, setShopifyStatus] = useState<{
        isConnected: boolean;
        domain?: string;
        message: string;
    } | null>(null);
    const [shopifyDomain, setShopifyDomain] = useState("");
    const [passwordData, setPasswordData] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
    });
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        website: "",
        category: "",
        description: "",
        logo: "",
    });

    useEffect(() => {
        if (brand) {
            setInstagramProfile(brand.instagramProfile || null);
            setFormData({
                name: brand.name || "",
                email: brand.email || "",
                phone: brand.phone || "",
                website: brand.homeUrl || "",
                category: brand.category || "",
                description: brand.description || "",
                logo: brand.logo || "",
            });
        }
        if (categories.length === 0) {
            fetchCategories();
        }
    }, [brand]);

    // Fetch Shopify connection status on component mount
    useEffect(() => {
        const fetchShopifyStatus = async () => {
            try {
                const response =
                    await BrandService.getShopifyConnectionStatus();
                setShopifyStatus(response.data);
            } catch (error) {
                console.error("Failed to fetch Shopify status:", error);
            }
        };

        if (brand) {
            fetchShopifyStatus();
        }
    }, [brand]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const fetchCategories = async () => {
        const response = await brandApi.getCategories();
        setCategories(response.data);
    };

    const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPasswordData({
            ...passwordData,
            [e.target.name]: e.target.value,
        });
    };

    const [passwordErrors, setPasswordErrors] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
    });

    const validatePasswords = () => {
        let valid = true;
        const errors = {
            currentPassword: "",
            newPassword: "",
            confirmPassword: "",
        };

        if (!passwordData.currentPassword) {
            errors.currentPassword = "Current password is required";
            valid = false;
        }

        if (!passwordData.newPassword) {
            errors.newPassword = "New password is required";
            valid = false;
        } else {
            // Strong password validation
            const passwordValidation = validateStrongPassword(
                passwordData.newPassword
            );
            if (!passwordValidation.isValid) {
                errors.newPassword = passwordValidation.message;
                valid = false;
            }
        }

        if (passwordData.newPassword !== passwordData.confirmPassword) {
            errors.confirmPassword = "Passwords do not match";
            valid = false;
        }

        setPasswordErrors(errors);
        return valid;
    };

    // Strong password validation function
    const validateStrongPassword = (password: string) => {
        const minLength = 8;
        const hasUpperCase = /[A-Z]/.test(password);
        const hasLowerCase = /[a-z]/.test(password);
        const hasNumber = /[0-9]/.test(password);
        const hasSpecialChar = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(
            password
        );

        if (password.length < minLength) {
            return {
                isValid: false,
                message: `Password must be at least ${minLength} characters long`,
            };
        }

        if (!hasUpperCase) {
            return {
                isValid: false,
                message: "Password must contain at least one uppercase letter",
            };
        }

        if (!hasLowerCase) {
            return {
                isValid: false,
                message: "Password must contain at least one lowercase letter",
            };
        }

        if (!hasNumber) {
            return {
                isValid: false,
                message: "Password must contain at least one number",
            };
        }

        if (!hasSpecialChar) {
            return {
                isValid: false,
                message: "Password must contain at least one special character",
            };
        }

        return { isValid: true, message: "" };
    };

    const handleProfileUpdate = async () => {
        if (!brand) return;

        try {
            setIsLoading(true);
            const response = await brandApi.updateProfile({
                name: formData.name,
                phone: formData.phone,
                website: formData.website,
                logo: formData.logo,
                category: formData.category,
                description: formData.description,
            });

            setBrand(response.data);
            setIsEditing(false);
            toast({
                title: "Profile updated",
                description: "Your profile has been updated successfully.",
            });
        } catch (error) {
            console.error("Error updating profile:", error);
            toast({
                title: "Update failed",
                description: "There was an error updating your profile.",
                variant: "destructive",
            });
        } finally {
            setIsLoading(false);
        }
    };

    const handlePasswordUpdate = async () => {
        if (!validatePasswords()) return;

        try {
            setIsLoading(true);
            await brandApi.updatePassword(
                passwordData.currentPassword,
                passwordData.newPassword
            );

            setPasswordData({
                currentPassword: "",
                newPassword: "",
                confirmPassword: "",
            });

            toast({
                title: "Password updated",
                description: "Your password has been updated successfully.",
            });
        } catch (error) {
            console.error("Error updating password:", error);
            toast({
                title: "Update failed",
                description: "There was an error updating your password.",
                variant: "destructive",
            });
        } finally {
            setIsLoading(false);
        }
    };

    const handleShopifyConnect = async () => {
        if (!shopifyDomain.trim()) {
            toast({
                title: "Domain required",
                description: "Please enter your Shopify domain.",
                variant: "destructive",
            });
            return;
        }

        try {
            setIsShopifyLoading(true);
            const response = await BrandService.connectToShopify(shopifyDomain);

            if (response.data.success) {
                // Refresh status after successful connection
                const statusResponse =
                    await BrandService.getShopifyConnectionStatus();
                setShopifyStatus(statusResponse.data);
                setShopifyDomain("");

                toast({
                    title: "Connected to Shopify",
                    description: response.data.message,
                });
            }
        } catch (error) {
            console.error("Error connecting to Shopify:", error);
            toast({
                title: "Connection failed",
                description: "Failed to connect to Shopify. Please try again.",
                variant: "destructive",
            });
        } finally {
            setIsShopifyLoading(false);
        }
    };

    const handleRefreshInstagramProfile = async () => {
        setIsRefreshingInstagramProfile(true);
        if (!brand) {
            setIsRefreshingInstagramProfile(false);
            return;
        }

        try {
            await BrandService.refreshInstagramProfile();
            const response = await brandApi.getProfile();
            setBrand(response.data);
            toast({
                title: "Instagram profile refreshed",
                description: "Your Instagram profile has been refreshed.",
            });
        } catch (error) {
            console.error("Error refreshing Instagram profile:", error);
            toast({
                title: "Refresh failed",
                description:
                    "There was an error refreshing your Instagram profile.",
                variant: "destructive",
            });
        } finally {
            setIsRefreshingInstagramProfile(false);
        }
    };

    const LogoSection = () => (
        <div className="space-y-2">
            {brand?.logo && (
                <div className="relative h-32 w-32 overflow-hidden rounded-lg border">
                    <Image
                        loader={({ src, width, quality }) => {
                            return `${src}?w=${width}&q=${quality || 75}`;
                        }}
                        src={brand.logo}
                        alt="Brand logo"
                        width={128}
                        height={128}
                        className="object-cover"
                        onError={(e) => {
                            const img = e.target as HTMLImageElement;
                            img.src = "/placeholder-logo.png";
                            img.onerror = null; // Prevent infinite loop
                        }}
                    />
                </div>
            )}
            <div className="rounded-md border bg-muted/50 px-3 py-2">
                {brand?.logo || "No logo set"}
            </div>
        </div>
    );

    const InstagramProfileSection = () => {
        if (!instagramProfile) {
            return (
                <div className="text-muted-foreground text-center py-6">
                    No Instagram profile connected
                </div>
            );
        }

        return (
            <div className="space-y-6">
                <div className="flex items-center space-x-4">
                    {instagramProfile?.profilePicture && (
                        <div className="relative h-16 w-16 overflow-hidden rounded-full border">
                            <Image
                                // loader={({ src, width, quality }) => {
                                //     return `${src}?w=${width}&q=${
                                //         quality || 75
                                //     }`;
                                // }}
                                src={instagramProfile.profilePicture}
                                alt={`${instagramProfile.username} Instagram profile`}
                                width={64}
                                height={64}
                                className="object-cover"
                                onError={(e) => {
                                    const img = e.target as HTMLImageElement;
                                    img.src = "/placeholder-avatar.png";
                                    img.onerror = null;
                                }}
                            />
                        </div>
                    )}
                    <div>
                        <div className="font-medium text-lg">
                            {instagramProfile.name}
                        </div>
                        <div className="text-muted-foreground flex items-center">
                            <InstagramIcon size={16} className="mr-1" />@
                            {instagramProfile.username}
                        </div>
                        <div className="text-sm mt-1">
                            <span className="font-semibold">
                                {typeof instagramProfile.followers === "number"
                                    ? instagramProfile.followers.toLocaleString()
                                    : 0}
                            </span>{" "}
                            followers •
                            <span className="font-semibold ml-1">
                                {typeof instagramProfile.mediaCount === "number"
                                    ? instagramProfile.mediaCount.toLocaleString()
                                    : 0}
                            </span>{" "}
                            posts
                        </div>
                    </div>
                </div>

                {instagramProfile.bio && (
                    <div className="space-y-1">
                        <Label>Bio</Label>
                        <div className="rounded-md border bg-muted/50 px-3 py-2 whitespace-pre-line text-sm">
                            {instagramProfile.bio}
                        </div>
                    </div>
                )}

                {instagramProfile.website && (
                    <div className="space-y-1">
                        <Label>Website</Label>
                        <div className="rounded-md border bg-muted/50 px-3 py-2">
                            <a
                                href={instagramProfile.website}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-primary hover:underline flex items-center"
                            >
                                {instagramProfile.website}
                                <ExternalLink size={14} className="ml-1" />
                            </a>
                        </div>
                    </div>
                )}

                {instagramProfile.facebookPageName && (
                    <div className="space-y-1">
                        <Label>Facebook Page</Label>
                        <div className="rounded-md border bg-muted/50 px-3 py-2 flex items-center">
                            <svg
                                className="w-4 h-4 text-blue-600 mr-2"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                            >
                                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                            </svg>
                            {instagramProfile.facebookPageName}
                        </div>
                    </div>
                )}
            </div>
        );
    };

    const ShopifySection = () => {
        if (!shopifyStatus) {
            return (
                <div className="text-muted-foreground text-center py-6">
                    Loading Shopify status...
                </div>
            );
        }

        if (shopifyStatus.isConnected) {
            return (
                <div className="space-y-6">
                    <div className="flex items-center space-x-4">
                        <div className="flex items-center justify-center w-16 h-16 bg-green-100 rounded-full">
                            <svg
                                className="w-8 h-8 text-green-600"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                            >
                                <path d="M3.5 12.5c0-2.5 1.5-4.5 3.5-5.5 1-2.5 3.5-4 6.5-4s5.5 1.5 6.5 4c2 1 3.5 3 3.5 5.5 0 3.5-3 6.5-6.5 6.5h-7c-3.5 0-6.5-3-6.5-6.5z" />
                            </svg>
                        </div>
                        <div>
                            <div className="font-medium text-lg flex items-center">
                                <CheckCircle
                                    className="text-green-600 mr-2"
                                    size={20}
                                />
                                Connected to Shopify
                            </div>
                            <div className="text-muted-foreground">
                                {shopifyStatus.domain}
                            </div>
                            <div className="text-sm text-green-600 mt-1">
                                {shopifyStatus.message}
                            </div>
                        </div>
                    </div>
                </div>
            );
        }

        return (
            <div className="space-y-6">
                <div className="text-center py-6">
                    <div className="flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mx-auto mb-4">
                        <svg
                            className="w-8 h-8 text-gray-600"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                        >
                            <path d="M3.5 12.5c0-2.5 1.5-4.5 3.5-5.5 1-2.5 3.5-4 6.5-4s5.5 1.5 6.5 4c2 1 3.5 3 3.5 5.5 0 3.5-3 6.5-6.5 6.5h-7c-3.5 0-6.5-3-6.5-6.5z" />
                        </svg>
                    </div>
                    <h3 className="font-medium text-lg mb-2">
                        Connect to Shopify
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4">
                        Connect your Shopify store to track UGC performance and
                        sales.
                    </p>
                    <div className="bg-yellow-50 border border-yellow-200 rounded-md p-3 mb-4">
                        <p className="text-yellow-800 text-sm">
                            <strong>Note:</strong> The Ripples Shopify App
                            should be installed on your Shopify website before
                            connecting.
                        </p>
                    </div>
                    <div className="space-y-3">
                        <Input
                            placeholder="Enter your Shopify domain (e.g., mystore.myshopify.com)"
                            value={shopifyDomain}
                            onChange={(e) => setShopifyDomain(e.target.value)}
                            disabled={isShopifyLoading}
                        />
                        <Button
                            onClick={handleShopifyConnect}
                            disabled={isShopifyLoading || !shopifyDomain.trim()}
                            className="w-full"
                        >
                            {isShopifyLoading
                                ? "Connecting..."
                                : "Connect to Shopify"}
                        </Button>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="container max-w-2xl py-12 px-4 md:px-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold">Account Settings</h1>
                <p className="text-muted-foreground">
                    Manage your brand profile and settings
                </p>
            </div>

            <div className="space-y-8">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center">
                            <ShoppingBag className="mr-2" /> Shopify Connection
                        </CardTitle>
                        <CardDescription>
                            Connect your Shopify store to track UGC performance
                            and sales
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ShopifySection />
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Brand Profile</CardTitle>
                        <CardDescription>
                            Your brand information and contact details
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="space-y-1">
                            <Label>Brand Name</Label>
                            {isEditing ? (
                                <Input
                                    name="name"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                />
                            ) : (
                                <div className="rounded-md border bg-muted/50 px-3 py-2">
                                    {brand?.name}
                                </div>
                            )}
                        </div>

                        <div className="space-y-1">
                            <Label>Website URL</Label>
                            {isEditing ? (
                                <Input
                                    name="website"
                                    value={formData.website}
                                    onChange={handleInputChange}
                                />
                            ) : (
                                <div className="rounded-md border bg-muted/50 px-3 py-2">
                                    {brand?.homeUrl ? (
                                        <a
                                            href={brand.homeUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-primary hover:underline"
                                        >
                                            {brand.homeUrl}
                                        </a>
                                    ) : (
                                        <span className="text-muted-foreground">
                                            No website
                                        </span>
                                    )}
                                </div>
                            )}
                        </div>

                        <div className="space-y-1">
                            <Label>Phone Number</Label>
                            {isEditing ? (
                                <Input
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleInputChange}
                                />
                            ) : (
                                <div className="rounded-md border bg-muted/50 px-3 py-2">
                                    {brand?.phone || "Not set"}
                                </div>
                            )}
                        </div>

                        <div className="space-y-1">
                            <Label>Logo</Label>
                            {isEditing ? (
                                <Input
                                    name="logo"
                                    value={formData.logo}
                                    onChange={handleInputChange}
                                    placeholder="Enter logo URL"
                                />
                            ) : (
                                <LogoSection />
                            )}
                        </div>

                        <div className="space-y-1">
                            <Label>Category</Label>
                            {isEditing ? (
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
                                    <SelectContent className=" text-capitalize">
                                        {categories.map((category) => (
                                            <SelectItem
                                                key={category
                                                    .split("_")
                                                    .join(" ")}
                                                value={category}
                                            >
                                                {category.split("_").join(" ")}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            ) : (
                                <div className="rounded-md border bg-muted/50 px-3 py-2">
                                    {formData.category || "Not set"}
                                </div>
                            )}
                        </div>

                        <div className="space-y-1">
                            <Label>Description</Label>
                            {isEditing ? (
                                <Textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={(e) =>
                                        setFormData((prev) => ({
                                            ...prev,
                                            description: e.target.value,
                                        }))
                                    }
                                    placeholder="Enter your brand description"
                                />
                            ) : (
                                <div className="rounded-md border bg-muted/50 px-3 py-2">
                                    {formData.description || "Not set"}
                                </div>
                            )}
                        </div>

                        <div className="flex justify-end space-x-2">
                            {isEditing ? (
                                <>
                                    <Button
                                        variant="outline"
                                        onClick={() => setIsEditing(false)}
                                        disabled={isLoading}
                                    >
                                        Cancel
                                    </Button>
                                    <AlertDialog>
                                        <AlertDialogTrigger asChild>
                                            <Button disabled={isLoading}>
                                                {isLoading
                                                    ? "Saving..."
                                                    : "Save Changes"}
                                            </Button>
                                        </AlertDialogTrigger>
                                        <AlertDialogContent>
                                            <AlertDialogHeader>
                                                <AlertDialogTitle>
                                                    Save Changes?
                                                </AlertDialogTitle>
                                                <AlertDialogDescription>
                                                    Are you sure you want to
                                                    save these changes to your
                                                    profile?
                                                </AlertDialogDescription>
                                            </AlertDialogHeader>
                                            <AlertDialogFooter>
                                                <AlertDialogCancel>
                                                    Cancel
                                                </AlertDialogCancel>
                                                <AlertDialogAction
                                                    onClick={
                                                        handleProfileUpdate
                                                    }
                                                >
                                                    Save Changes
                                                </AlertDialogAction>
                                            </AlertDialogFooter>
                                        </AlertDialogContent>
                                    </AlertDialog>
                                </>
                            ) : (
                                <Button onClick={() => setIsEditing(true)}>
                                    Edit Profile
                                </Button>
                            )}
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex justify-between">
                            <div className="flex items-center">
                                <InstagramIcon className="mr-2" />
                                <p>Instagram Profile</p>
                            </div>
                            {isRefreshingInstagramProfile ? (
                                <RefreshCcw className="ml-2 animate-spin" />
                            ) : (
                                <RefreshCcw
                                    className="ml-2"
                                    onClick={handleRefreshInstagramProfile}
                                />
                            )}
                        </CardTitle>
                        <CardDescription>
                            Connected Instagram account details
                        </CardDescription>
                    </CardHeader>

                    <CardContent>
                        <InstagramProfileSection />
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Change Password</CardTitle>
                        <CardDescription>
                            Update your account password
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <PasswordInput
                            label="Current Password"
                            name="currentPassword"
                            value={passwordData.currentPassword}
                            onChange={handlePasswordChange}
                            error={passwordErrors.currentPassword}
                        />

                        <PasswordInput
                            label="New Password"
                            name="newPassword"
                            value={passwordData.newPassword}
                            onChange={handlePasswordChange}
                            error={passwordErrors.newPassword}
                        />
                        <div className="text-xs text-muted-foreground mt-1">
                            Password must be at least 8 characters and include
                            uppercase, lowercase, number, and special character
                        </div>

                        <PasswordInput
                            label="Confirm New Password"
                            name="confirmPassword"
                            value={passwordData.confirmPassword}
                            onChange={handlePasswordChange}
                            error={passwordErrors.confirmPassword}
                        />

                        <div className="flex justify-end">
                            <AlertDialog>
                                <AlertDialogTrigger asChild>
                                    <Button disabled={isLoading}>
                                        {isLoading
                                            ? "Updating..."
                                            : "Update Password"}
                                    </Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                    <AlertDialogHeader>
                                        <AlertDialogTitle>
                                            Update Password?
                                        </AlertDialogTitle>
                                        <AlertDialogDescription>
                                            Are you sure you want to update your
                                            password? You&apos;ll need to use
                                            the new password next time you log
                                            in.
                                        </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                        <AlertDialogCancel>
                                            Cancel
                                        </AlertDialogCancel>
                                        <AlertDialogAction
                                            onClick={handlePasswordUpdate}
                                        >
                                            Update Password
                                        </AlertDialogAction>
                                    </AlertDialogFooter>
                                </AlertDialogContent>
                            </AlertDialog>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
