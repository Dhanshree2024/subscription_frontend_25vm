import { useState, useEffect } from "react";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "../../../(common)/(components)/(models)/card";
import { Button } from "../../../(common)/(components)/(models)/button";
import { Input } from "../../../(common)/(components)/(models)/input";
import { Label } from "../../../(common)/(components)/(models)/label";
import { Badge } from "../../../(common)/(components)/(models)/badge";
import { Separator } from "../../../(common)/(components)/(models)/separator";
import {
    ArrowLeft,
    CreditCard,
    Shield,
    Check,
    Calendar,
    User,
    Mail,
    Phone,
    Building,
    Loader2,
} from "lucide-react";
import { getPlanAllDetails } from "@/app/(modules)/pricing/API/plansAPI";

import { PaymentSuccessModal } from "../components/PaymentSuccessModal";
import { EmbeddedRegistrationForm } from "../components/RegisterPage";

interface PaymentPageProps {
    selectedPlan: {
        plan_id?: number;
        name: string;
        price: string;
        period: string;
        features: {
            "Assets Limit": string;
            "User Limit": string;
            Support: string;
        };
    };
    onBack: () => void;
    onPaymentSuccess: (planName: string) => void;
    onProceedToLogin: () => void;
}

export function PaymentPage({
    selectedPlan,
    onBack,
    onPaymentSuccess,
    onProceedToLogin,
}: PaymentPageProps) {
    const [formData, setFormData] = useState({
        // Payment Information
        cardNumber: "",
        expiryDate: "",
        cvv: "",
        cardHolderName: "",

        // Billing Information
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        company: "",
        address: "",
        city: "",
        state: "",
        zipCode: "",
        country: "India",
    });

    const [isProcessing, setIsProcessing] = useState(false);
    const [errors, setErrors] = useState<{ [key: string]: string }>({});
    const [showSuccessModal, setShowSuccessModal] = useState(false);
    const [planDetails, setPlanDetails] = useState<any>(null);
    const [isRegistered, setIsRegistered] = useState(false);

    const handleInputChange = (field: string, value: string) => {
        setFormData((prev) => ({
            ...prev,
            [field]: value,
        }));

        // Clear error when user starts typing
        if (errors[field]) {
            setErrors((prev) => ({
                ...prev,
                [field]: "",
            }));
        }
    };
    useEffect(() => {
        if (selectedPlan?.plan_id) {
            console.log("Payment Page - Selected Plan:", selectedPlan);

            getPlanAllDetails(selectedPlan.plan_id)
                .then((res) => {
                    if (res) {
                        console.log("Fetched plan details (raw):", res);

                        // Map backend response to UI-friendly shape
                        const mappedPlan = {
                            id: res.plan_id,
                            name: res.plan_name,
                            description: res.description,
                            price: res.billing?.price || "Custom",
                            period: res.billing?.billing_cycle || "",
                            // ✅ Keep the array of featureMappings
                            features: res.featureMappings || [],
                        };

                        console.log("Mapped plan details (for UI):", mappedPlan);
                        setPlanDetails(mappedPlan);
                    }
                })
                .catch((err) => {
                    console.error("Error fetching plan details:", err);
                });
        }
    }, [selectedPlan]);



    if (!planDetails) {
        return (
            <div className="flex justify-center items-center h-64">
                <p>Loading plan details...</p>
            </div>
        );
    }
    const handleRegistrationSuccess = (email: string) => {
        console.log("Registration successful, email:", email);
        setFormData((prev) => ({ ...prev, email })); // Pre-fill payment form
        setIsRegistered(true); // ✅ Show payment card
    };


    const formatCardNumber = (value: string) => {
        const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
        const matches = v.match(/\d{4,16}/g);
        const match = (matches && matches[0]) || "";
        const parts = [];
        for (let i = 0, len = match.length; i < len; i += 4) {
            parts.push(match.substring(i, i + 4));
        }
        if (parts.length) {
            return parts.join(" ");
        } else {
            return v;
        }
    };

    const formatExpiryDate = (value: string) => {
        const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
        if (v.length >= 2) {
            return v.substring(0, 2) + "/" + v.substring(2, 4);
        }
        return v;
    };

    const validateForm = () => {
        const newErrors: { [key: string]: string } = {};

        // Payment validation
        if (!formData.cardNumber.replace(/\s/g, "")) {
            newErrors.cardNumber = "Card number is required";
        } else if (formData.cardNumber.replace(/\s/g, "").length < 13) {
            newErrors.cardNumber = "Card number must be at least 13 digits";
        }

        if (!formData.expiryDate) {
            newErrors.expiryDate = "Expiry date is required";
        } else if (!/^(0[1-9]|1[0-2])\/([0-9]{2})$/.test(formData.expiryDate)) {
            newErrors.expiryDate = "Invalid expiry date format";
        }

        if (!formData.cvv) {
            newErrors.cvv = "CVV is required";
        } else if (formData.cvv.length < 3) {
            newErrors.cvv = "CVV must be at least 3 digits";
        }

        if (!formData.cardHolderName.trim()) {
            newErrors.cardHolderName = "Card holder name is required";
        }

        // Billing validation
        if (!formData.firstName.trim()) {
            newErrors.firstName = "First name is required";
        }

        if (!formData.lastName.trim()) {
            newErrors.lastName = "Last name is required";
        }

        if (!formData.email.trim()) {
            newErrors.email = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = "Invalid email format";
        }

        if (!formData.phone.trim()) {
            newErrors.phone = "Phone number is required";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        setIsProcessing(true);

        try {
            // Simulate payment processing
            await new Promise((resolve) => setTimeout(resolve, 3000));

            // Show success modal instead of calling onPaymentSuccess immediately
            setShowSuccessModal(true);
        } catch (error) {
            console.error("Payment failed:", error);
            // Handle payment failure
        } finally {
            setIsProcessing(false);
        }
    };

    const getPlanColor = (planName: string) => {
        const colors = {
            starter: "bg-blue-50 border-blue-200",
            growth: "bg-green-50 border-green-200",
            pro: "bg-purple-50 border-purple-200",
            enterprise: "bg-orange-50 border-orange-200",
        };
        return (
            colors[planName.toLowerCase() as keyof typeof colors] ||
            "bg-gray-50 border-gray-200"
        );
    };

    const handleModalClose = () => {
        setShowSuccessModal(false);
    };

    const handleProceedToLogin = () => {
        onProceedToLogin();
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50">
            <div className="container mx-auto px-4 py-8">
                {/* Header */}
                <div className="mb-8">
                    <div className="flex items-center justify-between">
                        <Button
                            variant="ghost"
                            onClick={onBack}
                            className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
                        >
                            <ArrowLeft className="h-4 w-4" />
                            Back to Pricing
                        </Button>
                    </div>

                    <div className="text-center mt-8">
                        <h1 className="text-4xl font-bold text-gray-900 mb-4">
                            Complete Your Purchase
                        </h1>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                            Secure payment processing with 256-bit SSL encryption
                        </p>
                    </div>
                </div>

                <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {/* Payment Form */}
                    <div className="lg:col-span-2">
                        {/* Registration Form above */}
                        {!isRegistered && (

                        <EmbeddedRegistrationForm
                            onSignupSuccess={(email) => console.log("Registered:", email)}
                            onSwitchToLogin={() => console.log("Switch to login")}
                            planId={selectedPlan?.plan_id}
                        />
                        )}
                        <form onSubmit={handleSubmit}>

                            {isRegistered && (
                                <>
                                    {/* Payment Information */}
                                    <Card className="mb-6">
                                        <CardHeader>
                                            <CardTitle className="flex items-center gap-2">
                                                <CreditCard className="h-5 w-5" />
                                                Payment Information
                                            </CardTitle>
                                            <CardDescription>
                                                Enter your payment details securely
                                            </CardDescription>
                                        </CardHeader>
                                        <CardContent className="space-y-6">
                                            <div className="grid grid-cols-1 gap-6">
                                                <div className="space-y-2">
                                                    <Label
                                                        htmlFor="cardNumber"
                                                        className="text-sm font-medium text-gray-700"
                                                    >
                                                        Card Number
                                                    </Label>
                                                    <Input
                                                        id="cardNumber"
                                                        placeholder="1234 5678 9012 3456"
                                                        value={formData.cardNumber}
                                                        onChange={(e) =>
                                                            handleInputChange(
                                                                "cardNumber",
                                                                formatCardNumber(e.target.value)
                                                            )
                                                        }
                                                        maxLength={19}
                                                        className={`mt-1 ${errors.cardNumber
                                                            ? "border-red-500"
                                                            : "border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                                                            }`}
                                                    />
                                                    {errors.cardNumber && (
                                                        <p className="text-sm text-red-500 mt-1">
                                                            {errors.cardNumber}
                                                        </p>
                                                    )}
                                                </div>

                                                <div className="grid grid-cols-2 gap-6">
                                                    <div className="space-y-2">
                                                        <Label
                                                            htmlFor="expiryDate"
                                                            className="text-sm font-medium text-gray-700"
                                                        >
                                                            Expiry Date
                                                        </Label>
                                                        <Input
                                                            id="expiryDate"
                                                            placeholder="MM/YY"
                                                            value={formData.expiryDate}
                                                            onChange={(e) =>
                                                                handleInputChange(
                                                                    "expiryDate",
                                                                    formatExpiryDate(e.target.value)
                                                                )
                                                            }
                                                            maxLength={5}
                                                            className={`mt-1 ${errors.expiryDate
                                                                ? "border-red-500"
                                                                : "border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                                                                }`}
                                                        />
                                                        {errors.expiryDate && (
                                                            <p className="text-sm text-red-500 mt-1">
                                                                {errors.expiryDate}
                                                            </p>
                                                        )}
                                                    </div>

                                                    <div className="space-y-2">
                                                        <Label
                                                            htmlFor="cvv"
                                                            className="text-sm font-medium text-gray-700"
                                                        >
                                                            CVV
                                                        </Label>
                                                        <Input
                                                            id="cvv"
                                                            placeholder="123"
                                                            value={formData.cvv}
                                                            onChange={(e) =>
                                                                handleInputChange(
                                                                    "cvv",
                                                                    e.target.value.replace(/\D/g, "")
                                                                )
                                                            }
                                                            maxLength={4}
                                                            className={`mt-1 ${errors.cvv
                                                                ? "border-red-500"
                                                                : "border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                                                                }`}
                                                        />
                                                        {errors.cvv && (
                                                            <p className="text-sm text-red-500 mt-1">
                                                                {errors.cvv}
                                                            </p>
                                                        )}
                                                    </div>
                                                </div>

                                                <div className="space-y-2">
                                                    <Label
                                                        htmlFor="cardHolderName"
                                                        className="text-sm font-medium text-gray-700"
                                                    >
                                                        Card Holder Name
                                                    </Label>
                                                    <Input
                                                        id="cardHolderName"
                                                        placeholder="John Doe"
                                                        value={formData.cardHolderName}
                                                        onChange={(e) =>
                                                            handleInputChange("cardHolderName", e.target.value)
                                                        }
                                                        className={`mt-1 ${errors.cardHolderName
                                                            ? "border-red-500"
                                                            : "border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                                                            }`}
                                                    />
                                                    {errors.cardHolderName && (
                                                        <p className="text-sm text-red-500 mt-1">
                                                            {errors.cardHolderName}
                                                        </p>
                                                    )}
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>

                                    {/* Billing Information */}
                                    <Card className="mb-6">
                                        <CardHeader>
                                            <CardTitle className="flex items-center gap-2">
                                                <User className="h-5 w-5" />
                                                Billing Information
                                            </CardTitle>
                                            <CardDescription>Enter your billing details</CardDescription>
                                        </CardHeader>
                                        <CardContent className="space-y-6">
                                            <div className="grid grid-cols-2 gap-6">
                                                <div className="space-y-2">
                                                    <Label
                                                        htmlFor="firstName"
                                                        className="text-sm font-medium text-gray-700"
                                                    >
                                                        First Name
                                                    </Label>
                                                    <Input
                                                        id="firstName"
                                                        placeholder="John"
                                                        value={formData.firstName}
                                                        onChange={(e) =>
                                                            handleInputChange("firstName", e.target.value)
                                                        }
                                                        className={`mt-1 ${errors.firstName
                                                            ? "border-red-500"
                                                            : "border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                                                            }`}
                                                    />
                                                    {errors.firstName && (
                                                        <p className="text-sm text-red-500 mt-1">
                                                            {errors.firstName}
                                                        </p>
                                                    )}
                                                </div>

                                                <div className="space-y-2">
                                                    <Label
                                                        htmlFor="lastName"
                                                        className="text-sm font-medium text-gray-700"
                                                    >
                                                        Last Name
                                                    </Label>
                                                    <Input
                                                        id="lastName"
                                                        placeholder="Doe"
                                                        value={formData.lastName}
                                                        onChange={(e) =>
                                                            handleInputChange("lastName", e.target.value)
                                                        }
                                                        className={`mt-1 ${errors.lastName
                                                            ? "border-red-500"
                                                            : "border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                                                            }`}
                                                    />
                                                    {errors.lastName && (
                                                        <p className="text-sm text-red-500 mt-1">
                                                            {errors.lastName}
                                                        </p>
                                                    )}
                                                </div>
                                            </div>

                                            <div className="space-y-2">
                                                <Label
                                                    htmlFor="email"
                                                    className="text-sm font-medium text-gray-700"
                                                >
                                                    Email Address
                                                </Label>
                                                <Input
                                                    id="email"
                                                    type="email"
                                                    placeholder="john@example.com"
                                                    value={formData.email}
                                                    onChange={(e) =>
                                                        handleInputChange("email", e.target.value)
                                                    }
                                                    className={`mt-1 ${errors.email
                                                        ? "border-red-500"
                                                        : "border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                                                        }`}
                                                />
                                                {errors.email && (
                                                    <p className="text-sm text-red-500 mt-1">
                                                        {errors.email}
                                                    </p>
                                                )}
                                            </div>

                                            <div className="grid grid-cols-2 gap-6">
                                                <div className="space-y-2">
                                                    <Label
                                                        htmlFor="phone"
                                                        className="text-sm font-medium text-gray-700"
                                                    >
                                                        Phone Number
                                                    </Label>
                                                    <Input
                                                        id="phone"
                                                        placeholder="+91 9876543210"
                                                        value={formData.phone}
                                                        onChange={(e) =>
                                                            handleInputChange("phone", e.target.value)
                                                        }
                                                        className={`mt-1 ${errors.phone
                                                            ? "border-red-500"
                                                            : "border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                                                            }`}
                                                    />
                                                    {errors.phone && (
                                                        <p className="text-sm text-red-500 mt-1">
                                                            {errors.phone}
                                                        </p>
                                                    )}
                                                </div>

                                                <div className="space-y-2">
                                                    <Label
                                                        htmlFor="company"
                                                        className="text-sm font-medium text-gray-700"
                                                    >
                                                        Company Name
                                                    </Label>
                                                    <Input
                                                        id="company"
                                                        placeholder="Acme Corp"
                                                        value={formData.company}
                                                        onChange={(e) =>
                                                            handleInputChange("company", e.target.value)
                                                        }
                                                        className="mt-1 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                                                    />
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>

                                    {/* Submit Button */}
                                    <Button
                                        type="submit"
                                        className="w-full py-6 text-lg font-semibold"
                                        disabled={isProcessing}
                                    >
                                        {isProcessing ? (
                                            <div className="flex items-center gap-2">
                                                <Loader2 className="h-5 w-5 animate-spin" />
                                                Processing Payment...
                                            </div>
                                        ) : (
                                            <div className="flex items-center gap-2">
                                                <Shield className="h-5 w-5" />
                                                Complete Payment
                                            </div>
                                        )}
                                    </Button>
                                </>
                            )}
                        </form>
                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-1">
                        <Card className={`sticky top-8 ${getPlanColor(selectedPlan.name)}`}>
                            <CardHeader>
                                <CardTitle className="text-2xl">Order Summary</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <span className="text-lg font-semibold">
                                        {planDetails.name} Plan
                                    </span>
                                    <Badge variant="secondary">{planDetails.name}</Badge>
                                </div>

                                <div className="space-y-2">
                                    <div className="flex justify-between">
                                        <span className="text-2xl font-bold">{planDetails.price}</span>
                                        <span className="text-sm text-gray-600">{planDetails.period}</span>
                                    </div>
                                </div>

                                <Separator />

                                <div className="space-y-3">
                                    <h4 className="font-semibold">What's included:</h4>
                                    <div className="space-y-2">
                                        {planDetails.features?.length > 0 ? (
                                            planDetails.features.map((f: any) => (
                                                <div key={f.mapping_id} className="flex items-center gap-2">
                                                    <Check className="h-4 w-4 text-green-600" />
                                                    <span className="text-sm">
                                                        {f.feature.description}
                                                        {/* — <strong>
                {f.feature_value}

            </strong> */}
                                                    </span>
                                                </div>
                                            ))
                                        ) : (
                                            <p className="text-sm text-gray-500">No features available</p>
                                        )}
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <div className="flex justify-between">
                                        <span>Subtotal</span>
                                        <span>{selectedPlan.price}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Tax (18% GST)</span>
                                        <span>
                                            {selectedPlan.price === "₹0" ? "₹0" :
                                                selectedPlan.price === "₹999/mo" ? "₹180" :
                                                    selectedPlan.price === "₹2,499/mo" ? "₹450" : "Calculated"}
                                        </span>
                                    </div>
                                    <Separator />
                                    <div className="flex justify-between font-bold text-lg">
                                        <span>Total</span>
                                        <span>
                                            {selectedPlan.price === "₹0" ? "₹0" :
                                                selectedPlan.price === "₹999/mo" ? "₹1,179/mo" :
                                                    selectedPlan.price === "₹2,499/mo" ? "₹2,949/mo" : "Custom Quote"}
                                        </span>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2 text-sm text-gray-600 mt-4">
                                    <Shield className="h-4 w-4" />
                                    <span>Secured with 256-bit SSL encryption</span>
                                </div>
                            </CardContent>
                        </Card>

                    </div>
                </div>

                {/* Payment Success Modal */}
                <PaymentSuccessModal
                    isOpen={showSuccessModal}
                    planName={selectedPlan.name}
                    onClose={handleModalClose}
                    onProceedToLogin={handleProceedToLogin}
                />
            </div>
        </div>
    );
}
