import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../(components)/(models)/card";
import { Button } from "../(components)/(models)/button";
import { Input } from "../(components)/(models)/input";
import { Label } from "../(components)/(models)/label";
import { Checkbox } from "../(components)/(models)/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../(components)/(models)/select";
import { Badge } from "../(components)/(models)/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../(components)/(models)/tooltip";
import {
  Loader2,
  Check,
  Package,
  Calendar,
  FileText,
  Zap,
  Star,
  Info,
} from "lucide-react";
import { Logo } from "./Logo";
import { PricingPage } from "./PricingPage";
import { PaymentPage } from "./PaymentPage";
import { ContactSalesPage } from "./ContactSalesPage";
import { PhoneNumberInput } from "./PhoneNumberInput";
import { TermsAndConditionsPage } from "./TermsAndConditionsPage";
import { PrivacyPolicyPage } from "./PrivacyPolicyPage";

interface SignupPageProps {
  onSwitchToLogin: () => void;
  onSignupSuccess: (email: string) => void;
}

export function SignupPage({
  onSwitchToLogin,
  onSignupSuccess,
}: SignupPageProps) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [companyEmail, setCompanyEmail] = useState("");
  const [industryType, setIndustryType] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showPricing, setShowPricing] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [showContactSales, setShowContactSales] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<any>(null);
  const [showTerms, setShowTerms] = useState(false);
  const [showPrivacyPolicy, setShowPrivacyPolicy] = useState(false);
  const [emailError, setEmailError] = useState("");

  // Mock database of existing emails for demonstration
  const existingEmails = [
    "admin@company.com",
    "contact@business.com",
    "info@organization.com",
    "support@enterprise.com",
    "hello@startup.com",
  ];

  const industries = [
    "Technology",
    "Healthcare",
    "Manufacturing",
    "Finance",
    "Education",
    "Retail",
    "Construction",
    "Transportation",
    "Government",
    "Non-profit",
    "Other",
  ];

  const isFormValid =
    firstName &&
    lastName &&
    companyName &&
    companyEmail &&
    industryType &&
    phoneNumber &&
    agreeToTerms &&
    !emailError;

  const validateEmail = (email: string) => {
    if (!email) {
      setEmailError("");
      return;
    }

    // Check if email already exists
    if (existingEmails.includes(email.toLowerCase())) {
      setEmailError(
        "This email address is already registered. Please use a different email or try signing in."
      );
    } else {
      setEmailError("");
    }
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const email = e.target.value;
    setCompanyEmail(email);
    validateEmail(email);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) return;

    setIsLoading(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Mock signup - in real app, this would call your API
    setIsLoading(false);
    onSignupSuccess(companyEmail); // Navigate to OTP verification with email
  };

  const handleShowPricing = () => {
    setShowPricing(true);
  };

  const handleBackToSignup = () => {
    setShowPricing(false);
  };

  const handleShowContactSales = () => {
    setShowContactSales(true);
  };

  const handleBackToPricing = () => {
    setShowContactSales(false);
  };

  const handleSelectPlan = (planType: string) => {
    // Handle plan selection logic here (for Enterprise plan)
    console.log(`Selected plan: ${planType}`);
    // You could redirect to contact sales or show a success message
    alert(
      `You selected the ${planType} plan! This would redirect to contact sales.`
    );
  };

  const handleShowPayment = (planData: any) => {
    setSelectedPlan(planData);
    setShowPayment(true);
  };

  const handleBackToPricingFromPayment = () => {
    setShowPayment(false);
    setSelectedPlan(null);
  };

  const handlePaymentSuccess = (planName: string) => {
    // Handle successful payment - this is now handled by the modal
    console.log(`Payment successful for ${planName} plan`);
  };

  const handleShowTerms = () => {
    setShowTerms(true);
  };

  const handleShowPrivacyPolicy = () => {
    setShowPrivacyPolicy(true);
  };

  const handleBackToSignupFromTerms = () => {
    setShowTerms(false);
  };

  const handleBackToSignupFromPrivacy = () => {
    setShowPrivacyPolicy(false);
  };

  // If showing terms page, render it instead of other components
  if (showTerms) {
    return <TermsAndConditionsPage onBack={handleBackToSignupFromTerms} />;
  }

  // If showing privacy policy page, render it instead of other components
  if (showPrivacyPolicy) {
    return <PrivacyPolicyPage onBack={handleBackToSignupFromPrivacy} />;
  }

  // If showing contact sales page, render it instead of other components
  if (showContactSales) {
    return <ContactSalesPage onBack={handleBackToPricing} />;
  }

  // If showing payment page, render it instead of other components
  if (showPayment && selectedPlan) {
    return (
      <PaymentPage
        selectedPlan={selectedPlan}
        onBack={handleBackToPricingFromPayment}
        onPaymentSuccess={handlePaymentSuccess}
        onProceedToLogin={onSwitchToLogin}
      />
    );
  }

  // If showing pricing page, render it instead of signup form
  if (showPricing) {
    return (
      <PricingPage
        onBack={handleBackToSignup}
        onSelectPlan={handleSelectPlan}
        onShowPayment={handleShowPayment}
        onShowContactSales={handleShowContactSales}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50">
      <div className="container mx-auto px-4 py-8 pt-[85px] pr-[14px] pb-[28px] pl-[14px]">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <Logo size="2xl" showContainer={true} />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4 text-[28px]">
            Register Your Organization
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto text-[14px]">
            Start managing your assets efficiently with our comprehensive asset
            management system
          </p>
        </div>

        {/* Main Content - Two Cards Side by Side */}
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-[400px_1fr] gap-8 items-center">
            {/* Subscription Plan Card */}
            <Card className="bg-gradient-to-br from-blue-50 to-cyan-50 border-2 border-blue-200 shadow-xl relative overflow-hidden h-fit">
              <CardHeader className="text-center pb-[5px] pt-[21px] pr-[21px] pl-[21px]">
                <div className="mb-2">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-600 rounded-full mb-2">
                    <Star className="h-6 w-6 text-white" />
                  </div>
                </div>
                <CardTitle className="text-2xl font-bold text-gray-900">
                  AssetGo Plan
                </CardTitle>
                <CardDescription className="text-gray-600">
                  Good for SMB organisation
                </CardDescription>
              </CardHeader>

              <CardContent className="px-5 py-[0px] px-[17px] pt-[0px] pr-[17px] pb-[5px] pl-[17px]">
                <div className="space-y-3 mb-4">
                  {/* 30 Days Free Trial */}
                  <div className="flex items-center p-3 bg-white rounded-lg shadow-sm">
                    <div className="inline-flex items-center justify-center w-8 h-8 bg-green-100 rounded-full mr-3">
                      <Calendar className="h-4 w-4 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 text-sm">
                        30 Days Free Trial
                      </h3>
                      <p className="text-xs text-gray-600">
                        Full access to all features
                      </p>
                    </div>
                  </div>

                  {/* Up to 1500 Assets */}
                  <div className="flex items-center p-3 bg-white rounded-lg shadow-sm">
                    <div className="inline-flex items-center justify-center w-8 h-8 bg-blue-100 rounded-full mr-3">
                      <Package className="h-4 w-4 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 text-sm">
                        Up to 1500 Assets
                      </h3>
                      <p className="text-xs text-gray-600">
                        Asset registration included
                      </p>
                    </div>
                  </div>

                  {/* 300 Employees */}
                  <div className="flex items-center p-3 bg-white rounded-lg shadow-sm">
                    <div className="inline-flex items-center justify-center w-8 h-8 bg-purple-100 rounded-full mr-3">
                      <FileText className="h-4 w-4 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 text-sm">
                        300 Employees
                      </h3>
                      <p className="text-xs text-gray-600">
                        Up to 5 technician users
                      </p>
                    </div>
                  </div>
                </div>

                {/* Features List */}
                <div className="bg-white rounded-lg p-3 shadow-sm">
                  <h4 className="font-semibold text-gray-900 mb-2 text-sm">
                    What's included:
                  </h4>
                  <div className="grid grid-cols-1 gap-1">
                    {[
                      "Unlimited Asset Locations",
                      "Default Asset Categorization",
                      "Barcode Integration and Printing",
                      "Real-time Dashboards and Analytics",
                      "Depreciation Tracking and Financial Reporting",
                      "Basic Reporting (Predefined Templates)",
                      "Audit Trails and Compliance Tools",
                      "Assistance for Setup",
                      "Standard Email Support",
                    ].map((feature, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <Check className="h-3 w-3 text-green-600 flex-shrink-0" />
                        <span className="text-xs text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-3 text-center">
                  <p className="text-xs text-gray-600">
                    Move to 1 Year subscription • Professional support included
                  </p>
                </div>

                {/* Contact Sales Button */}
                <div className="mt-4 text-center">
                Get StartedGet Started
                  <p className="text-xs text-gray-600 mt-2">
                    Contact our sales team for custom pricing
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Registration Form Card */}
            <Card className="shadow-2xl py-3.5 border-0">
              <CardHeader className="text-center pb-5">
                <CardTitle className="text-3xl font-bold text-gray-900 text-[24px]">
                  Get Started Today
                </CardTitle>
                <CardDescription className="text-gray-600 text-lg text-[14px]">
                  Fill out the form below to create your organization account
                </CardDescription>
              </CardHeader>
              <CardContent className="px-6 pb-7">
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name Fields */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <Label
                        htmlFor="firstName"
                        className="text-sm font-semibold"
                      >
                        First Name *
                      </Label>
                      <Input
                        id="firstName"
                        type="text"
                        placeholder="John"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        required
                        disabled={isLoading}
                        className="h-9 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label
                        htmlFor="lastName"
                        className="text-sm font-semibold"
                      >
                        Last Name *
                      </Label>
                      <Input
                        id="lastName"
                        type="text"
                        placeholder="Doe"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        required
                        disabled={isLoading}
                        className="h-9 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                      />
                    </div>
                  </div>

                  {/* Company Name */}
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Label
                        htmlFor="companyName"
                        className="text-sm font-semibold"
                      >
                        Company Name *
                      </Label>
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <button
                              type="button"
                              className="inline-flex items-center justify-center w-4 h-4 text-gray-400 hover:text-gray-600 transition-colors"
                            >
                              <Info className="h-3 w-3" />
                            </button>
                          </TooltipTrigger>
                          <TooltipContent
                            className="bg-gray-800 border-gray-700"
                            style={{ color: "#ffffff" }}
                          >
                            <p className="text-sm">
                              Please fill it carefully it can't be change latter
                            </p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </div>
                    <Input
                      id="companyName"
                      type="text"
                      placeholder="Acme Corporation"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      required
                      disabled={isLoading}
                      className="h-9 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                    />
                  </div>

                  {/* Company Email */}
                  <div className="space-y-1">
                    <Label
                      htmlFor="companyEmail"
                      className="text-sm font-semibold"
                    >
                      Company Email *
                    </Label>
                    <Input
                      id="companyEmail"
                      type="email"
                      placeholder="admin@company.com"
                      value={companyEmail}
                      onChange={handleEmailChange}
                      required
                      disabled={isLoading}
                      className={`h-9 border-gray-300 focus:border-blue-500 focus:ring-blue-500 ${
                        emailError
                          ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                          : ""
                      }`}
                    />
                    {emailError && (
                      <div className="flex items-center mt-1 text-red-600">
                        <svg
                          className="w-4 h-4 mr-1 flex-shrink-0"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <span className="text-sm">{emailError}</span>
                      </div>
                    )}
                  </div>

                  {/* Industry Type */}
                  <div className="space-y-1">
                    <Label
                      htmlFor="industryType"
                      className="text-sm font-semibold"
                    >
                      Industry Type *
                    </Label>
                    <Select
                      value={industryType}
                      onValueChange={setIndustryType}
                      disabled={isLoading}
                    >
                      <SelectTrigger className="h-9 border-gray-300 focus:border-blue-500 focus:ring-blue-500">
                        <SelectValue placeholder="Select your industry" />
                      </SelectTrigger>
                      <SelectContent>
                        {industries.map((industry) => (
                          <SelectItem key={industry} value={industry}>
                            {industry}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Phone Number */}
                  <div className="space-y-1">
                    <Label
                      htmlFor="phoneNumber"
                      className="text-sm font-semibold"
                    >
                      Phone Number *
                    </Label>
                    <PhoneNumberInput
                      value={phoneNumber}
                      onChange={setPhoneNumber}
                      placeholder="Enter phone number"
                      required
                      disabled={isLoading}
                      className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                      defaultCountry="US"
                    />
                  </div>

                  {/* Terms and Conditions */}
                  <div className="flex items-start space-x-3 pt-2">
                    <Checkbox
                      id="terms"
                      checked={agreeToTerms}
                      onCheckedChange={setAgreeToTerms}
                      disabled={isLoading}
                      className="mt-1"
                    />
                    <Label htmlFor="terms" className="text-sm leading-5">
                      I agree to{" "}
                      <button
                        type="button"
                        className="text-blue-600 hover:underline font-medium"
                        onClick={handleShowTerms}
                      >
                        Terms & Conditions
                      </button>{" "}
                      and{" "}
                      <button
                        type="button"
                        className="text-blue-600 hover:underline font-medium"
                        onClick={handleShowPrivacyPolicy}
                      >
                        Privacy Policy
                      </button>
                    </Label>
                  </div>

                  <div className="pt-3">
                    <Button
                      type="submit"
                      className="w-full h-10 font-semibold bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-lg"
                      disabled={!isFormValid || isLoading}
                    >
                      {isLoading ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Setting up your account...
                        </>
                      ) : (
                        "Start Free Trial"
                      )}
                    </Button>

                    <div className="mt-2 text-center text-sm text-gray-600">
                      <p>
                        Already have an account?{" "}
                        <button
                          className="text-blue-600 hover:underline font-medium"
                          onClick={onSwitchToLogin}
                          disabled={isLoading}
                        >
                          Sign in
                        </button>
                      </p>
                    </div>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-16 text-center text-sm text-gray-500">
          <p>© 2025 Asset Management System. All rights reserved.</p>
          <p className="mt-2">
            Trusted by thousands of organizations worldwide to manage their
            assets efficiently.
          </p>
        </div>
      </div>
    </div>
  );
}
