// src/api/features.ts
import client from "../../../../(modules)/pricing/API/client";
import { toast } from "sonner";

export const fetchAllPlanDetails = async () => {
  try {
    const response = await client.post("/organizational-profile/plans-with-features");
    return response?.data || { data: [], total: 0 };
  } catch {
    toast.error("Error fetching features.");
    return { data: [], total: 0 };
  }
};

export const submitPaymentDetails = async (payload: any) => {
  try {
    const response = await client.post("/subscriptions/create-payment", payload);
    return response?.data;
  } catch (error: any) {
    console.error("Error submitting payment:", error);
    toast.error(error?.response?.data?.message || "Failed to process payment.");
    return null;
  }
};
