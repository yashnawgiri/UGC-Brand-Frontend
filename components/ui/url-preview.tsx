"use client";

import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ExternalLink, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface UrlPreviewProps {
    url: string;
    onRemove?: () => void;
    className?: string;
}

interface LinkPreviewData {
    title?: string;
    description?: string;
    image?: string;
    domain?: string;
    url: string;
}

export function UrlPreview({ url, onRemove, className }: UrlPreviewProps) {
    const [preview, setPreview] = useState<LinkPreviewData | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(false);

    useEffect(() => {
        if (!url || !isValidUrl(url)) {
            setPreview(null);
            return;
        }

        fetchPreview(url);
    }, [url]);

    const isValidUrl = (string: string): boolean => {
        try {
            new URL(string);
            return true;
        } catch (_) {
            return false;
        }
    };

    const extractAmazonStoreName = (url: string): string => {
        try {
            const urlObj = new URL(url);
            const pathname = urlObj.pathname;

            // Extract store name from different Amazon URL patterns
            // Pattern 1: /stores/{StoreName}/page/...
            const storeMatch = pathname.match(/\/stores\/([^\/]+)/);
            if (storeMatch) {
                const storeName = decodeURIComponent(storeMatch[1]);
                return storeName.replace(/[+%]/g, " ").trim();
            }

            // Pattern 2: Check for brand name in search params
            const searchParams = urlObj.searchParams;
            const brandParam =
                searchParams.get("brand") || searchParams.get("seller");
            if (brandParam) {
                return decodeURIComponent(brandParam);
            }

            // Pattern 3: Extract from dp URLs (product pages)
            const dpMatch = pathname.match(/\/dp\/[A-Z0-9]+/);
            if (dpMatch) {
                return "Amazon Product";
            }

            return "Amazon Store";
        } catch {
            return "Amazon Store";
        }
    };

    const fetchPreview = async (urlToFetch: string) => {
        setLoading(true);
        setError(false);

        try {
            // For Amazon URLs, we can extract some basic info
            if (urlToFetch.includes("amazon.")) {
                const domain = new URL(urlToFetch).hostname;
                const storeName = extractAmazonStoreName(urlToFetch);

                setPreview({
                    title: storeName,
                    description: `Shop on ${domain}`,
                    domain: domain,
                    url: urlToFetch,
                    image: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
                });
            } else {
                // For other URLs, create a basic preview
                const domain = new URL(urlToFetch).hostname;
                setPreview({
                    title: domain,
                    description: "External website link",
                    domain: domain,
                    url: urlToFetch,
                });
            }
        } catch (err) {
            console.error("Error fetching preview:", err);
            setError(true);
        } finally {
            setLoading(false);
        }
    };

    if (!url || !isValidUrl(url)) {
        return null;
    }

    if (loading) {
        return (
            <Card className={`mt-4 ${className}`}>
                <CardContent className="p-4">
                    <div className="flex gap-4">
                        <Skeleton className="h-16 w-16 rounded" />
                        <div className="flex-1 space-y-2">
                            <Skeleton className="h-4 w-3/4" />
                            <Skeleton className="h-3 w-full" />
                            <Skeleton className="h-3 w-1/2" />
                        </div>
                    </div>
                </CardContent>
            </Card>
        );
    }

    if (error || !preview) {
        return null;
    }

    const handleCardClick = () => {
        window.open(preview.url, "_blank", "noopener,noreferrer");
    };

    return (
        <Card
            className={`mt-4 cursor-pointer hover:shadow-md transition-shadow ${className}`}
        >
            <CardContent className="p-4" onClick={handleCardClick}>
                <div className="flex gap-4">
                    {preview.image && (
                        <div className="flex-shrink-0">
                            <img
                                src={preview.image}
                                alt="Preview"
                                className="h-16 w-16 rounded object-cover"
                                onError={(e) => {
                                    e.currentTarget.style.display = "none";
                                }}
                            />
                        </div>
                    )}
                    <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between">
                            <div className="min-w-0 flex-1">
                                <h4 className="font-medium text-sm truncate hover:text-blue-600 transition-colors">
                                    {preview.title || preview.domain}
                                </h4>
                                {preview.description && (
                                    <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                                        {preview.description}
                                    </p>
                                )}
                                <div className="flex items-center gap-2 mt-2">
                                    <span className="text-xs text-muted-foreground">
                                        {preview.domain}
                                    </span>
                                    <ExternalLink className="h-3 w-3 text-blue-600" />
                                </div>
                            </div>
                            {onRemove && (
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    className="h-6 w-6 p-0 ml-2"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        onRemove();
                                    }}
                                >
                                    <X className="h-3 w-3" />
                                </Button>
                            )}
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
