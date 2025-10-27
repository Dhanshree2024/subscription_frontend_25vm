import { useState } from "react";
import { LoginPage } from "./components/LoginPage";
import { SignupPage } from "./components/SignupPage";
import { OTPVerificationPage } from "./components/OTPVerificationPage";
import { ForgotPasswordPage } from "./components/ForgotPasswordPage";
import { UserProfilePage } from "./components/UserProfilePage";
import { Dashboard } from "./components/Dashboard";
import { ThemeProvider } from "./components/ThemeProvider";
import { Toaster } from "./components/ui/sonner";
type AppView =
  | "login"
  | "signup"
  | "otp-verification"
  | "forgot-password"
  | "user-profile"
  | "dashboard";

export default function App() {
  const [currentView, setCurrentView] =
    useState<AppView>("login");
  const [registeredEmail, setRegisteredEmail] = useState("");

  const handleSwitchToDashboard = () => {
    setCurrentView("dashboard");
  };

  const handleSwitchToSignup = () => {
    setCurrentView("signup");
  };

  const handleSwitchToLogin = () => {
    setCurrentView("login");
  };

  const handleSwitchToForgotPassword = () => {
    setCurrentView("forgot-password");
  };

  const handleSwitchToUserProfile = () => {
    setCurrentView("user-profile");
  };

  const handleSwitchToOTPVerification = (email: string) => {
    setRegisteredEmail(email);
    setCurrentView("otp-verification");
  };

  const handleBackToSignup = () => {
    setCurrentView("signup");
  };

  const handleBackToLoginFromForgotPassword = () => {
    setCurrentView("login");
  };

  const handleBackToDashboardFromProfile = () => {
    setCurrentView("dashboard");
  };

  const handleLogout = () => {
    setCurrentView("login");
    setRegisteredEmail(""); // Clear stored email on logout
  };

  const handleOTPVerificationSuccess = () => {
    // After successful OTP verification, redirect to login page
    setCurrentView("login");
  };

  return (
    <ThemeProvider>
      {currentView === "login" && (
        <LoginPage
          onSwitchToForgotPassword={
            handleSwitchToForgotPassword
          }
        />
      )}
      {currentView === "signup" && (
        <SignupPage
          onSignupSuccess={handleSwitchToOTPVerification}
        />
      )}
      {currentView === "otp-verification" && (
        <OTPVerificationPage
          onBackToSignup={handleBackToSignup}
          registeredEmail={registeredEmail}
        />
      )}
      {currentView === "forgot-password" && (
        <ForgotPasswordPage
          onBackToLogin={handleBackToLoginFromForgotPassword}
        />
      )}
      {currentView === "user-profile" && (
        <UserProfilePage
          onBackToDashboard={handleBackToDashboardFromProfile}
        />
      )}
      {currentView === "dashboard" && (
        <Dashboard
          onLogout={handleLogout}
          onOpenUserProfile={handleSwitchToUserProfile}
        />
      )}
      <Toaster />
    </ThemeProvider>
  );
}