"use client";

import { useState, useEffect } from "react";
import { Button } from "@/app/(common)/(components)/(models)/button";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
} from "@/app/(common)/(components)/(models)/dialog";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/app/(common)/(components)/(models)/select";
import { Input } from "@/app/(common)/(components)/(models)/input";
import { Label } from "@/app/(common)/(components)/(models)/label";
import { IndustryType, fetchIndustryTypes } from "../../../(auth)/api/signUp";
import { toast } from "sonner";
import { registerCustomer, updateCustomer, RegisterOrganizationPayload } from "../../subscription-customers/API/subscriptiosApi";
import { getActivePlans, getPlansWithProduct } from "../../pricing/API/mappingAPI";
import { getPlanDetails, fetchProduct } from "@/app/(modules)/pricing/API/plansAPI";
import { getSubscriptionDetails, getPaymentMethod } from "../../subscription-customers/API/subscriptiosApi";
import { fetchOrganizations, AddOrder, fetchPlanFeatures } from "../API/RequestApi";
import { getOverridesByOrganisation, updateOverrides } from "../../organizations-subscriptions/API/subscriptiosApi";

interface AddOrderProps {
    open: boolean;
    onClose: () => void;
    subscriptionId?: any;   // 👈 optional for edit
    mode?: "add" | "edit"; // 👈 mode flag
    onSuccess?: () => void;
}
// ✅ Extract initial state
const initialFormState = {
    organizationId: null as number | null,
    planId: null as number | null,
    productId: null as number | null,
    billingCycle: "",
    startDate: "",
    endDate: "",
    price: 0,             // number, not string
    autoRenewal: false,
    isTrialPeriod: false,
    paymentMethodId: null as number | null,
    paymentTerm: "",      // string
    customerPO: "",       // string
    orderPlacedBy: "",
    paymentStatus: "pending" as "pending" | "completed" | "failed",


    trialPeriod: "", // days / months / years
    trialPeriodCount: "", // number
    trialStartDate: "",
    trialExpiryDate: "",
    gracePeriod: "",
    percentage: "",
    grandTotal: "",

};

