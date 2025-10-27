"use client"

import { useState } from "react";
import { Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle, } from "@/app/(common)/(components)/(models)/card";
import { Dialog ,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle} from "@/app/(common)/(components)/(models)/dialog";
import { Button } from "@/app/(common)/(components)/(models)/button";
import { Input } from "@/app/(common)/(components)/(models)/input";
import { Label } from "@/app/(common)/(components)/(models)/label";
import { Loader2, Mail, ArrowLeft, CheckCircle, Key } from "lucide-react";
import { Logo } from "@/app/(common)/(components)/Logo";
import { sendOtp } from "../../api/forgotPassword";
 function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);
  const [error, setError] = useState("");

  const isEmailValid = email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  if (!isEmailValid) {
    setError("Please enter a valid email address");
    return;
  }

  setIsLoading(true);
  setError("");

  try {
    const response = await sendOtp(email);

    const userId = response?.data;
    if (!userId) {
      throw new Error("User ID missing in response.");
    }

    // Store email and userId in localStorage
    localStorage.setItem("fp_email", email);
    localStorage.setItem("fp_userId", userId.toString());

    // Redirect to OTP verification page
    window.location.href = `/auth/verify-forgot-pass-otp?userId=${userId}`;
  } catch (error: any) {
    setError(error.message || "Failed to send OTP. Please try again.");
  } finally {
    setIsLoading(false);
  }
};




  const handleProceedToLogin = () => {
    setShowSuccessDialog(false);
    // onBackToLogin();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <Logo size="lg" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4 text-[28px]">
            Reset Your Password
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto text-[14px]">
            Enter your email address and we'll send you a link to reset your
            password
          </p>
        </div>

        {/* Main Content */}
        <div className="max-w-md mx-auto">
          <Card className="shadow-2xl border-0">
            <CardHeader className="text-center pb-4">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4 mx-auto">
                <Key className="h-8 w-8 text-blue-600" />
              </div>
              <CardTitle className="text-2xl font-bold text-gray-900">
                Forgot Password?
              </CardTitle>
              <CardDescription className="text-gray-600">
                No worries! Enter your email address below and we'll send you a
                reset link.
              </CardDescription>
            </CardHeader>

            <CardContent className="px-6 pb-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Email Input */}
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-semibold">
                    Email Address
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setError("");
                    }}
                    disabled={isLoading}
                    className="h-12 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                    required
                  />
                  {error && (
                    <p className="text-sm text-red-600 mt-1">{error}</p>
                  )}
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  className="w-full h-12 font-semibold bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-lg"
                  disabled={!isEmailValid || isLoading}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Sending OTP...
                    </>
                  ) : (
                    <>
                      <Mail className="mr-2 h-5 w-5" />
                      Send OTP
                    </>
                  )}
                </Button>

                {/* Back to Login */}
                <div className="text-center pt-4 border-t border-gray-200">
                  <Button
                    type="button"
                    variant="ghost"
                    // onClick={onBackToLogin}
                    disabled={isLoading}
                    className="gap-2 text-gray-600 hover:text-gray-800"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Back to Login
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Help Text */}
          <div className="mt-8 text-center">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-blue-800">
                <strong>Don't have an account?</strong>
                <button
                  // onClick={onBackToLogin}
                  className="ml-1 text-blue-600 hover:underline font-medium"
                >
                  Contact your administrator
                </button>
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-16 text-center text-sm text-gray-500">
          <p>© 2025 Asset Management System. All rights reserved.</p>
          <p className="mt-2">
            If you continue to have trouble, please contact our support team.
          </p>
        </div>
      </div>

      {/* Success Dialog */}
      <Dialog open={showSuccessDialog} onOpenChange={setShowSuccessDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader className="text-center">
            <div className="flex justify-center mb-4">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full">
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
            </div>
            <DialogTitle className="text-xl font-bold text-gray-900">
              Reset Link Sent Successfully
            </DialogTitle>
            <DialogDescription className="text-gray-600 mt-2">
              We've sent a password reset link to your email address. Please
              check your inbox or spam folder.
            </DialogDescription>
          </DialogHeader>

          <div className="text-center space-y-3 mt-4">
            <div className="flex items-center justify-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setShowSuccessDialog(false);
                  setEmail("");
                }}
                className="text-xs px-3 py-1 h-7 border-blue-200 text-blue-600 hover:bg-blue-50"
              >
                Change Email
              </Button>
            </div>
            <div className="font-semibold text-blue-600">{email}</div>
          </div>

          <div className="flex flex-col gap-3 mt-6">
            <Button
              onClick={handleProceedToLogin}
              className="w-full h-12 font-semibold bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-lg"
            >
              Back to Login
            </Button>

            <div className="text-center">
              <p className="text-sm text-gray-600">
                The reset link will expire in 24 hours for security
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}



export default ForgotPasswordPage