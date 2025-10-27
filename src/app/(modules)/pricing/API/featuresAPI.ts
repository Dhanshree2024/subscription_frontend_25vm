// src/api/features.ts
import client from "./client";
import { toast } from "sonner";

export const fetchFeatures = async (
  page: number,
  limit: number,
  search: string,
  status: "All" | "Active" | "Inactive",
  productId?: number
) => {
  try {
    console.log("status2222:",status);
    const response = await client.get("/subscriptions/get-all-features", {
      params: { page, limit, search, status, productId},
    });
    return response?.data || { data: [], total: 0 };
  } catch (error) {
    toast.error("Error fetching features.");
    return { data: [], total: 0 };
  }
};


export const createFeature = async (payload: any) => {
  try {
    const response = await client.post("/subscriptions/create-feature", payload);
    toast.success("Feature created successfully!");
    return response?.data;
  } catch (error) {
    toast.error("Error creating feature.");
  }
};
export const updateFeature = async (id: number, payload: any) => {
  try {
    const response = await client.post(`/subscriptions/update-feature`, {
      feature_id: id,
      ...payload,
    });
    toast.success("Feature updated successfully!");
    return response?.data;
  } catch (error) {
    toast.error("Error updating feature.");
  }
};

// Fetch feature details
export const getFeatureDetails = async (id: number) => {
  try {
    const response = await client.post(`/subscriptions/feature-details`, { feature_id: id });
    return response?.data?.data;
  } catch (error) {
    toast.error("Error fetching feature details.");
  }
};

// Delete feature
export const deleteFeature = async (id: number) => {
  try {
    await client.post(`/subscriptions/delete-feature/${id}`);
    toast.success("Feature deleted successfully!");
  } catch (error) {
    toast.error("Error deleting feature.");
  }
};
