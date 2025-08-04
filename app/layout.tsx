import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { AuthProvider } from "@/lib/api/auth-context";
import { BrandProvider } from "@/lib/api/brand-context";
import { LayoutWrapperAuth } from "@/components/layout-wrapper-auth";
import type React from "react"; // Added import for React

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "Campaign Management",
    description: "UGC Campaign Management Platform",
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" className="h-full" suppressHydrationWarning>
            <body
                className={`${inter.className} h-full antialiased`}
                suppressHydrationWarning
            >
                <AuthProvider>
                    <BrandProvider>
                        <LayoutWrapperAuth>{children}</LayoutWrapperAuth>
                        <Toaster />
                    </BrandProvider>
                </AuthProvider>
            </body>
        </html>
    );
}
