"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/app/(common)/(components)/(models)/card";
import { Input } from "@/app/(common)/(components)/(models)/input";
import { Label } from "@/app/(common)/(components)/(models)/label";
import { Checkbox } from "@/app/(common)/(components)/(models)/checkbox";
import { PhoneNumberInput } from "@/app/(common)/(components)/PhoneNumberInput";
import { registerOrganization, IndustryType, fetchIndustryTypes, RegisterOrganizationPayload } from "../../../(auth)/api/signUp";
import { toast } from "sonner";
import { Button } from "../../../(common)/(components)/(models)/button";
import { TermsAndConditionsPage } from "@/app/(common)/(components)/TermsAndConditionsPage";
import { PrivacyPolicyPage } from "@/app/(common)/(components)/PrivacyPolicyPage";
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
  } from "@/app/(common)/(components)/(models)/tooltip"; 
  import {
    Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/app/(common)/(components)/(models)/select";
  import {
    Loader2,
    Check,
    Package,
    Calendar,
    FileText,
    Zap,
    Star,
    Info,
  } from "lucide-react"
interface EmbeddedRegistrationFormProps {
  onSignupSuccess: (email: string) => void;
  onSwitchToLogin: () => void;
  planId?: number;
}

export function EmbeddedRegistrationForm({ onSignupSuccess, onSwitchToLogin, planId, }: EmbeddedRegistrationFormProps) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [companyEmail, setCompanyEmail] = useState("");
  const [industryId, setIndustryId] = useState<string>("");
  const [industryName, setIndustryName] = useState<string>("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [industries, setIndustries] = useState<IndustryType[]>([]);
  const [emailError, setEmailError] = useState("");
  const [showTerms, setShowTerms] = useState(false);
  const [showPrivacyPolicy, setShowPrivacyPolicy] = useState(false);
  useEffect(() => {
    fetchIndustryTypes()
      .then(setIndustries)
      .catch(() => toast.error("Failed to fetch industry types."));
  }, []);

  const existingEmails = ["admin@company.com", "contact@business.com"];

  const validateEmail = (email: string) => {
    if (!email) return setEmailError("");
    if (existingEmails.includes(email.toLowerCase())) {
      setEmailError("This email address is already registered.");
    } else {
      setEmailError("");
    }
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const email = e.target.value;
    setCompanyEmail(email);
    validateEmail(email);
  };

  const isFormValid =
    firstName &&
    lastName &&
    companyName &&
    companyEmail &&
    industryId !== "" &&
    phoneNumber &&
    agreeToTerms &&
    !emailError;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) return;

    setIsLoading(true);
    try {
      const payload: RegisterOrganizationPayload = {
        firstName,
        lastName,
        companyName,
        businessEmail: companyEmail,
        phoneNumber,
        industryId,
        industryName,
        planId,
      };
      const response = await registerOrganization(payload);
      if (response.statusCode === 200 && response.data) {
        localStorage.setItem("registeredEmail", companyEmail);
        localStorage.setItem("userId", String(response.data.userId));
        localStorage.setItem("schema", response.data.schema);
        onSignupSuccess(companyEmail);
      } else {
        toast.error(response.message || "Something went wrong!");
      }
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Failed to register organization");
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackToSignupFromTerms = () => {
    setShowTerms(false);
  };

  const handleBackToSignupFromPrivacy = () => {
    setShowPrivacyPolicy(false);
  };

  const handleShowTerms = () => {
    setShowTerms(true);
  };

  const handleShowPrivacyPolicy = () => {
    setShowPrivacyPolicy(true);
  };
  // If showing terms page, render it instead of other components
  if (showTerms) {
    return <TermsAndConditionsPage onBack={handleBackToSignupFromTerms} />;
  }

  // If showing privacy policy page, render it instead of other components
  if (showPrivacyPolicy) {
    return <PrivacyPolicyPage onBack={handleBackToSignupFromPrivacy} />;
  }

  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle className="text-xl font-bold">Register Your Organization</CardTitle>
        <CardDescription className="text-gray-600 text-sm">
          Fill out the form below to create your account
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
  value={industryId}
  onValueChange={(value) => {
    setIndustryId(value);
    const selected = industries.find((i) => i.industryId.toString() === value);
    setIndustryName(selected ? selected.industryName : "");
  }}
  disabled={isLoading}
>
  <SelectTrigger className="h-9 border-gray-300 focus:border-blue-500 focus:ring-blue-500">
    <SelectValue placeholder="Select your industry" />
  </SelectTrigger>
  <SelectContent>
    {industries.map((industry) => (
      <SelectItem key={industry.industryId} value={industry.industryId.toString()}>
        {industry.industryName}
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
                      onCheckedChange={(checked) => setAgreeToTerms(!!checked)}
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
  );
}
