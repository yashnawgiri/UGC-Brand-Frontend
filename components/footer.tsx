"use client";

import Link from "next/link";

export function Footer() {
    return (
        <footer className="fixed bottom-0 left-0 right-0 border-t bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto px-6 py-4">
                <div className="flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
                    <div />
                    <div className="mb-2 md:mb-0">
                        © {new Date().getFullYear()} Ripples Reward. All rights
                        reserved.
                    </div>
                    <div className="flex space-x-6">
                        <Link
                            href="/privacy-policy"
                            className="hover:text-foreground transition-colors hover:underline underline-offset-4"
                        >
                            Privacy Policy
                        </Link>
                        <a
                            href="mailto:founders@goripples.com"
                            className="hover:text-foreground transition-colors hover:underline underline-offset-4"
                        >
                            Contact
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
