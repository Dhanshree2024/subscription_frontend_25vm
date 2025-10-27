// src/api/plans.ts
import client from "./client";
import { toast } from "sonner";

export const fetchPlans = async (
  page: number,
  limit: number,
  search: string,
  status: "All" | "Active" | "Inactive",
  productId?: number | null
) => {
  try {
    // const response = await client.get("/subscriptions/fetch-all-plans-with-billing", {
    //   params: { page, limit, search, status },
    // });
    const params: any = { page, limit, search, status };
    if (productId) params.productId = productId; // add product filter

    const response = await client.get("/subscriptions/fetch-all-plans-with-billing", {
      params,
    });
    return response?.data || { data: [], total: 0 };
  } catch (error) {
    console.error("Error fetching plans:", error);
    toast.error("Error fetching plans.");
    return { data: [], total: 0 };
  }
};

// ✅ Create plan
export const createPlan = async (payload: any) => {
  try {
    const response = await client.post("/subscriptions/create-plan", payload);
    toast.success("Plan created successfully!");
    return response?.data;
  } catch (error) {
    console.error("Error creating plan:", error);
    toast.error("Error creating plan.");
  }
};

// ✅ Update plan (using POST instead of PUT)
export const updatePlan = async (payload: any) => {
  try {
    const response = await client.post("/subscriptions/update-plan", payload);
    toast.success("Plan updated successfully!");
    return response?.data;
  } catch (error) {
    console.error("Error updating plan:", error);
    toast.error("Error updating plan.");
  }
};

// ✅ Get plan details
export const getPlanDetails = async (id: number) => {
  try {
    const response = await client.post("/subscriptions/plan-details", {
      plan_id: id,
    });
    return response?.data?.data;
  } catch (error) {
    console.error("Error fetching plan details:", error);
    toast.error("Error fetching plan details.");
  }
};

// ✅ Delete plan (soft delete using POST instead of DELETE)
export const deletePlan = async (id: number) => {
  try {
    const response = await client.post(`/subscriptions/delete-plan/${id}`);
    toast.success("Plan deleted successfully!");
    return response?.data;
  } catch (error) {
    console.error("Error deleting plan:", error);
    toast.error("Error deleting plan.");
  }
};

export const getPlanAllDetails = async (id: number) => {
  try {
    const response = await client.get(`/organizational-profile/plan-with-all-details/${id}`);
    return response?.data?.data; // API already wraps result in { success, message, data }
  } catch (error) {
    console.error("Error fetching plan details:", error);
    toast.error("Error fetching plan details.");
    return null;
  }
};

// ✅ Create plan setting
export const createPlanSetting = async (payload: any) => {
  try {
    const response = await client.post("/subscriptions/create-plan-setting", payload);
    toast.success("Plan setting created successfully!");
    return response?.data;
  } catch (error) {
    console.error("Error creating plan setting:", error);
    toast.error("Error creating plan setting.");
  }
};

// ✅ Update plan setting
export const updatePlanSetting = async (payload: any) => {
  try {
    const response = await client.post("/subscriptions/upsert-plan-setting", payload);
    toast.success("Plan setting updated successfully!");
    return response?.data;
  } catch (error) {
    console.error("Error updating plan setting:", error);
    toast.error("Error updating plan setting.");
  }
};

// ✅ Get settings for a specific plan
export const getPlanSettings = async (planId: number) => {
  try {
    const response = await client.get(`/subscriptions/get-settings/${planId}`);
    return response?.data?.data;
  } catch (error) {
    console.error("Error fetching plan settings:", error);
    toast.error("Error fetching plan settings.");
  }
};

export const fetchSubscriptionTypes = async () => {
  try {
    const response = await client.get("/subscriptions/subscription-types");
    return response?.data?.data || []; // return only `data` array
  } catch (error) {
    console.error("Error fetching subscription types:", error);
    toast.error("Error fetching subscription types.");
    return [];
  }
};

export const fetchProduct = async () => {
  try {
    const response = await client.get("/subscriptions/get-all-products");
    return response?.data?.data || []; // return only `data` array
  } catch (error) {
    console.error("Error fetching subscription types:", error);
    toast.error("Error fetching subscription types.");
    return [];
  }
};