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
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/app/(common)/(components)/(models)/select";
import { Input } from "@/app/(common)/(components)/(models)/input";
import { Label } from "@/app/(common)/(components)/(models)/label";
import {
  createPlan,
  updatePlan,
  getPlanDetails,
  fetchSubscriptionTypes,
  fetchProduct,
} from "../API/plansAPI";

interface PlanModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  editPlanId?: number;
  onSuccess?: () => void;
}

export default function PlanModal({
  open,
  onOpenChange,
  editPlanId,
  onSuccess,
}: PlanModalProps) {
  const [loading, setLoading] = useState(false);
  const [planFormData, setPlanFormData] = useState({
    name: "",
    description: "",
    billingCycle: "monthly",
    price: "",
    subscriptionType: "",
    product_id: "",
    isTrial: false,
    trialPeriod: "",
    trialPeriodCount: "",
  });

  const [subscriptionTypes, setSubscriptionTypes] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);

  // 🔹 Load product list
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

  // 🔹 Fetch plan details for edit mode + subscription types
  useEffect(() => {
    const fetchDetails = async () => {
      if (editPlanId && open) {
        setLoading(true);
        try {
          const data = await getPlanDetails(editPlanId);
          setPlanFormData({
            name: data.plan_name || "",
            description: data.description || "",
            billingCycle: data.billings?.[0]?.billing_cycle || "monthly",
            price: data.billings?.[0]?.price?.toString() || "",
            subscriptionType:
              data.billings?.[0]?.subscriptionType?.type_id?.toString() || "",
            product_id: data.product?.productId?.toString() || "",
            isTrial: data.isTrial || false,
            trialPeriod: data.trial_period || "",
            trialPeriodCount: data.trial_period_count?.toString() || "",
          });
        } catch (err) {
          console.error("Error fetching plan details:", err);
        } finally {
          setLoading(false);
        }
      } else {
        // reset form when adding a new plan
        setPlanFormData({
          name: "",
          description: "",
          billingCycle: "monthly",
          price: "",
          subscriptionType: "",
          product_id: "",
          isTrial: false,
          trialPeriod: "",
          trialPeriodCount: "",
        });
      }

      try {
        const types = await fetchSubscriptionTypes();
        setSubscriptionTypes(types);
      } catch (err) {
        console.error("Error loading subscription types:", err);
      }
    };

    fetchDetails();
  }, [editPlanId, open]);

  // 🔹 Save Plan (Create / Update)
  const handleSave = async () => {
    try {
      const payload = {
        plan_name: planFormData.name,
        description: planFormData.description,
        billing_cycle: planFormData.billingCycle,
        price: Number(planFormData.price),
        subscription_type: planFormData.subscriptionType,
        product_id: Number(planFormData.product_id),
        set_trial: planFormData.isTrial,
        trial_period: planFormData.trialPeriod,
        trial_period_count: planFormData.trialPeriodCount
          ? Number(planFormData.trialPeriodCount)
          : null,
      };

      if (editPlanId) {
        await updatePlan({ plan_id: editPlanId, ...payload });
      } else {
        await createPlan(payload);
      }

      if (onSuccess) onSuccess();
      onOpenChange(false);

      // Reset form
      setPlanFormData({
        name: "",
        description: "",
        billingCycle: "monthly",
        price: "",
        subscriptionType: "",
        product_id: "",
        isTrial: false,
        trialPeriod: "",
        trialPeriodCount: "",
      });
    } catch (err) {
      console.error("Save plan error:", err);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[90vw] sm:max-w-[800px] w-full h-auto max-h-[90vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>{editPlanId ? "Edit Plan" : "Add New Plan"}</DialogTitle>
          <DialogDescription>
            {editPlanId
              ? "Update the plan details below."
              : "Create a new plan and assign details below."}
          </DialogDescription>
        </DialogHeader>

        {loading ? (
          <p className="text-center py-6">Loading plan details...</p>
        ) : (
          <>
            <div className="grid gap-4 py-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
              {/* Product */}
              <div className="flex flex-col">
                <Label htmlFor="product" className="mb-2">
                  Product
                </Label>
                <Select
                  value={planFormData.product_id || ""}
                  onValueChange={(value) =>
                    setPlanFormData({ ...planFormData, product_id: value })
                  }
                >
                  <SelectTrigger className="h-9 border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500">
                    <SelectValue placeholder="Select Product" />
                  </SelectTrigger>
                  <SelectContent>
                    {products.length > 0 ? (
                      products.map((prod) => (
                        <SelectItem
                          key={prod.productId}
                          value={String(prod.productId)}
                        >
                          {prod.name}
                        </SelectItem>
                      ))
                    ) : (
                      <div className="p-2 text-gray-500 text-sm">
                        No products found
                      </div>
                    )}
                  </SelectContent>
                </Select>
              </div>

              {/* Name */}
              <div className="flex flex-col">
                <Label htmlFor="plan-name" className="mb-2">
                  Name
                </Label>
                <Input
                  id="plan-name"
                  value={planFormData.name}
                  onChange={(e) =>
                    setPlanFormData({ ...planFormData, name: e.target.value })
                  }
                  className="border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter Plan Name"
                />
              </div>

              {/* Description */}
              <div className="flex flex-col">
                <Label htmlFor="plan-desc" className="mb-2">
                  Description
                </Label>
                <Input
                  id="plan-desc"
                  value={planFormData.description}
                  onChange={(e) =>
                    setPlanFormData({
                      ...planFormData,
                      description: e.target.value,
                    })
                  }
                  className="border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter Description"
                />
              </div>

              {/* Billing Cycle */}
              <div className="flex flex-col">
                <Label htmlFor="plan-billing" className="mb-2">
                  Billing Cycle
                </Label>
                <Select
                  value={planFormData.billingCycle}
                  onValueChange={(value) =>
                    setPlanFormData({ ...planFormData, billingCycle: value })
                  }
                >
                  <SelectTrigger className="h-9 border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500">
                    <SelectValue placeholder="Select billing cycle" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="monthly">Monthly</SelectItem>
                    <SelectItem value="quarterly">Quarterly</SelectItem>
                    <SelectItem value="yearly">Yearly</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Price */}
              <div className="flex flex-col">
                <Label htmlFor="plan-price" className="mb-2">
                  Price
                </Label>
                <Input
                  id="plan-price"
                  type="number"
                  value={planFormData.price}
                  onChange={(e) =>
                    setPlanFormData({ ...planFormData, price: e.target.value })
                  }
                  className="border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter Price"
                />
              </div>

              {/* Subscription Type */}
              <div className="flex flex-col">
                <Label htmlFor="plan-type" className="mb-2">
                  Subscription Type
                </Label>
                <Select
                  value={planFormData.subscriptionType || ""}
                  onValueChange={(value) =>
                    setPlanFormData({ ...planFormData, subscriptionType: value })
                  }
                >
                  <SelectTrigger className="h-9 border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    {subscriptionTypes.length > 0 ? (
                      subscriptionTypes.map((type) => (
                        <SelectItem
                          key={type.type_id}
                          value={String(type.type_id)}
                        >
                          {type.type_name}
                        </SelectItem>
                      ))
                    ) : (
                      <div className="p-2 text-gray-500 text-sm">
                        No subscription types
                      </div>
                    )}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <hr className="border-t border-gray-300 my-3" />

            {/* 🔹 Trial Section */}
            <h3 className="text-lg font-semibold mb-2">Trial Details</h3>
            <div className="flex items-center gap-2 mb-4">
              <input
                id="trial"
                type="checkbox"
                checked={planFormData.isTrial}
                onChange={(e) =>
                  setPlanFormData({ ...planFormData, isTrial: e.target.checked })
                }
              />
              <Label htmlFor="trial">Enable Trial Period</Label>
            </div>

            {planFormData.isTrial && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full">
                {/* Trial Unit */}
                <div className="flex flex-col">
                  <Label htmlFor="trial-period" className="mb-1">
                    Trial Period Unit
                  </Label>
                  <Select
                    value={planFormData.trialPeriod || ""}
                    onValueChange={(value) =>
                      setPlanFormData({ ...planFormData, trialPeriod: value })
                    }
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
                {planFormData.trialPeriod && (
                  <div className="flex flex-col">
                    <Label htmlFor="trial-period-count" className="mb-1">
                      Count
                    </Label>
                    <Input
                      id="trial-period-count"
                      type="number"
                      min={1}
                      placeholder="Enter number"
                      value={planFormData.trialPeriodCount || ""}
                      onChange={(e) =>
                        setPlanFormData({
                          ...planFormData,
                          trialPeriodCount: e.target.value,
                        })
                      }
                      className="border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 mt-1"
                    />
                  </div>
                )}
              </div>
            )}
          </>
        )}

        <DialogFooter className="mt-6">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={loading}>
            {editPlanId ? "Update Plan" : "Save Plan"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