export default function AddOrderModal({ open, onClose, subscriptionId,
    mode = "add", onSuccess }: AddOrderProps) {
    const [loading, setLoading] = useState(false);
    const [industryType, setIndustryType] = useState();
    const [industryId, setIndustryId] = useState<string>("");
    const [industryName, setIndustryName] = useState<string>("");

    const [industries, setIndustries] = useState<IndustryType[]>([]);
    const [plans, setPlans] = useState<any[]>([]);
    const [billingCycles, setBillingCycles] = useState<any[]>([]);
    const [selectedPrice, setSelectedPrice] = useState("");
    const [paymentMethods, setPaymentMethods] = useState<{ id: number; name: string }[]>([]);
    const [orgs, setOrgs] = useState<{ id: number; name: string }[]>([]);
    const [planFeatures, setPlanFeatures] = useState<any[]>([]);
    const [limitations, setLimitations] = useState<any[]>([]);
    const [editingFeatures, setEditingFeatures] = useState(false);
    const [editingTrialFeatures, setEditingTrialFeatures] = useState(false);

    const [featureValues, setFeatureValues] = useState<{ [key: number]: string }>({});
    const [trialFeatures, setTrialFeatures] = useState<any[]>([]);

    useEffect(() => {
        const getIndustries = async () => {
            try {
                const industryList = await fetchIndustryTypes();
                setIndustries(industryList);
            } catch (error: any) {
                toast.error(error.message || "Failed to fetch industry types.");
            }
        };

        getIndustries();
    }, []);


    useEffect(() => {
        const fetchMethods = async () => {
            const methods = await getPaymentMethod();
            setPaymentMethods(methods);
        };
        fetchMethods();
    }, []);

    const [products, setProducts] = useState<any[]>([]);
    useEffect(() => {
        const loadProducts = async () => {
            try {
                const data = await fetchProduct();
                setProducts(data);
            } catch (err) {
                console.error("Error fetching products:", err);
            }
        };
        loadProducts();
    }, []);
    const [formData, setFormData] = useState(initialFormState);

    const handleSave = async () => {
        try {
            // const featureOverrides = planFeatures.map(f => ({
            //     feature_id: f.feature.feature_id,
            //     plan_id: formData.planId,
            //     override_value: featureValues[f.feature.feature_id] ?? f.feature.default_value ?? '0',
            //     default_value: f.feature.default_value,
            //     is_active: true
            // }));
            const featureOverrides = planFeatures.map((f) => {
                const featureId = f.feature?.feature_id ?? f.feature_id;
                const defaultValue = f.feature?.default_value ?? f.default_value ?? "0";

                return {
                    feature_id: featureId,
                    plan_id: formData.planId,
                    override_value: featureValues[featureId] ?? defaultValue,
                    default_value: defaultValue,
                    is_active: true,
                };
            });

            const payload = {
                organizationId: formData.organizationId,
                planId: formData.planId,
                productId: formData.productId,
                billingCycle: formData.billingCycle,
                startDate: formData.startDate,
                endDate: formData.endDate,
                price: Number(formData.price), // ensure number
                autoRenewal: formData.autoRenewal,
                isTrialPeriod: formData.isTrialPeriod,
                paymentMethodId: formData.paymentMethodId,
                paymentTerm: String(formData.paymentTerm),
                customerPO: String(formData.customerPO),
                orderPlacedBy: formData.orderPlacedBy,
                paymentStatus: formData.paymentStatus,
                featureOverrides,
                percentage: formData.percentage || 0,
                // add more fields as needed
                trialPeriodUnit: formData.trialPeriod,
                trialPeriodCount: formData.trialPeriodCount,
                trialStartDate: formData.trialStartDate,
                trialExpiryDate: formData.trialExpiryDate,
                gracePeriod: formData.gracePeriod,
                grandTotal: formData.grandTotal,
            };

            await AddOrder(payload);
            if (onSuccess) onSuccess();
            onClose();
        } catch (err) {
            console.error("Error saving order:", err);
        }
    };

    // Fetch subscription details if in edit mode
    useEffect(() => {
        if (mode === "edit" && subscriptionId) {
            const fetchSubscription = async () => {
                try {
                    setLoading(true);
                    const res = await getSubscriptionDetails(subscriptionId);

                    if (res?.success) {
                        const sub = res.data; // depends on your API shape
                        console.log(" sub.billing_cycle :", sub.billing_cycle)
                        if (sub.limitations_features?.length > 0) {
                            setPlanFeatures(sub.limitations_features);
                        }

                        if (sub.plan?.plan_id) {
                            const allFeatureRes = await fetchPlanFeatures(sub.plan.plan_id);
                            setAllFeatures(allFeatureRes || []);
                        }
                        const planDetails = await getPlanDetails(sub.plan?.plan_id);
                        setBillingCycles(planDetails?.billings || []);
                        setFormData({
                            organizationId: sub.organization_profile_id || null,
                            planId: sub.plan?.plan_id || null,
                            productId: sub.product_id || null,

                            billingCycle: sub.billing_cycle || "",
                            startDate: sub.start_date?.split("T")[0] || "",
                            endDate: sub.renewal_date?.split("T")[0] || "",
                            price: sub.price || "",
                            autoRenewal: sub.autoRenewal || false,
                            isTrialPeriod: sub.isTrialPeriod || false,
                            paymentMethodId: sub.payment_mode || null,
                            paymentTerm: sub.billing?.paymentterm || "",
                            customerPO: sub.billing?.customerpo || "",
                            paymentStatus: sub.payment_status || "pending",
                            orderPlacedBy: sub.billing?.orderplacedby || "",

                            trialPeriod: sub.trialPeriod || "",        // "days" / "months" / "years"
                            trialPeriodCount: sub.trialPeriodCount || "",  // number
                            trialStartDate: sub.trialStartDate?.split("T")[0] || "",
                            trialExpiryDate: sub.trialExpiryDate?.split("T")[0] || "",
                            gracePeriod: sub.gracePeriod || "",
                            percentage: sub.discount || "",
                            grandTotal: sub.grand_total

                        });
                    } else {
                        toast.error(res?.message || "Failed to fetch subscription details.");
                    }
                } catch (err: any) {
                    toast.error(err.message || "Error loading subscription details.");
                } finally {
                    setLoading(false);
                }
            };

            fetchSubscription();
        }
    }, [mode, subscriptionId]);
    const [allFeatures, setAllFeatures] = useState<any[]>([]);
    const [selectedFeatureToAdd, setSelectedFeatureToAdd] = useState<number | null>(null);

    const handleAddFeature = () => {
        if (!selectedFeatureToAdd) return toast.error("Please select a feature to add");

        const featureToAdd = allFeatures.find(
            (f) =>
                (f.feature?.feature_id ?? f.feature_id) === selectedFeatureToAdd
        );

        if (!featureToAdd) return toast.error("Invalid feature selected");

        setPlanFeatures((prev) => [...prev, featureToAdd]);
        setSelectedFeatureToAdd(null);
    };


    // const handleChange = (field: string, value: any) => {
    //     setFormData((prev) => ({ ...prev, [field]: value }));
    // };
    const handleChange = (field: string, value: any) => {
        setFormData((prev) => {
            let updated = { ...prev, [field]: value };

            // Auto-calculate trial expiry date if relevant fields change
            if (
                (field === "trialStartDate" || field === "trialPeriod" || field === "trialPeriodCount") &&
                updated.trialStartDate &&
                updated.trialPeriod &&
                updated.trialPeriodCount
            ) {
                const startDate = new Date(updated.trialStartDate);
                const count = Number(updated.trialPeriodCount);

                let expiryDate = new Date(startDate);

                switch (updated.trialPeriod) {
                    case "days":
                        expiryDate.setDate(expiryDate.getDate() + count);
                        break;
                    case "months":
                        expiryDate.setMonth(expiryDate.getMonth() + count);
                        break;
                    case "years":
                        expiryDate.setFullYear(expiryDate.getFullYear() + count);
                        break;
                }

                // Format as YYYY-MM-DD for input value
                updated.trialExpiryDate = expiryDate.toISOString().split("T")[0];
            }
            // Calculate grand total based on discount percentage
            if (field === "percentage" || field === "price") {
                const price = updated.price || 0;
                const discount = updated.percentage || 0;
                updated.grandTotal = Number((price - (price * discount) / 100).toFixed(2));
            }

            return updated;
        });
    };

    // useEffect(() => {
    //     const fetchPlans = async () => {
    //         try {
    //             const res = await getActivePlans();
    //             console.log("Plans API response:", res);  // 👈 check this

    //             setPlans(res || []); // ✅ only take the "data" array
    //         } catch (err) {
    //             console.error("Failed to fetch plans", err);
    //             setPlans([]);
    //         }
    //     };
    //     fetchPlans();
    // }, []);

    useEffect(() => {
        if (formData.productId) {
            const fetchPlans = async () => {
                try {
                    const res = await getPlansWithProduct(formData.productId);
                    setPlans(res || []);
                    // setFormData(prev => ({ ...prev, planId: null })); // reset plan selection when product changes
                    if (mode !== "edit") {
                        setFormData(prev => ({ ...prev, planId: null }));
                    } else {
                        // ✅ If we're editing, keep the existing planId as is
                        const planExists = res?.some(p => p.id === formData.planId);
                        if (!planExists) {
                            // Optional: handle missing plan gracefully
                            console.warn("Selected plan not found in product's plan list");
                        }
                    }
                } catch (err) {
                    console.error("Failed to fetch plans", err);
                    setPlans([]);
                }
            };
            fetchPlans();
        } else {
            setPlans([]);
            setFormData(prev => ({ ...prev, planId: null })); // reset plan if no product
        }
    }, [formData.productId]);

    const handlePlanChange = async (planId: number) => {
        setFormData((prev) => ({ ...prev, planId })); // ✅ update formData

        const details = await getPlanDetails(planId);
        console.log("plan DEtails:", details);
        setBillingCycles(details?.billings || []);
        setSelectedPrice(""); // reset price when plan changes

        const response = await fetchPlanFeatures(planId); // your API call
        const normalFeatures = response.filter((item: any) => item.is_trial === false);

        // Extract feature names
        setPlanFeatures(normalFeatures);
        // Filter trial-specific features
        const trialOnly = response.filter((item: any) => item.is_trial === true);
        setTrialFeatures(trialOnly);

        const plan = details;
        console.log("plan DEtails 1510:", plan);

        if (plan?.isTrial) {
            const trialStartDate = new Date().toISOString().split("T")[0];
            const trialPeriod = plan.trial_period || "days";
            const trialPeriodCount = plan.trial_period_count || 1;
            const gracePeriod = plan.grace_period_default || 0;

            // Auto-calculate expiry date
            let expiryDate = new Date(trialStartDate);
            switch (trialPeriod) {
                case "days":
                    expiryDate.setDate(expiryDate.getDate() + Number(trialPeriodCount));
                    break;
                case "months":
                    expiryDate.setMonth(expiryDate.getMonth() + Number(trialPeriodCount));
                    break;
                case "years":
                    expiryDate.setFullYear(expiryDate.getFullYear() + Number(trialPeriodCount));
                    break;
            }

            setFormData((prev) => ({
                ...prev,
                // isTrialPeriod: true,
                trialPeriod,
                trialPeriodCount,
                trialStartDate,
                trialExpiryDate: expiryDate.toISOString().split("T")[0],
                gracePeriod,
            }));
        } else {
            setFormData((prev) => ({
                ...prev,
                isTrialPeriod: false,
                trialPeriod: "",
                trialPeriodCount: "",
                trialStartDate: "",
                trialExpiryDate: "",
                gracePeriod: "",
            }));
        }

    };

    const selectedPlan = plans.find((p) => p.id === formData.planId);
    console.log("selectedPlan:", selectedPlan)
    const handleCycleChange = (cycle: string) => {
        const cycleData = billingCycles.find((c: any) => c.billing_cycle === cycle);

        setFormData((prev) => ({
            ...prev,
            billingCycle: cycle,
            price: cycleData?.price?.toString() || "",
        }));

        if (formData.startDate) {
            calculateEndDate(formData.startDate, cycle);
        }
    };

    const handleStartDateChange = (date: string) => {
        setFormData((prev) => ({ ...prev, startDate: date }));

        if (formData.billingCycle) {
            calculateEndDate(date, formData.billingCycle);
        }
    };

    const calculateEndDate = (startDate: string, cycle: string) => {
        let start = new Date(startDate);
        let end = new Date(start);

        if (cycle === "monthly") {
            end.setMonth(end.getMonth() + 1);
        } else if (cycle === "yearly") {
            end.setFullYear(end.getFullYear() + 1);
        }

        setFormData((prev) => ({
            ...prev,
            endDate: end.toISOString().split("T")[0],
        }));
    };
    useEffect(() => {
        const loadOrgs = async () => {
            const data = await fetchOrganizations();
            setOrgs(data);
        };
        loadOrgs();
    }, []);

    // const handleOrgChange = (value: string) => {
    //     setFormData((prev) => ({
    //         ...prev,
    //         organization_id: Number(value), // convert string to number
    //     }));
    // };
    const handleOrgChange = async (value: string) => {
        const orgId = Number(value);

        setFormData((prev) => ({
            ...prev,
            organizationId: orgId, // ✅ correct key name
        }));

        try {
            const res = await getOverridesByOrganisation(orgId);
            console.log("Org limitations:", res);

            // Assuming API returns array like [{ key: 'max_users', value: 10, description: 'Max users allowed' }]
            setLimitations(res || []);
        } catch (error) {
            console.error("Failed to fetch org limitations:", error);
            setLimitations([]);
        }
    };


    return (

        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent className="max-w-[90vw] sm:max-w-[1200px] w-full h-auto max-h-[90vh] flex flex-col">

                {/* Header */}
                <DialogHeader>
                    <DialogTitle>
                        {mode === "edit" ? "Edit Order" : "Add Order"}
                    </DialogTitle>
                    <DialogDescription>
                        {mode === "edit"
                            ? "Update the order details below."
                            : "Fill in the order details below."}
                    </DialogDescription>
                </DialogHeader>

                {/* Scrollable content */}
                <div className="flex-1 overflow-y-auto pr-2 space-y-6">

                    {/* Section 1: Organization & Product */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Organization & Product</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {/* Product */}
                            <div>
                                <Label className="mb-1">Product</Label>
                                <Select
                                    value={formData.productId?.toString() || ""}
                                    onValueChange={(val) => handleChange("productId", Number(val))}
                                >
                                    <SelectTrigger className="border border-gray-300 rounded-md px-2 py-2 focus:ring-2 focus:ring-blue-500 mt-1">
                                        <SelectValue placeholder="Select product" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {products.map((prod) => (
                                            <SelectItem key={prod.productId} value={prod.productId.toString()}>
                                                {prod.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            {/* Organization */}
                            <div>
                                <Label className="mb-1">Organization</Label>
                                <Select
                                    value={formData.organizationId?.toString() || ""}
                                    // onValueChange={(val) => handleChange("organizationId", Number(val))}
                                    onValueChange={handleOrgChange}
                                >
                                    <SelectTrigger className="border border-gray-300 rounded-md px-2 py-2 focus:ring-2 focus:ring-blue-500 mt-1">
                                        <SelectValue placeholder="Select organization" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {orgs.map((org) => (
                                            <SelectItem key={org.id} value={org.id.toString()}>
                                                {org.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>


                            {/* Plan */}
                            <div>
                                <Label className="mb-1 ">Plan</Label>
                                <Select
                                    value={formData.planId?.toString() || ""}
                                    onValueChange={(val) => handlePlanChange(Number(val))}
                                >
                                    <SelectTrigger className="border border-gray-300 rounded-md px-2 py-2 focus:ring-2 focus:ring-blue-500 mt-1">
                                        <SelectValue placeholder="Select plan" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {plans.map((p) => (
                                            <SelectItem key={p.id} value={p.id.toString()}>
                                                {p.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>

                            </div>


                        </div>
                    </div>

                    {/* --- Trial Details (if plan has trial) --- */}
                    {selectedPlan?.set_trial && (
                        <div className="space-y-4 mt-4">
                            <hr className="border-t border-gray-300" />
                            <h3 className="text-lg font-semibold">Trial Details</h3>

                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                                {/* Trial Period */}
                                <div className="flex flex-col">
                                    <Label className="mb-1">Trial Period</Label>
                                    <Select
                                        value={formData.isTrialPeriod?.toString() || "false"}
                                        onValueChange={(val) => handleChange("isTrialPeriod", val === "true")}
                                    >
                                        <SelectTrigger className="border border-gray-300 rounded-md px-2 py-2 focus:ring-2 focus:ring-blue-500 mt-1">
                                            <SelectValue placeholder="Select option" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="true">Yes</SelectItem>
                                            <SelectItem value="false">No</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                {/* Only show the rest if trial is enabled */}
                                {formData.isTrialPeriod && (
                                    <>
                                        {/* Trial Period Unit */}
                                        <div className="flex flex-col">
                                            <Label className="mb-1">Trial Period Unit</Label>
                                            <Select
                                                value={formData.trialPeriod || ""}
                                                onValueChange={(val) => handleChange("trialPeriod", val)}
                                            >
                                                <SelectTrigger className="border border-gray-300 rounded-md px-2 py-2 focus:ring-2 focus:ring-blue-500 mt-1">
                                                    <SelectValue placeholder="Select Unit" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="days">Days</SelectItem>
                                                    <SelectItem value="months">Months</SelectItem>
                                                    <SelectItem value="years">Years</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>

                                        {/* Trial Count */}
                                        <div className="flex flex-col">
                                            <Label className="mb-1">Count</Label>
                                            <Input
                                                type="number"
                                                min={1}
                                                placeholder="Enter number"
                                                value={formData.trialPeriodCount || ""}
                                                onChange={(e) => handleChange("trialPeriodCount", e.target.value)}
                                                className="border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 mt-1"
                                            />
                                        </div>

                                        {/* Trial Type */}
                                        {/* <div className="flex flex-col">
                                    <Label className="mb-1">Trial Type</Label>
                                    <Select
                                    value={formData.trialType || ""}
                                    onValueChange={(val) => handleChange("trialType", val)}
                                    >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="free">Free</SelectItem>
                                        <SelectItem value="paid">Paid</SelectItem>
                                    </SelectContent>
                                    </Select>
                                </div> */}

                                        {/* Trial Amount (only if “paid”) */}
                                        {/* {formData.trialType === "paid" && (
                                    <div className="flex flex-col sm:col-span-1">
                                    <Label className="mb-1">Trial Amount</Label>
                                    <Input
                                        type="number"
                                        value={formData.trialAmount || ""}
                                        onChange={(e) => handleChange("trialAmount", e.target.value)}
                                        className="border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 mt-1"
                                    />
                                    </div>
                                )} */}
                                        {/* Trial Start Date */}
                                        <div className="flex flex-col">
                                            <Label htmlFor="trial-start" className="mb-1">Trial Start Date</Label>
                                            <Input
                                                id="trial-start"
                                                type="date"
                                                value={formData.trialStartDate || ""}
                                                onChange={(e) => handleChange("trialStartDate", e.target.value)}
                                                className="border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 mt-1"
                                            />
                                        </div>

                                        {/* Trial Expiry Date */}
                                        <div className="flex flex-col">
                                            <Label htmlFor="trial-expiry" className="mb-1">Trial Expiry Date</Label>
                                            <Input
                                                id="trial-expiry"
                                                type="date"
                                                value={formData.trialExpiryDate || ""}
                                                onChange={(e) => handleChange("trialExpiryDate", e.target.value)}
                                                className="border border-gray-300 rounded-md bg-gray-100"
                                                readOnly
                                            />
                                        </div>

                                        {/* Grace Period */}
                                        <div className="flex flex-col">
                                            <Label htmlFor="grace-period" className="mb-1">Grace Period (days)</Label>
                                            <Input
                                                id="grace-period"
                                                type="number"
                                                min={0}
                                                placeholder="Enter days"
                                                value={formData.gracePeriod || ""}
                                                onChange={(e) => handleChange("gracePeriod", e.target.value)}
                                                className="border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 mt-1"
                                            />
                                        </div>
                                    </>
                                )}

                            </div>
                        </div>
                    )}

                    <hr className="border-t border-gray-300" />

                    {/* Section 2: Billing Information */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Billing Information</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">

                            {/* Billing Cycle */}
                            <div>
                                <Label className="mb-1">Billing Cycle</Label>
                                {billingCycles.length > 0 && (
                                    <Select
                                        value={formData.billingCycle || ""}
                                        onValueChange={(val) => handleCycleChange(val)}
                                    >
                                        <SelectTrigger className="border border-gray-300 rounded-md px-2 py-2 focus:ring-2 focus:ring-blue-500 mt-1">
                                            <SelectValue placeholder="Select billing cycle" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {billingCycles.map((c: any) => (
                                                <SelectItem key={c.billing_id} value={c.billing_cycle}>
                                                    {c.billing_cycle}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                )}
                            </div>

                            {/* Start Date */}
                            <div>
                                <Label className="mb-1">Start Date</Label>
                                <Input
                                    type="date"
                                    value={formData.startDate || ""}
                                    onChange={(e) => handleStartDateChange(e.target.value)}
                                    className="border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            {/* End Date */}
                            <div>
                                <Label className="mb-1">End Date</Label>
                                <Input
                                    type="date"
                                    value={formData.endDate || ""}
                                    readOnly
                                    className="border border-gray-300 rounded-md bg-gray-100"
                                />
                            </div>
                            <div>
                                <Label className="mb-1">Discount %</Label>
                                <Input
                                    type="number"
                                    min={-100}
                                    max={100}
                                    value={formData.percentage || ""}
                                    onChange={(e) => handleChange("percentage", Number(e.target.value))}
                                    placeholder="Enter percentage"
                                    className="border border-gray-300 rounded-md"
                                />
                            </div>

                            {/* Price */}
                            <div>
                                <Label className="mb-1">Price</Label>
                                <Input
                                    type="number"
                                    value={formData.price || ""}
                                    onChange={(e) => handleChange("price", Number(e.target.value))}
                                    className="border border-gray-300 rounded-md"
                                    placeholder="Enter Price"
                                />
                            </div>

                            {/* Grand Total */}
                            <div>
                                <Label className="mb-1">Grand Total</Label>
                                <Input
                                    type="number"
                                    value={formData.grandTotal || formData.price || ""}
                                    readOnly
                                    className="border border-gray-300 rounded-md bg-gray-100"
                                    placeholder="Grand Total"
                                />
                            </div>

                        </div>



                        {/* Features: full width, below the row */}
                        {/* {planFeatures.length > 0 && (
                            <div className="mt-3 w-full bg-gray-50 p-4 rounded-md border border-gray-200">
                                <div className="flex justify-between items-center">
                                    <Label className="text-sm font-semibold block">Features</Label>
                                    <button
                                        className="text-blue-600 text-sm font-medium"
                                        onClick={() => setEditingFeatures(!editingFeatures)}
                                    >
                                        {editingFeatures ? "Cancel" : "Edit"}
                                    </button>
                                </div>

                                <div className="flex flex-wrap gap-2 mt-2">
                                    {planFeatures.map((item: any) => {
                                        const featureName = item.feature?.feature_name || "Unknown Feature";
                                        const defaultValue = item.feature?.default_value ?? "N/A";

                                        return (
                                            <div key={item.feature.feature_id} className="flex flex-col">
                                                <span className="text-sm font-medium">{featureName}</span>

                                                {editingFeatures ? (
                                                    <Input
                                                        type="text"
                                                        value={featureValues[item.feature.feature_id] ?? defaultValue}
                                                        onChange={(e) =>
                                                            setFeatureValues((prev) => ({
                                                                ...prev,
                                                                [item.feature.feature_id]: e.target.value,
                                                            }))
                                                        }
                                                        disabled={defaultValue === "N/A"}
                                                        className="border border-gray-300 rounded-md px-2 py-1 text-sm w-40"
                                                    />
                                                ) : (
                                                    <span className="bg-blue-50 text-blue-700 text-sm px-3 py-1 rounded-full border border-blue-200">
                                                        {defaultValue}
                                                    </span>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        )} */}
                        {/* {planFeatures.length > 0 && (
                        <div className="mt-3 w-full bg-gray-50 p-4 rounded-md border border-gray-200">
                            <div className="flex justify-between items-center">
                            <Label className="text-sm font-semibold block">Features</Label>
                            <button
                                className="text-blue-600 text-sm font-medium"
                                onClick={() => setEditingFeatures(!editingFeatures)}
                            >
                                {editingFeatures ? "Cancel" : "Edit"}
                            </button>
                            </div>

                            <div className="flex flex-wrap gap-4 mt-2">
                            {planFeatures.map((item: any) => {
                                const featureId = item.feature?.feature_id ?? item.feature_id;
                                const featureName = item.feature?.feature_name ?? item.feature_name ?? "Unknown Feature";
                                const defaultValue = item.feature_value ?? item.feature?.default_value ?? "N/A";
                                return (
                                <div
                                    key={featureId}
                                    className="flex flex-col relative border border-gray-200 rounded-md p-3 bg-white shadow-sm"
                                >
                                    <div className="flex justify-between items-center">
                                    <span className="text-sm font-medium">{featureName}</span>

                                    {editingFeatures && (
                                        <button
                                        type="button"
                                        onClick={() =>
                                            setPlanFeatures((prev: any[]) =>
                                            prev.filter(
                                                (f) => (f.feature?.feature_id ?? f.feature_id) !== featureId
                                            )
                                            )
                                        }
                                        className="text-red-500 text-xs font-semibold hover:text-red-700"
                                        >
                                        ✕ Remove
                                        </button>
                                    )}
                                    </div>

                                    {editingFeatures ? (
                                     <Input
                                        type="text"
                                        value={featureValues[featureId] ?? defaultValue}
                                        onChange={(e) =>
                                        setFeatureValues((prev) => ({
                                            ...prev,
                                            [featureId]: e.target.value,
                                        }))
                                        }
                                        disabled={defaultValue === "N/A"}
                                        className="border border-gray-300 rounded-md px-2 py-1 text-sm w-40 mt-2"
                                    />
                                    ) : (
                                    <span className="bg-blue-50 text-blue-700 text-sm px-3 py-1 rounded-full border border-blue-200 mt-2">
                                        {defaultValue}
                                    </span>
                                    )}
                                </div>
                                );
                            })}
                            </div>
                        </div>
                        )} */}
                        {planFeatures.length > 0 && (
                            <div className="mt-3 w-full bg-gray-50 p-4 rounded-md border border-gray-200">
                                <div className="flex justify-between items-center">
                                    <Label className="text-sm font-semibold block">Features</Label>
                                    <button
                                        className="text-blue-600 text-sm font-medium"
                                        onClick={() => setEditingFeatures(!editingFeatures)}
                                    >
                                        {editingFeatures ? "Cancel" : "Edit"}
                                    </button>
                                </div>

                                {/* ✅ Add feature dropdown (only show in edit mode) */}
                                {mode === "edit" && editingFeatures && (
                                    <div className="flex gap-2 items-center mt-3">
                                        <Select
                                            value={selectedFeatureToAdd?.toString() || ""}
                                            onValueChange={(val) => {
                                                const selectedFeatureId = Number(val);
                                                setSelectedFeatureToAdd(selectedFeatureId);

                                                const selectedFeature = allFeatures.find(
                                                    (f) =>
                                                        (f.feature?.feature_id ?? f.feature_id) === selectedFeatureId
                                                );

                                                if (selectedFeature) {
                                                    const newFeature = {
                                                        feature_id:
                                                            selectedFeature.feature?.feature_id ??
                                                            selectedFeature.feature_id,
                                                        feature_name:
                                                            selectedFeature.feature?.feature_name ??
                                                            selectedFeature.feature_name,
                                                        feature_value:
                                                            selectedFeature.feature_value ??
                                                            selectedFeature.feature?.default_value ??
                                                            "",
                                                        feature: selectedFeature.feature ?? {
                                                            feature_id:
                                                                selectedFeature.feature?.feature_id ??
                                                                selectedFeature.feature_id,
                                                            feature_name:
                                                                selectedFeature.feature?.feature_name ??
                                                                selectedFeature.feature_name,
                                                            default_value:
                                                                selectedFeature.feature?.default_value ??
                                                                selectedFeature.default_value ??
                                                                "0",
                                                        },
                                                    };

                                                    // ✅ Add new feature directly to list
                                                    setPlanFeatures((prev) => [...prev, newFeature]);

                                                    // 🔄 Reset dropdown after selection
                                                    setSelectedFeatureToAdd(null);
                                                }
                                            }}
                                        >
                                            <SelectTrigger className="w-64 border border-gray-300 rounded-md">
                                                <SelectValue placeholder="Select feature to add" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {allFeatures
                                                    ?.filter(
                                                        (f) =>
                                                            !planFeatures.some(
                                                                (pf) =>
                                                                    (pf.feature?.feature_id ?? pf.feature_id) ===
                                                                    (f.feature?.feature_id ?? f.feature_id)
                                                            )
                                                    )
                                                    .map((f) => (
                                                        <SelectItem
                                                            key={f.feature?.feature_id ?? f.feature_id}
                                                            value={(f.feature?.feature_id ?? f.feature_id).toString()}
                                                        >
                                                            {f.feature?.feature_name ?? f.feature_name}
                                                        </SelectItem>
                                                    ))}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                )}

                                {/* ✅ Existing feature list */}
                                <div className="flex flex-wrap gap-4 mt-3">
                                    {planFeatures.map((item: any) => {
                                        const featureId = item.feature?.feature_id ?? item.feature_id;
                                        const featureName =
                                            item.feature?.feature_name ?? item.feature_name ?? "Unknown Feature";
                                        const defaultValue =
                                            item.feature_value ?? item.feature?.default_value ?? "N/A";

                                        return (
                                            <div
                                                key={featureId}
                                                className="flex flex-col relative border border-gray-200 rounded-md p-3 bg-white shadow-sm"
                                            >
                                                <div className="flex justify-between items-center">
                                                    <span className="text-sm font-medium">{featureName}</span>

                                                    {editingFeatures && (
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                setPlanFeatures((prev: any[]) =>
                                                                    prev.filter(
                                                                        (f) =>
                                                                            (f.feature?.feature_id ?? f.feature_id) !== featureId
                                                                    )
                                                                )
                                                            }
                                                            className="text-red-500 text-xs font-semibold hover:text-red-700"
                                                        >
                                                            ✕ Remove
                                                        </button>
                                                    )}
                                                </div>

                                                {editingFeatures ? (
                                                    <Input
                                                        type="text"
                                                        value={featureValues[featureId] ?? defaultValue}
                                                        onChange={(e) =>
                                                            setFeatureValues((prev) => ({
                                                                ...prev,
                                                                [featureId]: e.target.value,
                                                            }))
                                                        }
                                                        disabled={defaultValue === "N/A"}
                                                        className="border border-gray-300 rounded-md px-2 py-1 text-sm w-40 mt-2"
                                                    />
                                                ) : (
                                                    <span className="bg-blue-50 text-blue-700 text-sm px-3 py-1 rounded-full border border-blue-200 mt-2">
                                                        {defaultValue}
                                                    </span>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        )}


                        {/* {trialFeatures.length > 0 && formData.isTrialPeriod && (
                            <div className="mt-3 w-full bg-gray-50 p-4 rounded-md border border-gray-200">
                                <div className="flex justify-between items-center">
                                    <Label className="text-sm font-semibold block">Trial Features</Label>
                                    <button
                                        className="text-blue-600 text-sm font-medium"
                                        onClick={() => setEditingTrialFeatures(!editingTrialFeatures)}
                                    >
                                        {editingTrialFeatures ? "Cancel" : "Edit"}
                                    </button>
                                </div>

                                <div className="flex flex-wrap gap-2 mt-2">
                                    {trialFeatures.map((item: any) => {
                                        const featureName = item.feature?.feature_name || "Unknown Feature";
                                        const defaultValue = item.feature?.default_value ?? "N/A";

                                        return (
                                            <div key={item.feature.feature_id} className="flex flex-col">
                                                <span className="text-sm font-medium">{featureName}</span>

                                                {editingTrialFeatures ? (
                                                    <Input
                                                        type="text"
                                                        value={featureValues[item.feature.feature_id] ?? defaultValue}
                                                        onChange={(e) =>
                                                            setFeatureValues((prev) => ({
                                                                ...prev,
                                                                [item.feature.feature_id]: e.target.value,
                                                            }))
                                                        }
                                                        disabled={defaultValue === "N/A"}
                                                        className="border border-gray-300 rounded-md px-2 py-1 text-sm w-40"
                                                    />
                                                ) : (
                                                    <span className="bg-blue-50 text-blue-700 text-sm px-3 py-1 rounded-full border border-blue-200">
                                                        {defaultValue}
                                                    </span>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        )} */}
                        {trialFeatures.length > 0 && (
                            <div className="mt-3 w-full bg-gray-50 p-4 rounded-md border border-gray-200">
                                <div className="flex justify-between items-center">
                                    <Label className="text-sm font-semibold block">Trial Features</Label>
                                    <button
                                        className="text-blue-600 text-sm font-medium"
                                        onClick={() => setEditingTrialFeatures(!editingTrialFeatures)}
                                    >
                                        {editingTrialFeatures ? "Cancel" : "Edit"}
                                    </button>
                                </div>

                                <div className="flex flex-wrap gap-2 mt-2">
                                    {trialFeatures.map((item: any) => {
                                        const featureName = item.feature?.feature_name || "Unknown Feature";
                                        const defaultValue = item.feature?.default_value ?? "N/A";

                                        return (
                                            <div key={item.feature?.feature_id ?? item.feature_id} className="flex flex-col">
                                                <span className="text-sm font-medium">{featureName}</span>

                                                {editingTrialFeatures ? (
                                                    <Input
                                                        type="text"
                                                        value={featureValues[item.feature?.feature_id ?? item.feature_id] ?? defaultValue}
                                                        onChange={(e) =>
                                                            setFeatureValues((prev) => ({
                                                                ...prev,
                                                                [item.feature?.feature_id ?? item.feature_id]: e.target.value,
                                                            }))
                                                        }
                                                        disabled={defaultValue === "N/A"}
                                                        className="border border-gray-300 rounded-md px-2 py-1 text-sm w-40"
                                                    />
                                                ) : (
                                                    <span className="bg-blue-50 text-blue-700 text-sm px-3 py-1 rounded-full border border-blue-200">
                                                        {defaultValue}
                                                    </span>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        )}


                    </div>

                    <hr className="border-t border-gray-300" />


                    {/* Section 3: Payment Details */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Payment Details</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                            {/* Auto Renewal */}
                            <div>
                                <Label className="mb-1">Auto Renewal</Label>
                                <Select
                                    value={formData.autoRenewal?.toString() || "false"}
                                    onValueChange={(val) => handleChange("autoRenewal", val === "true")}
                                >
                                    <SelectTrigger className="border border-gray-300 rounded-md px-2 py-2 focus:ring-2 focus:ring-blue-500 mt-1">
                                        <SelectValue placeholder="Select option" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="true">Yes</SelectItem>
                                        <SelectItem value="false">No</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            {/* Trial Period */}
                            {/* <div>
                                <Label className="mb-1">Trial Period</Label>
                                <Select
                                    value={formData.isTrialPeriod?.toString() || "false"}
                                    onValueChange={(val) => handleChange("isTrialPeriod", val === "true")}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select option" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="true">Yes</SelectItem>
                                        <SelectItem value="false">No</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div> */}

                            {/* Payment Method */}
                            <div>
                                <Label className="mb-1">Payment Method</Label>
                                <Select
                                    value={formData.paymentMethodId?.toString() || ""}
                                    onValueChange={(val) => handleChange("paymentMethodId", Number(val))}
                                >
                                    <SelectTrigger className="border border-gray-300 rounded-md px-2 py-2 focus:ring-2 focus:ring-blue-500 mt-1">
                                        <SelectValue placeholder="Select payment method" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {paymentMethods.map((method) => (
                                            <SelectItem key={method.id} value={method.id.toString()}>
                                                {method.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            {/* Payment Term */}
                            <div>
                                <Label className="mb-1">Payment Term</Label>
                                <Input
                                    type="text"
                                    value={formData.paymentTerm || ""}
                                    onChange={(e) => handleChange("paymentTerm", Number(e.target.value))}
                                    className="border border-gray-300 rounded-md"
                                    placeholder="Enter payment term"

                                />
                            </div>

                            {/* Customer PO */}
                            <div>
                                <Label className="mb-1">Customer PO</Label>
                                <Input
                                    type="text"
                                    value={formData.customerPO || ""}
                                    onChange={(e) => handleChange("customerPO", Number(e.target.value))}
                                    className="border border-gray-300 rounded-md"
                                    placeholder="Enter customer PO"
                                />
                            </div>

                            {/* Payment Status */}
                            <div>
                                <Label className="mb-1">Payment Status</Label>
                                <Select
                                    value={formData.paymentStatus || "pending"}
                                    onValueChange={(val) =>
                                        handleChange("paymentStatus", val as "pending" | "completed" | "failed")
                                    }
                                >
                                    <SelectTrigger className="border border-gray-300 rounded-md px-2 py-2 focus:ring-2 focus:ring-blue-500 mt-1">
                                        <SelectValue placeholder="Select Payment Status" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="pending">Pending</SelectItem>
                                        <SelectItem value="completed">Completed</SelectItem>
                                        <SelectItem value="failed">Failed</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            {/* Order Placed By */}
                            <div>
                                <Label className="mb-1">Order Placed By</Label>
                                <Input
                                    type="text"
                                    value={formData.orderPlacedBy || ""}
                                    onChange={(e) => handleChange("orderPlacedBy", e.target.value)}
                                    className="border border-gray-300 rounded-md"
                                    placeholder="Enter Full Name"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <DialogFooter>
                    <Button variant="outline" onClick={onClose}>
                        Cancel
                    </Button>
                    <Button onClick={handleSave} disabled={loading}>
                        {loading
                            ? "Saving..."
                            : mode === "edit"
                                ? "Update Order"
                                : "Save Order"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>

    );
}
