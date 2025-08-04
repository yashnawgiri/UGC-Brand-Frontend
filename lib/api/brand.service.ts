import { ApiResult } from "@/types/api/response";
import { Brand } from "@/types/models/brand";
import { apiClient } from "./client";

export class BrandService {
    /**
     * Get current brand profile
     */
    static async getProfile(): ApiResult<Brand> {
        try {
            return await apiClient.get("/brands/profile");
        } catch (error) {
            console.error("Failed to fetch brand profile:", error);
            throw error;
        }
    }

    /**
     * Get brand profile with token
     */
    static async getProfileWithToken(token: string): ApiResult<Brand> {
        try {
            return await apiClient.get("/brands/profile", {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
        } catch (error) {
            console.error("Failed to fetch brand profile:", error);
            throw error;
        }
    }

    /**
     * Update brand profile
     */
    static async updateProfile(data: {
        name?: string;
        phone?: string;
        website?: string;
        logo?: string;
        category?: string;
        description?: string;
    }): ApiResult<Brand> {
        try {
            return await apiClient.put("/brands/profile", data);
        } catch (error) {
            console.error("Failed to update brand profile:", error);
            throw error;
        }
    }

    /**
     * Brand login
     */
    static async login(
        email: string,
        password: string
    ): ApiResult<{ token: string; brand: Brand }> {
        try {
            return await apiClient.post("/brands/login", {
                email,
                password,
            });
        } catch (error) {
            console.error("Failed to login:", error);
            throw error;
        }
    }

    /**
     * Brand signup
     */
    static async signup(data: {
        email: string;
        password: string;
        name: string;
        phone?: string;
    }): ApiResult<void> {
        try {
            return await apiClient.post("/brands/signup", data);
        } catch (error) {
            console.error("Failed to signup:", error);
            throw error;
        }
    }

    /**
     * Initiate brand signup with OTP
     */
    static async initiateSignup(data: {
        email: string;
        password: string;
        name: string;
        phone?: string;
        website?: string;
        logo?: string;
    }): ApiResult<{ message: string }> {
        try {
            return await apiClient.post("/brands/signup/initiate", data);
        } catch (error) {
            console.error("Failed to initiate signup:", error);
            throw error;
        }
    }

    /**
     * Verify OTP and complete signup
     */
    static async verifySignupOtp(data: {
        email: string;
        otp: string;
    }): ApiResult<Brand> {
        try {
            return await apiClient.post("/brands/signup/verify", data);
        } catch (error) {
            console.error("Failed to verify signup OTP:", error);
            throw error;
        }
    }

    /**
     * Update password
     */
    static async updatePassword(
        currentPassword: string,
        newPassword: string
    ): ApiResult<void> {
        try {
            return await apiClient.put("/brands/password", {
                currentPassword,
                newPassword,
            });
        } catch (error) {
            console.error("Failed to update password:", error);
            throw error;
        }
    }

    /**
     * Save Facebook auth token
     */
    static async saveFbAuthToken(fbAuthToken: string): ApiResult<Brand> {
        try {
            return await apiClient.post("/brands/fb-auth", {
                fbAuthToken,
            });
        } catch (error) {
            console.error("Failed to save Facebook auth token:", error);
            throw error;
        }
    }

    /**
     * Setup Instagram webhook for @mentions
     */
    static async setupInstagramWebhook(
        callbackUrl: string
    ): ApiResult<{ success: boolean; message: string }> {
        try {
            return await apiClient.post("/brands/instagram-webhook", {
                callbackUrl,
            });
        } catch (error) {
            console.error("Failed to setup Instagram webhook:", error);
            throw error;
        }
    }

    /**
     * Get Facebook OAuth URL
     */
    static async getFacebookOAuthUrl(): ApiResult<{
        url: string;
        state: string;
    }> {
        try {
            return await apiClient.get("/brands/facebook-oauth-url", {
                params: {
                    redirectUri:
                        process.env.NEXT_PUBLIC_APP_URL + "/auth/callback",
                },
            });
        } catch (error) {
            console.error("Failed to get Facebook OAuth URL:", error);
            throw error;
        }
    }

    /**
     * Get Shopify connection status
     */
    static async getShopifyConnectionStatus(): ApiResult<{
        isConnected: boolean;
        domain?: string;
        message: string;
    }> {
        try {
            return await apiClient.get("/brands/shopify/status");
        } catch (error) {
            console.error("Failed to get Shopify connection status:", error);
            throw error;
        }
    }

    /**
     * Connect brand to Shopify
     */
    static async connectToShopify(domain: string): ApiResult<{
        success: boolean;
        message: string;
        mapping?: any;
    }> {
        try {
            return await apiClient.post("/brands/shopify/connect", {
                domain,
            });
        } catch (error) {
            console.error("Failed to connect to Shopify:", error);
            throw error;
        }
    }

    /**
     * Get Facebook data deletion status by confirmation code
     */
    static async getFacebookDataDeletionStatus(
        confirmationCode: string
    ): ApiResult<{
        status: string;
        message: string;
        confirmationCode: string;
        requestedAt?: string;
    }> {
        try {
            return await apiClient.get(
                `/brands/facebook-data-deletion/status/${confirmationCode}`
            );
        } catch (error) {
            console.error("Failed to get data deletion status:", error);
            throw error;
        }
    }

    /**
     * Get all categories
     */
    static async getCategories(): ApiResult<string[]> {
        try {
            return await apiClient.get("/brands/categories");
        } catch (error) {
            console.error("Failed to get categories:", error);
            throw error;
        }
    }

    /**
     * Refresh Instagram profile
     */
    static async refreshInstagramProfile(): ApiResult<Brand> {
        try {
            return await apiClient.post(`/brands/instagram/refresh`);
        } catch (error) {
            console.error("Failed to refresh Instagram profile:", error);
            throw error;
        }
    }
}
