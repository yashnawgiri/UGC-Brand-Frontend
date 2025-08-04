"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { BrandService } from "@/lib/api/brand.service";
import Link from "next/link";

interface DeletionStatus {
    status: string;
    message: string;
    confirmationCode: string;
    requestedAt?: string;
}

export default function DataDeletionStatusPage() {
    const searchParams = useSearchParams();
    const code = searchParams.get("code");

    const [status, setStatus] = useState<DeletionStatus | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchStatus = async () => {
            if (!code) {
                setError("No confirmation code provided");
                setLoading(false);
                return;
            }

            try {
                const response =
                    await BrandService.getFacebookDataDeletionStatus(code);
                setStatus(response.data);
            } catch (err: any) {
                console.error("Failed to fetch deletion status:", err);
                setError(err.error || "Failed to fetch deletion status");
            } finally {
                setLoading(false);
            }
        };

        fetchStatus();
    }, [code]);

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                <p className="mt-4 text-gray-600">Loading deletion status...</p>
            </div>
        );
    }

    if (error || !status) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
                <div className="max-w-md w-full bg-white rounded-lg shadow-md p-8">
                    <div className="text-center">
                        <div className="w-16 h-16 mx-auto bg-red-100 rounded-full flex items-center justify-center">
                            <svg
                                className="w-8 h-8 text-red-600"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
                                />
                            </svg>
                        </div>
                        <h1 className="text-2xl font-bold text-gray-900 mt-4">
                            Error
                        </h1>
                        <p className="text-gray-600 mt-2">
                            {error ||
                                "Invalid confirmation code or deletion request not found"}
                        </p>
                        <Link
                            href="https://www.facebook.com/help"
                            className="inline-block mt-6 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                            target="_blank"
                        >
                            Contact Facebook Support
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    const getStatusIcon = (status: string) => {
        switch (status.toLowerCase()) {
            case "in progress":
                return (
                    <div className="w-16 h-16 mx-auto bg-yellow-100 rounded-full flex items-center justify-center">
                        <svg
                            className="w-8 h-8 text-yellow-600"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                        </svg>
                    </div>
                );
            case "completed":
                return (
                    <div className="w-16 h-16 mx-auto bg-green-100 rounded-full flex items-center justify-center">
                        <svg
                            className="w-8 h-8 text-green-600"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M5 13l4 4L19 7"
                            />
                        </svg>
                    </div>
                );
            default:
                return (
                    <div className="w-16 h-16 mx-auto bg-blue-100 rounded-full flex items-center justify-center">
                        <svg
                            className="w-8 h-8 text-blue-600"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                        </svg>
                    </div>
                );
        }
    };

    const getStatusColor = (status: string) => {
        switch (status.toLowerCase()) {
            case "in progress":
                return "text-yellow-600";
            case "completed":
                return "text-green-600";
            default:
                return "text-blue-600";
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4">
            <div className="max-w-md w-full bg-white rounded-lg shadow-md p-8">
                <div className="text-center">
                    {getStatusIcon(status.status)}

                    <h1 className="text-2xl font-bold text-gray-900 mt-4">
                        Data Deletion Request
                    </h1>

                    <div
                        className={`text-lg font-semibold mt-2 capitalize ${getStatusColor(
                            status.status
                        )}`}
                    >
                        {status.status}
                    </div>

                    <p className="text-gray-600 mt-4 text-sm leading-relaxed">
                        {status.message}
                    </p>

                    <div className="mt-6 p-4 bg-gray-50 rounded-md">
                        <div className="text-sm text-gray-500">
                            <div>
                                <span className="font-medium">
                                    Confirmation Code:
                                </span>
                                <span className="font-mono ml-2">
                                    {status.confirmationCode}
                                </span>
                            </div>
                            {status.requestedAt && (
                                <div className="mt-2">
                                    <span className="font-medium">
                                        Requested:
                                    </span>
                                    <span className="ml-2">
                                        {new Date(
                                            status.requestedAt
                                        ).toLocaleDateString()}{" "}
                                        at{" "}
                                        {new Date(
                                            status.requestedAt
                                        ).toLocaleTimeString()}
                                    </span>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="mt-6 space-y-3">
                        <Link
                            href="https://www.facebook.com/help/contact/571927962827151"
                            className="block w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors text-sm"
                            target="_blank"
                        >
                            Contact Facebook Support
                        </Link>

                        <Link
                            href="https://www.facebook.com/policy.php"
                            className="block w-full px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors text-sm"
                            target="_blank"
                        >
                            Review Data Policy
                        </Link>
                    </div>
                </div>
            </div>

            <footer className="mt-8 text-center text-xs text-gray-500">
                <p>This page shows the status of your data deletion request.</p>
                <p>For questions, please contact Facebook support directly.</p>
            </footer>
        </div>
    );
}
