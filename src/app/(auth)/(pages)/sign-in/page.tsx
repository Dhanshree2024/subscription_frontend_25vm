"use client"

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/app/(common)/(components)/(models)/card";
import { Button } from "@/app/(common)/(components)/(models)/button";
import { Input } from "@/app/(common)/(components)/(models)/input";
import { Label } from "@/app/(common)/(components)/(models)/label";
import { Checkbox } from "@/app/(common)/(components)/(models)/checkbox";
import { Loader2 } from "lucide-react";
import { Logo } from "../../../(common)/(components)/Logo";
import { TermsAndConditionsPage } from "@/app/(common)/(components)/TermsAndConditionsPage";
import { PrivacyPolicyPage } from "@/app/(common)/(components)/PrivacyPolicyPage";
import { loginUser } from "../../api/signIn";
import { toast } from "sonner";

interface LoginPageProps {
  // onLogin: () => void;
  // onSwitchToSignup: () => void;
}
 function LoginPage({
  // onLogin,
  // onSwitchToSignup,
}: LoginPageProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showTerms, setShowTerms] = useState(false);
  const [showPrivacyPolicy, setShowPrivacyPolicy] = useState(false);

 const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setIsLoading(true);

  const result = await loginUser(email, password);

  console.log("login result", result)
  if (result.redirect) {
    toast.success("login successfull !!!")
    window.location.href = result.redirect;
  } else if (result.error) {
    console.log("result.error:",result.error);
    toast.error(result.error);
  }

  setIsLoading(false);
};


  const handleShowTerms = () => {
    setShowTerms(true);
  };

  const handleShowPrivacyPolicy = () => {
    setShowPrivacyPolicy(true);
  };

  const handleBackToLoginFromTerms = () => {
    setShowTerms(false);
  };

  const handleBackToLoginFromPrivacy = () => {
    setShowPrivacyPolicy(false);
  };

  // If showing terms page, render it instead of login form
  if (showTerms) {
    return <TermsAndConditionsPage onBack={handleBackToLoginFromTerms} />;
  }

  // If showing privacy policy page, render it instead of login form
  if (showPrivacyPolicy) {
    return <PrivacyPolicyPage onBack={handleBackToLoginFromPrivacy} />;
  }


  const handleForgotPassword =()=>{
      window.location.href = "/forgot-password";

  }

  const redirectToSignup = () => {
    window.location.href = `/sign-up`;
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/50 px-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <Logo size="2xl" />
          </div>
          <p className="text-muted-foreground">
            Sign in to your account to continue
          </p>
        </div>

        {/* Login Form */}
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
                <Label htmlFor="email">Email address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={isLoading}
                  className="border border-gray-300"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Password</Label>
                  <button
                    type="button"
                    className="text-sm text-primary hover:underline"
                    disabled={isLoading}
                    onClick={handleForgotPassword}
                  >
                    Forgot password?
                  </button>
                </div>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  disabled={isLoading}
                  className="border border-gray-300"
                />
              </div>
{/* 
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="remember"
                  checked={rememberMe}
                  onCheckedChange={(checked) => setRememberMe(!!checked)}
                  disabled={isLoading}
                />
                <Label htmlFor="remember" className="text-sm">
                  Remember me
                </Label>
              </div> */}

              <Button
                type="submit"
                className="w-full"
                disabled={isLoading || !email || !password}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Signing in...
                  </>
                ) : (
                  "Sign in"
                )}
              </Button>
            </form>

            {/* Signup Link */}
            {/* <div className="mt-6 text-center text-sm text-muted-foreground">
              <p>
                Do not have an account?{" "}
                <button
                  className="text-primary hover:underline font-medium"
                  onClick={redirectToSignup}
                  disabled={isLoading}
                >
                  Sign up
                </button>
              </p>
            </div> */}
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="mt-8 text-center text-xs text-muted-foreground">
          <p>© 2025 Billing System. All rights reserved.</p>
          {/* <p className="mt-1">
            By signing in, you agree to our{" "}
            <button
              className="text-primary hover:underline"
              onClick={handleShowTerms}
            >
              Terms of Service
            </button>{" "}
            and{" "}
            <button
              className="text-primary hover:underline"
              onClick={handleShowPrivacyPolicy}
            >
              Privacy Policy
            </button>
          </p> */}
        </div>
      </div>
    </div>
  );
}


export default LoginPage