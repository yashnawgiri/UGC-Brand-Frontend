"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export interface BrandData {
    id: number;
    name: string;
    email: string;
    phone?: string;
    logo?: string;
    homeUrl?: string;
    instagramProfile?: {
        id: string;
        username: string;
    };
    createdAt: string;
    updatedAt: string;
}

interface BrandContextType {
    brandData: BrandData | null;
    isLoading: boolean;
    error: string | null;
    refreshBrandData: () => Promise<void>;
}

const BrandContext = createContext<BrandContextType | undefined>(undefined);

// Cache duration in milliseconds (5 minutes)
const CACHE_DURATION = 5 * 60 * 1000;

interface BrandProviderProps {
    children: React.ReactNode;
}

export function BrandProvider({ children }: BrandProviderProps) {
    const [brandData, setBrandData] = useState<BrandData | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [lastFetched, setLastFetched] = useState<number | null>(null);

    const fetchBrandData = async () => {
        setIsLoading(true);
        setError(null);

        try {
            const token = localStorage.getItem("authToken");
            if (!token) {
                setError("No authentication token available");
                setIsLoading(false);
                return;
            }

            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/v1/brands/profile`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            if (!response.ok) {
                throw new Error(
                    `Failed to fetch brand data: ${response.status}`
                );
            }

            const data = await response.json();
            setBrandData(data);
            setLastFetched(Date.now());
        } catch (err) {
            console.error("Error fetching brand data:", err);
            setError(
                err instanceof Error ? err.message : "Unknown error occurred"
            );
        } finally {
            setIsLoading(false);
        }
    };

    const refreshBrandData = async () => {
        await fetchBrandData();
    };

    useEffect(() => {
        if (!lastFetched || Date.now() - lastFetched > CACHE_DURATION) {
            fetchBrandData();
        }
    }, [lastFetched]);

    return (
        <BrandContext.Provider
            value={{ brandData, isLoading, error, refreshBrandData }}
        >
            {children}
        </BrandContext.Provider>
    );
}

export function useBrandData() {
    const context = useContext(BrandContext);
    if (context === undefined) {
        throw new Error("useBrandData must be used within a BrandProvider");
    }
    return context;
}
