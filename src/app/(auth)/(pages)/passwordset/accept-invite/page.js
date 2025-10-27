"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/app/(common)/(components)/(models)/card";
import { Button } from "@/app/(common)/(components)/(models)/button";
import { Input } from "@/app/(common)/(components)/(models)/input";
import { Label } from "@/app/(common)/(components)/(models)/label";
import { Logo } from "@/app/(common)/(components)/Logo";
import { TermsAndConditionsPage } from "@/app/(common)/(components)/TermsAndConditionsPage";
import { PrivacyPolicyPage } from "@/app/(common)/(components)/PrivacyPolicyPage";
import { useSearchParams } from "next/navigation";
import { setNewPassword } from "../../../api/setNewPassword";
import { toast } from "sonner";

function SetPassword() {
  const searchParams = useSearchParams();
  const userId = searchParams.get("userId");

  const [newPassword, setNewPasswordValue] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showTerms, setShowTerms] = useState(false);
  const [showPrivacyPolicy, setShowPrivacyPolicy] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!newPassword || !confirmPassword) {
      toast.error("Please fill out both fields.");
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    try {
      setIsLoading(true);

      const response = await setNewPassword({
        userId: Number(userId),
        newPassword,
        confirmPassword,
      });

      if (response.status === 200) {
        toast.success("Password set successfully. You can now log in.");
        window.location.href = "/sign-in";
      } else {
        toast.error(response.message || "Something went wrong.");
      }
    } catch (error) {
      console.error("Error setting password:", error);
      toast.error("Unexpected error. Try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleShowTerms = () => setShowTerms(true);
  const handleShowPrivacyPolicy = () => setShowPrivacyPolicy(true);
  const handleBackToLoginFromTerms = () => setShowTerms(false);
  const handleBackToLoginFromPrivacy = () => setShowPrivacyPolicy(false);

  if (showTerms) return <TermsAndConditionsPage onBack={handleBackToLoginFromTerms} />;
  if (showPrivacyPolicy) return <PrivacyPolicyPage onBack={handleBackToLoginFromPrivacy} />;

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/50 px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <Logo size="2xl" />
          </div>
          <p className="text-muted-foreground">Set your password to activate your account</p>
        </div>

        <Card>
          <CardHeader className="space-y-1">
            <CardTitle className="text-center">Set Your Password</CardTitle>
            <CardDescription className="text-center">
              Create a new password to continue
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="newPassword">New Password</Label>
                <Input
                  id="newPassword"
                  type="password"
                  placeholder="Enter your new password"
                  required
                  value={newPassword}
                  onChange={(e) => setNewPasswordValue(e.target.value)}
                  className="border border-gray-300"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm New Password</Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="Re-enter new password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="border border-gray-300"
                />
              </div>

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? "Processing..." : "Set Password"}
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="mt-8 text-center text-xs text-muted-foreground">
          <p>© 2025 Asset Management System. All rights reserved.</p>
          <p className="mt-1">
            By proceeding, you agree to our{" "}
            <button className="text-primary hover:underline" onClick={handleShowTerms}>
              Terms of Service
            </button>{" "}
            and{" "}
            <button className="text-primary hover:underline" onClick={handleShowPrivacyPolicy}>
              Privacy Policy
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

export default SetPassword;
