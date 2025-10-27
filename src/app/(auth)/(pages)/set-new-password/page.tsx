"use client"

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/(common)/(components)/(models)/card';
import { Button } from '@/app/(common)/(components)/(models)/button';
import { Input } from '@/app/(common)/(components)/(models)/input';
import { Label } from '@/app/(common)/(components)/(models)/label';
import { Logo } from '@/app/(common)/(components)/Logo';
import { TermsAndConditionsPage } from '@/app/(common)/(components)/TermsAndConditionsPage';
import { PrivacyPolicyPage } from '@/app/(common)/(components)/PrivacyPolicyPage';
import Cookies from 'js-cookie';
import { validateResetLink, setNewPassword} from '../../api/setNewPassword';
import { useSearchParams } from "next/navigation";
import { encrypt } from '../../encryption';
function SetNewPassword() {
const searchParams = useSearchParams();
  const userId = searchParams.get("userId");

  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPasswordValue] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showTerms, setShowTerms] = useState(false);
  const [showPrivacyPolicy, setShowPrivacyPolicy] = useState(false);
  const [linkValid, setLinkValid] = useState<boolean | null>(null);
  const [validationMessage, setValidationMessage] = useState<string | null>(null);

  useEffect(() => {
    const checkLink = async () => {
      if (!userId) return;
      const response = await validateResetLink(Number(userId));
      console.log("link valid res", response)
      if (response.valid) {
        setLinkValid(true);
      } else {
        setLinkValid(false);
        setValidationMessage(response.message || "Invalid or expired link.");
      }
    };

    checkLink();
  }, [userId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (newPassword !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    try {
      setIsLoading(true);

      const response = await setNewPassword({
        userId: Number(userId),
        newPassword,
        oldPassword,
        confirmPassword,
      });

      if (response.status ===200) {
         Cookies.set("jwtToken", response.jwt_token, { path: "/" });
      Cookies.set("jwt_refresh_token", response.jwt_refresh_token, { path: "/" });

      Cookies.set("x-organization-schema", encrypt(response.organization_schema_name), { path: "/" });
      Cookies.set("system_user_id", encrypt(response.user_id.toString()), { path: "/" });
      Cookies.set("organization_id", encrypt(response.organization_id.toString()), { path: "/" });
      Cookies.set("role_id", encrypt(response.role_id.toString()), { path: "/" });
      Cookies.set("main_user_id", encrypt(response.main_user_id.toString()), { path: "/" });

      // Set permissions in localStorage
      if (response.permissions) {
        localStorage.setItem("permissions", encrypt(JSON.stringify(response.permissions)));
      } else {
        localStorage.setItem("permissions", '');
      }

        // window.location.href = "/organization-profile";
              // Get plan info from localStorage
      const planId = Number(localStorage.getItem("selectedPlanId")) || 1;
      const setTrial = localStorage.getItem("selectedPlanTrial") === "true";
      const paymentMode = localStorage.getItem("paymentMode");
      if (setTrial) {
        // Redirect to the trial flow
        window.location.href = "/organization-profile"; // replace with your trial path
      } 
      else {
        // window.location.href = "/sign-in"; 
        // window.location.href = `/plan-payment?planId=${planId}`;
               // ✅ Paid plan flow
               if (paymentMode === "offline") {
                // Offline → go to login
                window.location.href = "/sign-in";
              } else {
                // Online → go to payment page
                window.location.href = `/plan-payment?planId=${planId}`;
              }
      }
      
      } else {
        alert(response.message || "Something went wrong.");
      }
    } catch {
      alert("Unexpected error. Try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleShowTerms = () => setShowTerms(true);
  const handleShowPrivacyPolicy = () => setShowPrivacyPolicy(true);
  const handleBackToLoginFromTerms = () => setShowTerms(false);
  const handleBackToLoginFromPrivacy = () => setShowPrivacyPolicy(false);

  if (linkValid === false) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-muted/50 px-4">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-destructive mb-2">Link Invalid</h2>
          <p className="text-muted-foreground">{validationMessage}</p>
        </div>
      </div>
    );
  }

  if (linkValid === null) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-muted/50 px-4">
        <p className="text-sm text-muted-foreground">Validating reset link...</p>
      </div>
    );
  }

  if (showTerms) {
    return <TermsAndConditionsPage onBack={handleBackToLoginFromTerms} />;
  }

  if (showPrivacyPolicy) {
    return <PrivacyPolicyPage onBack={handleBackToLoginFromPrivacy} />;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/50 px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <Logo size="2xl" />
          </div>
          <p className="text-muted-foreground">Sign in to your account to continue</p>
        </div>

        <Card>
          <CardHeader className="space-y-1">
            <CardTitle className="text-center">Welcome back</CardTitle>
            <CardDescription className="text-center">
              Enter your credentials to access your account
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="oldPassword">Old Password</Label>
                <Input
                  id="oldPassword"
                  type="password"
                  placeholder="Enter your current password"
                  required
                  className="border border-gray-300"
                  value={oldPassword}
                  onChange={(e) => setOldPassword(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="newPassword">New Password</Label>
                <Input
                  id="newPassword"
                  type="password"
                  placeholder="Enter your new password"
                  required
                  className="border border-gray-300"
                  value={newPassword}
                  onChange={(e) => setNewPasswordValue(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm New Password</Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="Re-enter new password"
                  required
                  className="border border-gray-300"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </div>

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? "Processing..." : "Change Password"}
              </Button>
            </form>

          </CardContent>
        </Card>

        <div className="mt-8 text-center text-xs text-muted-foreground">
          <p>© 2025 Asset Management System. All rights reserved.</p>
          <p className="mt-1">
            By signing in, you agree to our{" "}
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

export default SetNewPassword