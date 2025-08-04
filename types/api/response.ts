export interface ApiResponse<T> {
    data: T;
    error?: string;
    status: number;
    message?: string;
}

export interface ApiPaginatedResponse<T> {
    data: T[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasMore: boolean;
}

export interface ErrorResponse {
    error: string;
    status: number;
    details?: Record<string, string[]>;
}

export type ApiResult<T> = Promise<ApiResponse<T>>; 