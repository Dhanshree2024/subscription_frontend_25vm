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
import { registerCustomer, updateCustomer } from "../API/subscriptiosApi";
import { getActivePlans } from "../../pricing/API/mappingAPI";
import { getPlanDetails,fetchProduct } from "@/app/(modules)/pricing/API/plansAPI";
import { getSubscriptionDetails,getPaymentMethod, getOrganisationDetails } from "../API/subscriptiosApi";

interface AddCustomerModalProps {
  open: boolean;
  onClose: () => void;
  subscriptionId?: any;   // 👈 optional for edit
  mode?: "add" | "edit"; // 👈 mode flag
}
// ✅ Extract initial state
const initialFormState = {
  companyName: "",
  industry: "",
  primaryFirstName: "",
  primaryLastName: "",
  primaryEmail: "",
  primaryPhone: "",
  billingFirstName: "",
  billingLastName: "",
  billingEmail: "",
  billingPhone: "",
  sameAsPrimary: false,
   productId: "", 
  // plan_id: null as number | null,
  // billingCycle: "",
  // startDate: "",
  // endDate: "",
  // price: "",
  // autoRenewal: false,        
  // isTrialPeriod: false,      
  // paymentMethodId: null as number | null, 
};

export default function AddCustomerModal({ open, onClose, subscriptionId,
  mode = "add", }: AddCustomerModalProps) {
  const [loading, setLoading] = useState(false);
  const [industryId, setIndustryId] = useState<string>("");
  const [industryName, setIndustryName] = useState<string>("");

  const [industries, setIndustries] = useState<IndustryType[]>([]);
  const [plans, setPlans] = useState<any[]>([]);
  const [billingCycles, setBillingCycles] = useState<any[]>([]);
  const [selectedPrice, setSelectedPrice] = useState("");
  const [paymentMethods, setPaymentMethods] = useState<{ id: number; name: string }[]>([]);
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
  
  const [formData, setFormData] = useState(initialFormState);

  useEffect(() => {
    console.log("Modal props:", { open, mode, subscriptionId });

    if (mode === "edit" && open && subscriptionId) {
      const fetchSubscription = async () => {
        setLoading(true);
        try {
          // const res = await getSubscriptionDetails(subscriptionId);
          const res = await getOrganisationDetails(subscriptionId);

          if (res.success && res.data) {
            console.log("res.data:", res.data);
            const sub = res.data;
            const primaryUser = sub.primary_user;
            console.log("primaryUser res.data:", primaryUser);
            const billingUser = sub?.subscription?.billing;
            console.log("BillingUser:",billingUser);

            console.log("paymetn method:",sub.paymentTransactions);

            setFormData({
              ...initialFormState,
              companyName: sub.organization_name || "",
              // industry: sub.industry_type_id?.toString() || "", // if you have it
              primaryFirstName: primaryUser.first_name || "",
              primaryLastName: primaryUser.last_name || "",
              primaryEmail: primaryUser.business_email || "",
              primaryPhone: primaryUser.phone_number || "",

              billingFirstName: billingUser.first_name || primaryUser.first_name || "",
              billingLastName: billingUser.last_name || primaryUser.last_name  || "",
              billingEmail: billingUser.email || primaryUser.business_email || "",
              billingPhone: billingUser.phone_number || primaryUser.business_email || "",

              sameAsPrimary: billingUser.same_as_primary_contact || "", // up to you if you want to auto-check
              // paymentMethodId: sub.paymentTransactions[0]?.payment_method || "", // up to you if you want to auto-check
              // autoRenewal: sub.autoRenewal || false,        
              // isTrialPeriod: sub.isTrialPeriod || false,    

              // plan_id: sub.plan?.plan_id || null,
              // billingCycle: sub.billing_cycle || "",
              // startDate: sub.start_date ? sub.start_date.split("T")[0] : "",
              // endDate: sub.renewal_date ? sub.renewal_date.split("T")[0] : "",
              // price: sub.price || "",
            });
            // ✅ Set industryId only if industries list is ready
            if (industries.length > 0) {
              const selectedIndustry = industries.find(
                (i) => i.industryId === sub.industry_type_id
              );
              if (selectedIndustry) {
                setIndustryId(selectedIndustry.industryId.toString());
                setIndustryName(selectedIndustry.industryName);
              }
            } else {
              // If industries not loaded yet, store id and set it later
              setIndustryId(sub.industry_type_id?.toString() || "");
            }
            if (sub.plan?.plan_id) {
              const planDetails = await getPlanDetails(sub.plan.plan_id);
              const billings = planDetails?.billings || planDetails?.data?.billings || [];
              setBillingCycles(billings);

              // 4. Ensure the correct billing cycle is selected
              if (sub.billing_cycle && billings.length > 0) {
                const selectedCycle = billings.find((c: any) => c.billing_cycle === sub.billing_cycle);
                if (selectedCycle) {
                  setFormData(prev => ({ ...prev, billingCycle: selectedCycle.billing_cycle, price: selectedCycle.price?.toString() || "" }));
                }
              }
            }



          } else {
            toast.error("Failed to load subscription details.");
          }


        } catch (err) {
          console.error(err);
          toast.error("Error fetching subscription details.");
        } finally {
          setLoading(false);
        }
      };
      fetchSubscription();
    } else if (!open) {
      setFormData(initialFormState); // ✅ reset safely
    }
  }, [open, subscriptionId, mode])


  const handleSave = async () => {
    setLoading(true);
    try {
      const payload: any = {
        companyName: formData.companyName,
        industryId: industryId,
        industryName: industryName || undefined,
        productId: formData.productId || undefined,
        // Primary
        firstName: formData.primaryFirstName,
        lastName: formData.primaryLastName,
        businessEmail: formData.primaryEmail,
        phoneNumber: formData.primaryPhone,

        // Billing
        billingFirstName: formData.billingFirstName,
        billingLastName: formData.billingLastName,
        billingEmail: formData.billingEmail,
        billingPhone: formData.billingPhone,
        sameAsPrimary: formData.sameAsPrimary || false,

        // planId: formData.plan_id ?? undefined,
        // billingCycle: formData.billingCycle || undefined,
        // startDate: formData.startDate || undefined,
        // endDate: formData.endDate || undefined,
        // price: formData.price || undefined,
        // autoRenewal: formData.autoRenewal || false,        
        // isTrialPeriod: formData.isTrialPeriod || false,    
        // paymentMethodId: formData.paymentMethodId ?? undefined, 
      };

      console.log("Saving customer data:", payload);
      // If editing, include subscriptionId
      if (mode === "edit" && subscriptionId) {
        payload.subscriptionId = subscriptionId;
        const res = await updateCustomer(payload);
        toast.success(res.message || "Customer updated successfully!");
      } else {
        const res = await registerCustomer(payload);
        toast.success(res.message || "Customer registered successfully!");
      }
      // const res = await registerCustomer(payload);
      // toast.success(res.message || "Customer registered successfully!");

      onClose();
    } catch (error: any) {
      console.error("Error saving customer:", error);
      toast.error(error.message || "Failed to save customer");
    } finally {
      setLoading(false);
    }
  };


  const handleChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };
  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const res = await getActivePlans();
        console.log("Plans API response:", res);  // 👈 check this

        setPlans(res || []); // ✅ only take the "data" array
      } catch (err) {
        console.error("Failed to fetch plans", err);
        setPlans([]);
      }
    };
    fetchPlans();
  }, []);
  const handlePlanChange = async (planId: number) => {
    setFormData((prev) => ({ ...prev, plan_id: planId }));
    const details = await getPlanDetails(planId); // API returns { billingCycles: [...] }
    console.log("details?.billingCycles:", details?.billings);
    setBillingCycles(details?.billings || details?.data?.billings || []);
    setSelectedPrice(""); // reset price when plan changes
  };

  // const handleCycleChange = (cycle: string) => {
  //   const cycleData = billingCycles.find((c: any) => c.billing_cycle === cycle);

  //   setFormData((prev) => ({
  //     ...prev,
  //     billingCycle: cycle,
  //     price: cycleData?.price?.toString() || "",
  //   }));

  //   if (formData.startDate) {
  //     calculateEndDate(formData.startDate, cycle);
  //   }
  // };

  // const handleStartDateChange = (date: string) => {
  //   setFormData((prev) => ({ ...prev, startDate: date }));

  //   if (formData.billingCycle) {
  //     calculateEndDate(date, formData.billingCycle);
  //   }
  // };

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

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-[90vw] sm:max-w-[1200px] w-full h-auto max-h-[90vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>  {mode === "edit" ? "Edit Customer" : "Add Customer"}</DialogTitle>
          <DialogDescription>
            {mode === "edit" ? "Update the customer details below." : "Fill in the customer details below."}
          </DialogDescription>
        </DialogHeader>

        {/* Scrollable content */} 
        <div className="flex-1 overflow-y-auto pr-2">
          {/* Company Details */}
          <div className="grid gap-6 py-4">
            <h3 className="font-semibold">Company Details</h3>
            <div className="flex gap-6">
              {/* <div className="w-full max-w-xs">
                  <Label className="pb-2">Product *</Label>
                  <Select
                    value={formData.productId || ""}
                    onValueChange={(value) => handleChange("productId", value)}
                    disabled={mode === "edit"}
                  >
                    <SelectTrigger className="h-9 border-gray-300 focus:border-blue-500 focus:ring-blue-500">
                      <SelectValue placeholder="Select a product" />
                    </SelectTrigger>
                    <SelectContent>
                      {products?.map((product) => (
                          product?.productId ? ( // ✅ check if product_id exists
                            <SelectItem key={product.productId} value={product.productId.toString()}>
                              {product.name}
                            </SelectItem>
                          ) : null
                        ))}
                    </SelectContent>
                  </Select>
                </div> */}

              <div className="w-full max-w-xs">
                <Label className="pb-2">Company name *</Label>
                <Input
                  value={formData.companyName}
                  onChange={(e) => handleChange("companyName", e.target.value)}
                  className="col-span-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  disabled={mode === "edit"}
                  placeholder="Enter Company Name"
                />
              </div>

              <div className="w-full max-w-xs">
                <Label className="pb-2">Industry Type *</Label>
                <Select
                  value={industryId}
                  onValueChange={(value) => {
                    setIndustryId(value);
                    const selected = industries.find(
                      (i) => i.industryId.toString() === value
                    );
                    setIndustryName(selected ? selected.industryName : "");
                  }}
                  disabled={mode === "edit"}
                >
                  <SelectTrigger className="h-9 border-gray-300 focus:border-blue-500 focus:ring-blue-500">
                    <SelectValue placeholder="Select your industry" />
                  </SelectTrigger>
                  <SelectContent>
                    {industries.map((industry) => (
                      <SelectItem
                        key={industry.industryId}
                        value={industry.industryId.toString()}
                      >
                        {industry.industryName}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <hr></hr>
            {/* Primary Contact */}
            <h3 className="font-semibold">Primary Contact</h3>
            <div className="flex gap-6">
              <div className="w-full max-w-sm">
                <Label className="pb-2">First name</Label>
                <Input
                  value={formData.primaryFirstName}
                  onChange={(e) => handleChange("primaryFirstName", e.target.value)}
                  className="col-span-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  disabled={mode === "edit"}
                  placeholder="Enter First Name"
                />
              </div>
              <div className="w-full max-w-sm">
                <Label className="pb-2">Last name</Label>
                <Input
                  value={formData.primaryLastName}
                  onChange={(e) => handleChange("primaryLastName", e.target.value)}
                  className="col-span-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  disabled={mode === "edit"}
                  placeholder="Enter Last Name"
                />
              </div>
              <div className="w-full max-w-sm">
                <Label className="pb-2">Email</Label>
                <Input
                  type="email"
                  value={formData.primaryEmail}
                  onChange={(e) => handleChange("primaryEmail", e.target.value)}
                  className="col-span-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  disabled={mode === "edit"}
                  placeholder="Enter Email Address"
                />
              </div>
              <div className="w-full max-w-sm">
                <Label className="pb-2">Phone number</Label>
                <Input
                  placeholder="+91 9876543210"
                  value={formData.primaryPhone}
                  onChange={(e) => handleChange("primaryPhone", e.target.value)}
                  className="col-span-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  disabled={mode === "edit"}

                />
              </div>
            </div>
            <hr></hr>
            {/* Billing Contact */}
            <h3 className="font-semibold">Billing Contact</h3>
            <div>
              <label className="flex items-center space-x-2 text-sm font-normal">
                <input
                  type="checkbox"
                  checked={formData.sameAsPrimary || false}
                  onChange={(e) => {
                    const checked = e.target.checked;
                    handleChange("sameAsPrimary", checked);

                    if (checked) {
                      handleChange("billingFirstName", formData.primaryFirstName);
                      handleChange("billingLastName", formData.primaryLastName);
                      handleChange("billingEmail", formData.primaryEmail);
                      handleChange("billingPhone", formData.primaryPhone);
                    } else {
                      handleChange("billingFirstName", "");
                      handleChange("billingLastName", "");
                      handleChange("billingEmail", "");
                      handleChange("billingPhone", "");
                    }
                  }}
                />
                <span>Same as Primary Contact</span>
              </label>
            </div>
            <div className="flex gap-6">

              <div className="w-full max-w-sm">
                <Label className="pb-2">First name</Label>
                <Input
                  value={formData.billingFirstName}
                  onChange={(e) => handleChange("billingFirstName", e.target.value)}
                  className="col-span-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter First Name"
                />
              </div>
              <div className="w-full max-w-sm">
                <Label className="pb-2">Last name</Label>
                <Input
                  value={formData.billingLastName}
                  onChange={(e) => handleChange("billingLastName", e.target.value)}
                  className="col-span-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter Last Name"
                />
              </div>
              <div className="w-full max-w-sm">
                <Label className="pb-2">Email</Label>
                <Input
                  type="email"
                  value={formData.billingEmail}
                  onChange={(e) => handleChange("billingEmail", e.target.value)}
                  className="col-span-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter Email Address"
                />
              </div>
              <div className="w-full max-w-sm">
                <Label className="pb-2">Phone number</Label>
                <Input
                  placeholder="+91 9876543210"
                  value={formData.billingPhone}
                  onChange={(e) => handleChange("billingPhone", e.target.value)}
                  className="col-span-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            {/* <div className="flex gap-6">

              <div className="w-full max-w-sm">
                <Label className="mb-1">Plan</Label>
                <Select
                  value={formData.plan_id ? formData.plan_id.toString() : ""}
                  onValueChange={(val) => handlePlanChange(Number(val))}
                >
                  <SelectTrigger>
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

              <div className="w-full max-w-sm">
                <Label className="mb-1">Billing Cycle</Label>
                {billingCycles.length > 0 && (
                  <Select
                    value={formData.billingCycle || ""}
                    onValueChange={(val) => handleCycleChange(val)}
                  >
                    <SelectTrigger>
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

              <div className="w-full max-w-sm">
                <Label className="pb-2">Start Date</Label>
                <Input
                  type="date"
                  value={formData.startDate || ""}
                  onChange={(e) => handleStartDateChange(e.target.value)}
                  className="col-span-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="w-full max-w-sm">
                <Label className="pb-2">End Date</Label>
                <Input
                  type="date"
                  value={formData.endDate || ""}
                  readOnly
                  className="col-span-3 border border-gray-300 rounded-md bg-gray-100"
                />
              </div>
              <div className="w-full max-w-sm">
                <Label className="pb-2">Price</Label>
                <Input
                type="number"
                  value={formData.price || ""}
                  // readOnly
                  onChange={(e) => handleChange("price", Number(e.target.value))}
                  className="border border-gray-300 rounded-md"
                  placeholder="Enter Price "
                />
              </div>
            </div> */}
{/* 
            <div className="flex gap-6 mt-4">
              <div className="w-full max-w-sm">
                <Label className="mb-1">Auto Renewal</Label>
                <Select
                  value={formData.autoRenewal?.toString() || "false"}
                  onValueChange={(val) => handleChange("autoRenewal", val === "true")}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select option" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="true">Yes</SelectItem>
                    <SelectItem value="false">No</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="w-full max-w-sm">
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
              </div>
             <div className="w-full max-w-sm">
                <Label className="mb-1">Payment Method</Label>
                <Select
                  value={formData.paymentMethodId?.toString() || ""}
                  onValueChange={(val) => handleChange("paymentMethodId", Number(val))}
                >
                  <SelectTrigger>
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

            </div> */}

          </div>
        </div>

        {/* Footer stays fixed at bottom */}
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={loading}>
            {loading ? "Saving..." : mode === "edit" ? "Update Customer" : "Save Customer"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>

  );
}
