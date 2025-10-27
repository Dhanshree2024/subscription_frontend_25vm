"use client"

import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/app/(common)/(components)/(models)/card";

import {
 Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/app/(common)/(components)/(models)/dialog";

import { Loader2, Mail, ArrowLeft, RefreshCw, CheckCircle } from "lucide-react";
import { Label } from "@/app/(common)/(components)/(models)/label";
import { Input } from "@/app/(common)/(components)/(models)/input";
import { Logo } from "@/app/(common)/(components)/Logo";
import { Button } from "@/app/(common)/(components)/(models)/button";
import { toast } from "sonner";
import { verifyOTP,resendOTP } from "../../api/verifyOTP";
import PaymentOptionModal from "../send-requests/ModalsforPayment/PaymentOptionModal";
import OfflineRequestModal from "../send-requests/ModalsforPayment/OfflineRequestModal";
import { sendOfflinePaymentRequest, fetchPaymentModes } from "../../api/offlinePaymentRequest";
interface OTPVerificationPageProps {
  onVerificationSuccess: () => void;
  onBackToSignup: () => void;
  registeredEmail: string;
}
 function OTPVerificationPage({
  onVerificationSuccess,
  onBackToSignup,
  registeredEmail,
}: OTPVerificationPageProps) {

  const userId = typeof window !== "undefined" ? localStorage.getItem("userId") : null;

  const [otpCode, setOtpCode] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);
  const [error, setError] = useState("");
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);

  const [paymentModalOpen, setPaymentModalOpen] = useState(false); // show first
  const [offlineRequestModalOpen, setOfflineRequestModalOpen] = useState(false);
  // Start resend cooldown when component mounts
  useEffect(() => {
    setResendCooldown(60); // 60 seconds cooldown
  }, []);

  const handleOfflinePayment = () => {
    setPaymentModalOpen(false); // close payment option modal
    setOfflineRequestModalOpen(true); // open offline request modal
    localStorage.setItem("paymentMode", "offline");

  };

  const handleOnlinePayment = () => {
    window.location.href = `/sign-in`;
  };

  const handleSendOfflinePaymentRequest = async () => {
    try {
      if (!userId) {
        toast.error("User ID not found");
        return;
      }
      const result = await sendOfflinePaymentRequest(userId);
      if (result.success) {
        toast.success(result.message);
        setOfflineRequestModalOpen(false); // close modal on success
        window.location.href = "/sign-in"; 
      } else {
        toast.error(result.message);
      }
    } catch (err: any) {
      toast.error(err.message);
    }
  };
// Load the payment mode
const loadPaymentModes = async () => {
  try {
    const result = await fetchPaymentModes();
    console.log("Available payment modes:", result.data);
  } catch (err) {
    if (err instanceof Error) {
      console.error("Error fetching payment modes:", err.message);
    } else {
      console.error("Unknown error fetching payment modes:", err);
    }
  }
};

