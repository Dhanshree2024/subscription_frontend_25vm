"use client";

import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/app/(common)/(components)/(models)/card";
import { Button } from "@/app/(common)/(components)/(models)/button";
import { Input } from "@/app/(common)/(components)/(models)/input";
import { Label } from "@/app/(common)/(components)/(models)/label";
import { Checkbox } from "@/app/(common)/(components)/(models)/checkbox";
import { PhoneNumberInput } from "@/app/(common)/(components)/PhoneNumberInput";
import {
  registerOrganization,
  IndustryType,
  fetchIndustryTypes,
  RegisterOrganizationPayload,
} from "../../../(auth)/api/signUp";
import { toast } from "sonner";

interface RegistrationFormProps {
  onSignupSuccess: (email: string) => void;
  onSwitchToLogin: () => void;
}

export function RegistrationForm({
  onSignupSuccess,
  onSwitchToLogin,
}: RegistrationFormProps) {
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

  useEffect(() => {
    const getIndustries = async () => {
      try {
        const list = await fetchIndustryTypes();
        setIndustries(list);
      } catch (error: any) {
        toast.error(error.message || "Failed to fetch industry types.");
      }
    };
    getIndustries();
  }, []);

  // Basic email validation (mocked existing emails)
  const existingEmails = [
    "admin@company.com",
    "contact@business.com",
    "info@organization.com",
    "support@enterprise.com",
    "hello@startup.com",
  ];

  const validateEmail = (email: string) => {
    if (!email) {
      setEmailError("");
      return;
    }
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
      };
      const response = await registerOrganization(payload);
      if (response.statusCode === 200 && response.data) {
        localStorage.setItem("registeredEmail", companyEmail);
        localStorage.setItem("userId", String(response.data.userId));
        localStorage.setItem("schema", response.data.schema);
        onSignupSuccess(companyEmail);
      } else {
        alert(response.message || "Something went wrong!");
      }
    } catch (error: any) {
      console.error(error);
      alert(error?.response?.data?.message || "Failed to register organization");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 flex items-center justify-center p-4">
      <Card className="max-w-md w-full shadow-xl">
        <CardHeader className="text-center pb-5">
          <CardTitle className="text-2xl font-bold">Register Your Organization</CardTitle>
          <CardDescription className="text-gray-600 text-sm">
            Fill out the form below to create your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label htmlFor="firstName">First Name *</Label>
                <Input
                  id="firstName"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  required
                  disabled={isLoading}
                />
              </div>
              <div>
                <Label htmlFor="lastName">Last Name *</Label>
                <Input
                  id="lastName"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  required
                  disabled={isLoading}
                />
              </div>
            </div>

            <div>
              <Label htmlFor="companyName">Company Name *</Label>
              <Input
                id="companyName"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                required
                disabled={isLoading}
              />
            </div>

            <div>
              <Label htmlFor="companyEmail">Company Email *</Label>
              <Input
                id="companyEmail"
                type="email"
                value={companyEmail}
                onChange={handleEmailChange}
                required
                disabled={isLoading}
                className={emailError ? "border-red-500" : ""}
              />
              {emailError && <p className="text-red-500 text-sm mt-1">{emailError}</p>}
            </div>

            <div>
              <Label htmlFor="industry">Industry *</Label>
              <select
                id="industry"
                value={industryId}
                onChange={(e) => {
                  setIndustryId(e.target.value);
                  const selected = industries.find((i) => i.industryId.toString() === e.target.value);
                  setIndustryName(selected ? selected.industryName : "");
                }}
                disabled={isLoading}
                className="w-full border-gray-300 h-9 rounded"
              >
                <option value="">Select Industry</option>
                {industries.map((industry) => (
                  <option key={industry.industryId} value={industry.industryId}>
                    {industry.industryName}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <Label htmlFor="phoneNumber">Phone Number *</Label>
              <PhoneNumberInput
                value={phoneNumber}
                onChange={setPhoneNumber}
                placeholder="Enter phone number"
                required
                disabled={isLoading}
              />
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="terms"
                checked={agreeToTerms}
                onCheckedChange={(checked) => setAgreeToTerms(!!checked)}
                disabled={isLoading}
              />
              <Label htmlFor="terms" className="text-sm">
                I agree to the Terms & Conditions and Privacy Policy
              </Label>
            </div>

            <Button type="submit" disabled={!isFormValid || isLoading} className="w-full">
              {isLoading ? "Creating Account..." : "Start Free Trial"}
            </Button>

            <div className="text-center text-sm text-gray-600">
              Already have an account?{" "}
              <button
                type="button"
                className="text-blue-600 hover:underline"
                onClick={onSwitchToLogin}
                disabled={isLoading}
              >
                Sign in
              </button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
