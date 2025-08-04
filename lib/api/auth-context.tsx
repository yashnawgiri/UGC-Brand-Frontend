"use client";

import { toast } from "@/hooks/use-toast";
import { BrandService } from "@/lib/api/api";
import { useRouter } from "next/navigation";
import {
    createContext,
    ReactNode,
    useContext,
    useEffect,
    useState,
} from "react";
import { Brand } from "@/types/models/brand";
import Cookies from "js-cookie";
import { setCookie, removeCookie } from "@/lib/utils/cookies";

interface AuthContextType {
    user: {
        id: number;
        email: string;
        name: string;
    } | null;
    brand: Brand | null;
    setBrand: (brand: Brand | null) => void;
    isLoading: boolean;
    login: (email: string, password: string) => Promise<void>;
    signup: (data: {
        email: string;
        password: string;
        name: string;
        phone?: string;
        website?: string;
        logo?: string;
    }) => Promise<void>;
    verifySignupOtp: (email: string, otp: string) => Promise<void>;
    logout: () => void;
    checkAuth: () => boolean;
    isProfileComplete: (brand: Brand) => boolean;
    isFacebookConnected: (brand: Brand) => boolean;
}

const AuthContext = createContext<AuthContextType>(null!);

// Helper function to set auth token in both localStorage and cookie
const setAuthToken = (token: string) => {
    // Set in localStorage (for backward compatibility)
    localStorage.setItem("authToken", token);

    // Set in cookie with proper attributes
    setCookie("token", token);

    console.log("Auth token set in both localStorage and cookie");
};

// Helper function to remove auth token from both localStorage and cookie
const removeAuthToken = () => {
    localStorage.removeItem("authToken");
    removeCookie("token");
    console.log("Auth token removed from both localStorage and cookie");
};

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<{
        id: number;
        email: string;
        name: string;
    } | null>(null);
    const [brand, setBrand] = useState<Brand | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const router = useRouter();

    // Helper function to check if profile is complete
    const isProfileComplete = (brand: Brand) => {
        return Boolean(brand.name && brand.phone && brand.homeUrl);
    };

    // Helper function to check if Facebook is connected
    const isFacebookConnected = (brand: Brand | null) => {
        return Boolean(brand?.instagramProfile);
    };

    // Check if user is authenticated
    const checkAuth = () => {
        const token = localStorage.getItem("authToken") || Cookies.get("token");
        if (!token) {
            router.push("/auth/login");
            return false;
        }
        return true;
    };

    useEffect(() => {
        const token = localStorage.getItem("authToken") || Cookies.get("token");
        if (token) {
            // If token exists in localStorage but not in cookie, set it in cookie
            if (localStorage.getItem("authToken") && !Cookies.get("token")) {
                setAuthToken(localStorage.getItem("authToken")!);
            }

            BrandService.getProfile()
                .then((response) => {
                    setBrand(response.data);
                    setUser(response.data);
                })
                .catch(() => {
                    // Handle 401 errors on initial load
                    removeAuthToken();
                    localStorage.removeItem("brandId");
                    toast({
                        title: "Session expired",
                        description:
                            "Your previous session has expired. Please log in again.",
                        variant: "destructive",
                    });
                    router.push("/auth/login");
                })
                .finally(() => {
                    setIsLoading(false);
                });
        } else {
            setIsLoading(false);
        }
    }, [router]);

    const login = async (email: string, password: string) => {
        try {
            setIsLoading(true);
            const response = await BrandService.login(email, password);

            // Store token in both localStorage and cookies
            const token = response.data.token;
            setAuthToken(token);
            localStorage.setItem("brandId", response.data.brand.id.toString());
            setBrand(response.data.brand);
            setIsLoading(false);

            console.log("Login successful, redirecting to dashboard");
            router.push("/dashboard");
        } catch (error: any) {
            setIsLoading(false);
            toast({
                title: "Login Failed",
                description:
                    error.message ||
                    "Please check your credentials and try again",
                variant: "destructive",
            });
        }
    };

    const signup = async (data: {
        email: string;
        password: string;
        name: string;
        phone?: string;
        website?: string;
        logo?: string;
    }) => {
        try {
            setIsLoading(true);
            await BrandService.initiateSignup(data);
            setIsLoading(false);
            toast({
                title: "OTP Sent",
                description:
                    "Please check your email for the verification code.",
            });
            // Don't redirect here - let the signup page handle it
        } catch (error: any) {
            setIsLoading(false);
            toast({
                title: "Signup Failed",
                description:
                    error.message || "Please check your details and try again",
                variant: "destructive",
            });
            throw error; // Re-throw so the signup page can handle it
        }
    };

    const verifySignupOtp = async (email: string, otp: string) => {
        try {
            setIsLoading(true);
            await BrandService.verifySignupOtp({ email, otp });
            setIsLoading(false);
            toast({
                title: "OTP Verification Successful",
                description: "Your account has been verified. Please login.",
            });
            router.push("/auth/login");
        } catch (error: any) {
            setIsLoading(false);
            toast({
                title: "OTP Verification Failed",
                description:
                    error.message || "Please check your OTP and try again",
                variant: "destructive",
            });
        }
    };

    const logout = () => {
        removeAuthToken();
        localStorage.removeItem("brandId");
        setBrand(null);
        setUser(null);
        router.push("/auth/login");
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                brand,
                setBrand,
                isLoading,
                login,
                signup,
                verifySignupOtp,
                logout,
                checkAuth,
                isProfileComplete,
                isFacebookConnected,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}
