"use client";

import { useState } from "react";
import { useAuth } from "@/lib/api/auth-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Package2 } from "lucide-react";
import Link from "next/link";

type SignupStep = "details" | "otp";

export default function SignupPage() {
    const [step, setStep] = useState<SignupStep>("details");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [website, setWebsite] = useState("");
    const [otp, setOtp] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const { signup, verifySignupOtp } = useAuth();

    const handleSignupSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setErrorMessage("");
        try {
            await signup({ email, password, name, phone, website });
            setStep("otp");
        } catch (error) {
            setErrorMessage((error as Error).message);
        } finally {
            setIsLoading(false);
        }
    };

    const handleOtpSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setErrorMessage("");
        try {
            await verifySignupOtp(email, otp);
            // Redirect will be handled by auth context
        } catch (error) {
            setErrorMessage((error as Error).message);
        } finally {
            setIsLoading(false);
        }
    };

    const resendOtp = async () => {
        setIsLoading(true);
        setErrorMessage("");
        try {
            await signup({ email, password, name, phone, website });
            setErrorMessage("OTP resent successfully");
        } catch (error) {
            setErrorMessage((error as Error).message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-muted/50 p-4">
            <div className="w-full max-w-sm space-y-8">
                <div className="flex flex-col items-center space-y-2 text-center">
                    <Package2 className="h-12 w-12" />
                    <h1 className="text-2xl font-bold">
                        {step === "details"
                            ? "Create Brand Account"
                            : "Verify Your Email"}
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        {step === "details"
                            ? "Enter your brand details to sign up"
                            : `We've sent a verification code to ${email}`}
                    </p>
                </div>

                {errorMessage && (
                    <div className="text-sm text-red-500 text-center">
                        {errorMessage}
                    </div>
                )}

                {step === "details" ? (
                    <form onSubmit={handleSignupSubmit} className="space-y-4">
                        <div className="space-y-2">
                            <Input
                                type="text"
                                placeholder="Brand Name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                            <Input
                                type="email"
                                placeholder="Email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                            <Input
                                type="password"
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                            <Input
                                type="tel"
                                placeholder="Phone"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                required
                            />
                            <Input
                                type="url"
                                placeholder="Website"
                                value={website}
                                onChange={(e) => setWebsite(e.target.value)}
                                required
                            />
                        </div>
                        <Button
                            type="submit"
                            className="w-full"
                            disabled={isLoading}
                        >
                            {isLoading
                                ? "Sending OTP..."
                                : "Send Verification Code"}
                        </Button>
                        <div className="text-center text-sm">
                            Already have an account?{" "}
                            <Link href="/auth/login" className="underline">
                                Sign in
                            </Link>
                        </div>
                    </form>
                ) : (
                    <form onSubmit={handleOtpSubmit} className="space-y-4">
                        <div className="space-y-2">
                            <Input
                                type="text"
                                placeholder="Enter 6-digit code"
                                value={otp}
                                onChange={(e) =>
                                    setOtp(
                                        e.target.value
                                            .replace(/\D/g, "")
                                            .slice(0, 6)
                                    )
                                }
                                maxLength={6}
                                className="text-center text-2xl tracking-widest"
                                required
                            />
                        </div>
                        <Button
                            type="submit"
                            className="w-full"
                            disabled={isLoading || otp.length !== 6}
                        >
                            {isLoading ? "Verifying..." : "Verify Code"}
                        </Button>
                        <div className="flex flex-col space-y-2">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setStep("details")}
                                disabled={isLoading}
                                className="w-full"
                            >
                                Back to Details
                            </Button>
                            <button
                                type="button"
                                onClick={resendOtp}
                                disabled={isLoading}
                                className="text-sm text-muted-foreground hover:text-foreground transition-colors underline"
                            >
                                Didn't receive code? Resend
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
}