useEffect(() => {
  loadPaymentModes();
}, []);
//
  // Countdown timer for resend button
  useEffect(() => {
    if (resendCooldown > 0) {
      const timer = setTimeout(() => {
        setResendCooldown(resendCooldown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [resendCooldown]);

  const handleOTPChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, 6); // Only digits, max 6 characters
    setOtpCode(value);
    setError("");
  };

const handleVerifyOTP = async (e: React.FormEvent) => {
  e.preventDefault();
  if (otpCode.length !== 6 || !userId) {
    setError("Please enter a valid 6-digit OTP code");
    return;
  }

  setIsVerifying(true);
  setError("");

  try {
    const result = await verifyOTP(otpCode, userId);
    console.log("res OTP", result);

    // Handle based on status code/message
    // if (
    //   result?.statusCode === 200 &&
    //   result?.message?.includes("account setup is complete")
    // ) {
    //   toast.success(result.message); // <-- show success toast
    //   // window.location.href = `/sign-in`;
    //   setPaymentModalOpen(true);
    // } else {
    //   setError(result?.message || "OTP verification failed");
    // }
    if (
      result?.statusCode === 200 &&
      result?.message?.includes("account setup is complete")
    ) {
      toast.success(result.message);

      const isTrial = localStorage.getItem("selectedPlanTrial") === "true";

      if (isTrial) {
        // Directly redirect to sign-in if trial is true
        window.location.href = "/sign-in";
        return;
      }

      // ✅ Fetch available payment modes
      const modesRes = await fetchPaymentModes();
      const modes = modesRes?.data || [];

      if (modes.length === 1) {
        const modeName = modes[0].mode_name.toLowerCase();

        if (modeName.includes("offline")) {
          // Only Offline → send request immediately
          await handleSendOfflinePaymentRequest();
        } else if (modeName.includes("online")) {
          // Only Online → redirect to plan payment page
          window.location.href = `/plan-payment?userId=${userId}`;
        }
      } else if (modes.length > 1) {
        // Both Online + Offline → redirect to send-requests page
        window.location.href =  `/send-requests?userId=${userId}`;
      } else {
        toast.error("No payment modes available. Please contact support.");
      }
    } else {
      setError(result?.message || "OTP verification failed");
    }
  } catch (error: any) {
    setError(error.message || "OTP verification failed");
  } finally {
    setIsVerifying(false);
  }
};



 const handleResendOTP = async () => {
  if (!userId) {
    setError("User ID not found");
    return;
  }

  setIsResending(true);
  setError("");

  try {
    await resendOTP(userId);
    setResendCooldown(60); // restart cooldown
    console.log("OTP resent successfully");
  } catch (error: any) {
    setError(error.message || "Failed to resend OTP");
  } finally {
    setIsResending(false);
  }
};

  const handleProceedToLogin = () => {
    setShowSuccessDialog(false);
    onVerificationSuccess(); // This will navigate to login
  };

  const formatOTPInput = (value: string) => {
    // Add spaces between digits for better readability
    return value.replace(/(\d{3})(\d{1,3})/, "$1 $2");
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
            Verify Your Email
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto text-[14px]">
            We've sent a 6-digit verification code to your email address
          </p>
        </div>

        {/* Main Content */}
        <div className="max-w-md mx-auto">
          <Card className="shadow-2xl border-0">
            <CardHeader className="text-center pb-4">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4 mx-auto">
                <Mail className="h-8 w-8 text-blue-600" />
              </div>
              <CardTitle className="text-2xl font-bold text-gray-900">
                Enter Verification Code
              </CardTitle>
              <CardDescription className="text-gray-600">
                Please enter the 6-digit code sent to
                <br />
                <span className="font-semibold text-blue-600">
                  {registeredEmail}
                </span>
              </CardDescription>
            </CardHeader>

            <CardContent className="px-6 pb-6">
              <form onSubmit={handleVerifyOTP} className="space-y-6">
                {/* OTP Input */}
                <div className="space-y-2">
                  <Label htmlFor="otpCode" className="text-sm font-semibold">
                    Verification Code
                  </Label>
                  <Input
                    id="otpCode"
                    type="text"
                    placeholder="000 000"
                    value={formatOTPInput(otpCode)}
                    onChange={handleOTPChange}
                    disabled={isVerifying}
                    className="h-12 text-center text-2xl font-mono tracking-wider border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                    maxLength={7} // 6 digits + 1 space
                  />
                  {error && (
                    <p className="text-sm text-red-600 mt-1">{error}</p>
                  )}
                </div>

                {/* Verify Button */}
                <Button
                  type="submit"
                  className="w-full h-12 font-semibold bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-lg"
                  disabled={otpCode.length !== 6 || isVerifying}
                >
                  {isVerifying ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Verifying...
                    </>
                  ) : (
                    "Verify & Continue"
                  )}
                </Button>

                {/* Resend Section */}
                <div className="text-center space-y-3">
                  <p className="text-sm text-gray-600">
                    Didn't receive the code?
                  </p>

                  {resendCooldown > 0 ? (
                    <p className="text-sm text-gray-500">
                      Resend code in {resendCooldown} seconds
                    </p>
                  ) : (
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleResendOTP}
                      disabled={isResending}
                      className="gap-2"
                    >
                      {isResending ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Resending...
                        </>
                      ) : (
                        <>
                          <RefreshCw className="h-4 w-4" />
                          Resend Code
                        </>
                      )}
                    </Button>
                  )}
                </div>

                {/* Back to Signup */}
                <div className="text-center pt-4 border-t border-gray-200">
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={onBackToSignup}
                    disabled={isVerifying}
                    className="gap-2 text-gray-600 hover:text-gray-800"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Back to Registration
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

         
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
              Password Sent Successfully
            </DialogTitle>
            <DialogDescription className="text-gray-600 mt-2">
              Your password has been sent to your registered email address.
              Please check your inbox or spam folder.
              <br />
              <br />
              <span className="font-semibold text-blue-600">
                {registeredEmail}
              </span>
            </DialogDescription>
          </DialogHeader>

          <div className="flex flex-col gap-3 mt-6">
            <Button
              onClick={handleProceedToLogin}
              className="w-full h-12 font-semibold bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-lg"
            >
              Proceed to Login
            </Button>

            <div className="text-center">
              <p className="text-sm text-gray-600">
                Use the password from your email to sign in
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
      <PaymentOptionModal
        open={paymentModalOpen}
        onOpenChange={setPaymentModalOpen}
        onOfflinePayment={handleOfflinePayment}
        onOnlinePayment={handleOnlinePayment}
      />

      <OfflineRequestModal
        open={offlineRequestModalOpen}
        onOpenChange={setOfflineRequestModalOpen}
        onSendRequest={handleSendOfflinePaymentRequest}
      />
    </div>
    
  );
}



export default OTPVerificationPage