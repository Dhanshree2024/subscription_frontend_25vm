// "use client"
// import { useState } from "react";
// import { LoginPage } from "./(common)/(components)/LoginPage";
// import { SignupPage } from "./(common)/(components)/SignupPage";
// import { OTPVerificationPage } from "./(common)/(components)/OTPVerificationPage";
// import { ForgotPasswordPage } from "./(common)/(components)/ForgotPasswordPage";
// import { UserProfilePage } from "./(common)/(components)/UserProfilePage";
// import { Dashboard } from "./(common)/(components)/Dashboard";
// import { ThemeProvider } from "./(common)/(components)/ThemeProvider";
// // import { Toaster } from "./(common)/(components)/..ui/sonner";
// import { Toaster } from "sonner";
// import VendorList from "./(modules)/users/page";
// import { SettingsProvider } from "./(common)/org-settings/OrgSettingsContext";

// type AppView =
//   | "login"
//   | "signup"
//   | "otp-verification"
//   | "forgot-password"
//   | "user-profile"
//   | "dashboard";

// export default function App() {
//   const [currentView, setCurrentView] = useState<AppView>("login");
//   const [registeredEmail, setRegisteredEmail] = useState("");

//   const handleSwitchToDashboard = () => {
//     setCurrentView("dashboard");
//   };

//   const handleSwitchToSignup = () => {
//     setCurrentView("signup");
//   };

//   const handleSwitchToLogin = () => {
//     setCurrentView("login");
//   };

//   const handleSwitchToForgotPassword = () => {
//     setCurrentView("forgot-password");
//   };

//   const handleSwitchToUserProfile = () => {
//     setCurrentView("user-profile");
//   };

//   const handleSwitchToOTPVerification = (email: string) => {
//     setRegisteredEmail(email);
//     setCurrentView("otp-verification");
//   };

//   const handleBackToSignup = () => {
//     setCurrentView("signup");
//   };

//   const handleBackToLoginFromForgotPassword = () => {
//     setCurrentView("login");
//   };

//   const handleBackToDashboardFromProfile = () => {
//     setCurrentView("dashboard");
//   };

//   const handleLogout = () => {  
//     setCurrentView("login");
//     setRegisteredEmail(""); // Clear stored email on logout
//   };

//   const handleOTPVerificationSuccess = () => {
//     // After successful OTP verification, redirect to login page
//     setCurrentView("login");
//   };

//   return (
//     <>
//       <ThemeProvider>
          
          
//           {currentView === "login" && (
//           <LoginPage
//             onLogin={handleSwitchToDashboard}
//             onSwitchToSignup={handleSwitchToSignup}
//             onSwitchToForgotPassword={handleSwitchToForgotPassword}
//           />
//         )}
//         {currentView === "signup" && (
//           <SignupPage
//             onSwitchToLogin={handleSwitchToLogin}
//             onSignupSuccess={handleSwitchToOTPVerification}
//           />
//         )}
//         {currentView === "otp-verification" && (
//           <OTPVerificationPage
//             onVerificationSuccess={handleOTPVerificationSuccess}
//             onBackToSignup={handleBackToSignup}
//             registeredEmail={registeredEmail}
//           />
//         )}
//         {currentView === "forgot-password" && (
//           <ForgotPasswordPage
//             onBackToLogin={handleBackToLoginFromForgotPassword}
//           />
//         )}
//         {currentView === "user-profile" && (
//           <UserProfilePage onBackToDashboard={handleBackToDashboardFromProfile} />
//         )}
//         {currentView === "dashboard" && (
//           <Dashboard
//             onLogout={handleLogout}
//             onOpenUserProfile={handleSwitchToUserProfile}
//           />
//         )}
//         <VendorList />
//           <Toaster position="top-right" richColors />
//       </ThemeProvider>
//     </>

//   );
// }

import React from 'react'

const App = () => {
  return (
    <>
    
    </>
  )
}

export default App