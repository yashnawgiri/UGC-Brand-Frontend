import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Privacy Policy - Ripples Reward",
    description: "Privacy Policy for Brands Using Ripples Reward",
};

export default function PrivacyPolicyPage() {
    return (
        <>
            <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                <div className="container flex h-14 max-w-screen-2xl items-center">
                    <Link
                        href="/"
                        className="flex items-center gap-2 text-sm font-medium transition-colors hover:text-foreground/80"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to Home
                    </Link>
                </div>
            </div>

            <div className="container mx-auto px-6 py-8 max-w-4xl">
                <div className="prose prose-slate max-w-none dark:prose-invert">
                    <h1 className="text-4xl font-bold tracking-tight mb-6">
                        Privacy Policy for Brands Using Ripples Reward
                    </h1>

                    <div className="text-sm text-muted-foreground mb-8 p-4 rounded-lg border bg-muted/50">
                        <p>
                            <strong>Effective Date:</strong>{" "}
                            {new Date().toLocaleDateString("en-US", {
                                year: "numeric",
                                month: "long",
                                day: "numeric",
                            })}
                        </p>
                        <p>
                            <strong>Last Updated:</strong>{" "}
                            {new Date().toLocaleDateString("en-US", {
                                year: "numeric",
                                month: "long",
                                day: "numeric",
                            })}
                        </p>
                    </div>

                    <p className="text-lg mb-6 leading-relaxed">
                        Welcome to Ripples Reward. This Privacy Policy explains
                        how we collect, use, and protect the data of brand
                        partners and merchants using our Brand Portal
                        (https://brand.goripples.com).
                    </p>

                    <p className="mb-8">
                        By signing up and using our platform, you agree to the
                        practices described below.
                    </p>

                    <div className="space-y-12">
                        <section>
                            <h2 className="text-2xl font-semibold mt-8 mb-4">
                                1. Information We Collect
                            </h2>

                            <div className="space-y-6">
                                <div>
                                    <h3 className="text-xl font-medium mt-6 mb-3">
                                        a. Information You Provide
                                    </h3>
                                    <ul className="list-disc pl-6 mb-4 space-y-2">
                                        <li>
                                            <strong>
                                                Account Information:
                                            </strong>{" "}
                                            Name, business email, brand name,
                                            and password (encrypted).
                                        </li>
                                        <li>
                                            <strong>Contact Details:</strong>{" "}
                                            Support emails or business contact
                                            persons.
                                        </li>
                                    </ul>
                                </div>

                                <div>
                                    <h3 className="text-xl font-medium mt-6 mb-3">
                                        b. Information from Facebook & Instagram
                                    </h3>
                                    <p className="mb-4">
                                        When you connect your Facebook and
                                        Instagram accounts through OAuth, we
                                        request the following permissions:
                                    </p>

                                    <ul className="list-disc pl-6 mb-4 space-y-1">
                                        <li>instagram_basic</li>
                                        <li>instagram_manage_comments</li>
                                        <li>instagram_manage_insights</li>
                                        <li>pages_manage_metadata</li>
                                        <li>pages_show_list</li>
                                        <li>pages_read_engagement</li>
                                        <li>business_management</li>
                                    </ul>

                                    <p className="mb-4">
                                        We only collect data that is necessary
                                        to:
                                    </p>
                                    <ul className="list-disc pl-6 mb-4 space-y-2">
                                        <li>
                                            Fetch posts that tag or mention your
                                            brand.
                                        </li>
                                        <li>
                                            Analyze insights (like reach and
                                            engagement).
                                        </li>
                                        <li>
                                            Help you manage UGC campaigns and
                                            view relevant mentions or stories.
                                        </li>
                                    </ul>

                                    <p className="mb-6">
                                        We do not collect personal data from
                                        users' private profiles, post on your
                                        behalf, or access any data beyond the
                                        approved scopes.
                                    </p>
                                </div>
                            </div>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold mt-8 mb-4">
                                2. How We Use Your Data
                            </h2>
                            <ul className="list-disc pl-6 mb-6 space-y-2">
                                <li>
                                    To authenticate your brand via
                                    Facebook/Instagram login.
                                </li>
                                <li>
                                    To fetch and display user-generated content
                                    where your brand is mentioned or tagged.
                                </li>
                                <li>
                                    To provide insights into engagement,
                                    mentions, and media performance.
                                </li>
                                <li>
                                    To enable real-time updates via Webhooks
                                    (e.g., when users tag your brand).
                                </li>
                            </ul>

                            <p className="mb-6">
                                We may use anonymized, aggregated data for
                                internal analytics to improve our platform.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold mt-8 mb-4">
                                3. How We Store & Protect Your Data
                            </h2>
                            <ul className="list-disc pl-6 mb-6 space-y-2">
                                <li>
                                    We use industry-standard encryption and
                                    security protocols.
                                </li>
                                <li>
                                    Access tokens are stored securely and are
                                    only used to fetch brand-authorized data.
                                </li>
                                <li>
                                    Data is stored in compliance with GDPR and
                                    other applicable privacy regulations.
                                </li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold mt-8 mb-4">
                                4. Sharing of Data
                            </h2>
                            <p className="mb-4">
                                We do not sell or share your data with third
                                parties, except:
                            </p>
                            <ul className="list-disc pl-6 mb-6 space-y-2">
                                <li>
                                    With service providers who help us operate
                                    the platform (under strict data protection
                                    agreements).
                                </li>
                                <li>
                                    When required by law or government request.
                                </li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold mt-8 mb-4">
                                5. Your Rights
                            </h2>
                            <p className="mb-4">You can:</p>
                            <ul className="list-disc pl-6 mb-6 space-y-2">
                                <li>
                                    Disconnect Facebook/Instagram access at any
                                    time via your Brand Portal settings.
                                </li>
                                <li>
                                    Request deletion of your account and
                                    associated data by contacting{" "}
                                    <a
                                        href="mailto:founders@goripples.com"
                                        className="text-primary hover:underline"
                                    >
                                        founders@goripples.com
                                    </a>
                                    .
                                </li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold mt-8 mb-4">
                                6. Data Retention
                            </h2>
                            <p className="mb-6">
                                We retain your OAuth tokens and associated media
                                insights only as long as your account is active
                                or as needed to fulfill the purposes outlined in
                                this policy.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold mt-8 mb-4">
                                7. Contact Us
                            </h2>
                            <p className="mb-4">
                                For questions or data deletion requests, please
                                contact:
                            </p>
                            <div className="bg-muted p-6 rounded-lg mb-6 space-y-2">
                                <p className="flex items-center gap-2">
                                    <span>📧</span>
                                    <a
                                        href="mailto:founders@goripples.com"
                                        className="text-primary hover:underline"
                                    >
                                        founders@goripples.com
                                    </a>
                                </p>
                                <p className="flex items-center gap-2">
                                    <span>📍</span>
                                    <span>
                                        2nd floor, 235, 13th Cross Road, 2nd
                                        Stage, Indiranagar, Bengaluru
                                    </span>
                                </p>
                            </div>
                        </section>
                    </div>

                    <div className="border-t pt-6 mt-12">
                        <p className="text-sm text-muted-foreground">
                            This policy applies only to brand accounts using
                            https://brand.goripples.com. If you are a shopper or
                            end-user, refer to our User Privacy Policy instead.
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}
