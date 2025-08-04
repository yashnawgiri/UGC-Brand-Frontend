import {
    ApiPaginatedResponse,
    ApiResponse,
    ErrorResponse,
} from "@/types/api/response";
import axios, { AxiosError, AxiosInstance, AxiosRequestConfig } from "axios";
import { getCookie } from "@/lib/utils/cookies";

class ApiClient {
    private client: AxiosInstance;

    constructor() {
        this.client = axios.create({
            baseURL: `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/v1`,
            headers: {
                "Content-Type": "application/json",
            },
            timeout:
                process.env.NODE_ENV === "development" ? 60 * 60 * 1000 : 15000,
        });

        this.setupInterceptors();
    }

    private setupInterceptors() {
        this.client.interceptors.request.use(
            (config) => {
                if (typeof window !== "undefined") {
                    // Try to get token from localStorage or cookies
                    const token =
                        localStorage.getItem("authToken") || getCookie("token");

                    if (token) {
                        config.headers.Authorization = `Bearer ${token}`;
                    }
                }
                return config;
            },
            (error) => Promise.reject(error)
        );

        this.client.interceptors.response.use((response) => {
            if (
                response.data &&
                !response.data.hasOwnProperty("data") &&
                !response.data.hasOwnProperty("error")
            ) {
                const transformedResponse = {
                    data: response.data,
                    status: response.status,
                };
                response.data = transformedResponse;
            }
            return response;
        }, this.handleError);
    }

    private handleError(error: AxiosError): never {
        if (error.response) {
            console.error("API Error:", {
                status: error.response.status,
                data: error.response.data,
                url: error.config?.url,
                method: error.config?.method,
            });

            if (
                error.response.data &&
                typeof error.response.data === "object" &&
                Object.keys(error.response.data).length > 0
            ) {
                const errorResponse = error.response.data as ErrorResponse;
                if ((errorResponse as any).error || errorResponse.error) {
                    throw errorResponse;
                }
            }

            // If backend returned an empty body, create a generic message based on status
            const defaultMessage =
                error.response.status === 401
                    ? "Unauthorized request. Please login again."
                    : error.response.status === 403
                    ? "You do not have permission to perform this action."
                    : error.response.status === 404
                    ? "Requested resource was not found."
                    : "Server error. Please try again later.";

            throw {
                error: defaultMessage,
                status: error.response.status,
                details: {
                    message: [
                        typeof error.response.data === "string"
                            ? error.response.data
                            : JSON.stringify(error.response.data || {}),
                    ],
                },
            };
        }

        throw {
            error: "Network Error",
            status: 500,
            details: { message: [error.message] },
        };
    }

    async get<T>(
        url: string,
        config?: AxiosRequestConfig
    ): Promise<ApiResponse<T>> {
        const response = await this.client.get<ApiResponse<T>>(url, config);
        return response.data;
    }

    async getPaginated<T>(
        url: string,
        config?: AxiosRequestConfig
    ): Promise<ApiPaginatedResponse<T>> {
        const response = await this.client.get<ApiPaginatedResponse<T>>(
            url,
            config
        );
        return response.data;
    }

    async post<T>(
        url: string,
        data?: any,
        config?: AxiosRequestConfig
    ): Promise<ApiResponse<T>> {
        const response = await this.client.post<ApiResponse<T>>(
            url,
            data,
            config
        );
        return response.data;
    }

    async put<T>(
        url: string,
        data?: any,
        config?: AxiosRequestConfig
    ): Promise<ApiResponse<T>> {
        const response = await this.client.put<ApiResponse<T>>(
            url,
            data,
            config
        );
        return response.data;
    }

    async patch<T>(
        url: string,
        data?: any,
        config?: AxiosRequestConfig
    ): Promise<ApiResponse<T>> {
        const response = await this.client.patch<ApiResponse<T>>(
            url,
            data,
            config
        );
        return response.data;
    }

    async delete<T>(
        url: string,
        config?: AxiosRequestConfig
    ): Promise<ApiResponse<T>> {
        const response = await this.client.delete<ApiResponse<T>>(url, config);
        return response.data;
    }
}

export const apiClient = new ApiClient();
