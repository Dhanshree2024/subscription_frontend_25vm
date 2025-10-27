import { useState } from "react";
import { Button } from "@/app/(common)/(components)/(models)/button";
import { RegistrationForm } from "../components/RegistrationForm"; // your registration form component
import { PaymentPage } from "./PaymentPage";
interface RegistrationWithPaymentTabsProps {
    plan: any; // you can replace `any` with your plan type
    onBack: () => void;
  }
export function RegistrationWithPaymentTabs({  plan,
    onBack} : RegistrationWithPaymentTabsProps) {
  const [activeTab, setActiveTab] = useState<"registration" | "payment">(
    "registration"
  );
  const [selectedPlan, setSelectedPlan] = useState<any>(null);

  const handleSelectPlan = (plan: any) => {
    setSelectedPlan(plan);
    setActiveTab("payment"); // switch to payment tab
  };

  const handleBackToRegistration = () => {
    setActiveTab("registration");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Tabs */}
      <div className="flex justify-center space-x-4 border-b border-gray-200 mb-8">
        <button
          className={`px-4 py-2 font-semibold ${
            activeTab === "registration"
              ? "border-b-2 border-blue-600 text-blue-600"
              : "text-gray-600"
          }`}
          onClick={() => setActiveTab("registration")}
        >
          Registration
        </button>
        <button
          className={`px-4 py-2 font-semibold ${
            activeTab === "payment"
              ? "border-b-2 border-blue-600 text-blue-600"
              : "text-gray-600"
          }`}
          onClick={() => setActiveTab("payment")}
          disabled={!selectedPlan} // disable payment tab until a plan is selected
        >
          Payment
        </button>
      </div>

      {/* Tab content */}
      <div className="container mx-auto px-4">
        {activeTab === "registration" && (
          <RegistrationForm onSelectPlan={handleSelectPlan} />
        )}
        {activeTab === "payment" && selectedPlan && (
          <PaymentPage
            selectedPlan={selectedPlan}
            onBack={handleBackToRegistration}
            onPaymentSuccess={(planName) =>
              console.log("Payment successful for", planName)
            }
            onProceedToLogin={() => console.log("Proceed to login")}
          />
        )}
      </div>
    </div>
  );
}
