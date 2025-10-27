// src/api/mappings.ts
import client from "./client";
import { toast } from "sonner";

export const fetchMapping = async (
  page: number,
  limit: number,
  search: string,
  status: "All" | "Active" | "Inactive",
   productId?: number | null,
  planId?: number | null
) => {
  try {
    const response = await client.get(
      "/subscriptions/fetch-all-plans-with-billing-and-features",
      {
        params: { page, limit, search, status,   productId: productId || undefined, // only include if set
          planId: planId || undefined, },
      }
    );
    return response?.data || { data: [], total: 0 };
  } catch (error) {
    console.error("Error fetching plan-feature mappings:", error);
    toast.error("Error fetching mappings.");
    return { data: [], total: 0 };
  }
};

export const getActiveFeatures = async (): Promise<{ id: number; name: string }[]> => {
  try {
    const response = await client.get("/subscriptions/active-features"); // backend route
    return response?.data?.data || [];
  } catch (error) {
    console.error("Error fetching active features:", error);
    toast.error("Error fetching active features.");
    return [];
  }
};

export const getActivePlans = async (): Promise<{ id: number; name: string }[]> => {
  try {
    const response = await client.get("/subscriptions/active-plans"); // backend route
    return response?.data?.data || [];
  } catch (error) {
    console.error("Error fetching active plans:", error);
    toast.error("Error fetching active plans.");
    return [];
  }
};

// Create mapping
export const createMapping = async (payload: any) => {
  try {
    const response = await client.post("/subscriptions/create-mapping", payload);
    toast.success("Mapping created successfully!");
    return response?.data?.data;
  } catch (error: any) {
    console.error("Error creating mapping:", error);
    toast.error(error?.response?.data?.message || "Error creating mapping.");
  }
};

// Get mapping details
export const getMappingDetails = async (id: number) => {
  try {
    const response = await client.post("/subscriptions/mapping-details", { mapping_id: id });
    return response?.data?.data;
  } catch (error: any) {
    console.error("Error fetching mapping details:", error);
    toast.error(error?.response?.data?.message || "Error fetching mapping details.");
  }
};

// Update mapping
export const updateMapping = async (payload: any) => {
  try {
    const response = await client.post("/subscriptions/update-mapping", payload);
    toast.success("Mapping updated successfully!");
    return response?.data?.data;
  } catch (error: any) {
    console.error("Error updating mapping:", error);
    toast.error(error?.response?.data?.message || "Error updating mapping.");
  }
};

// Delete mapping
export const deleteMapping = async (id: number) => {
  try {
    const response = await client.post(`/subscriptions/delete-mapping/${id}`);
    toast.success("Mapping deleted successfully!");
    return response?.data;
  } catch (error: any) {
    console.error("Error deleting mapping:", error);
    toast.error(error?.response?.data?.message || "Error deleting mapping.");
  }
};

export const getPlansWithProduct = async (productId: number): Promise<{ id: number; name: string }[]> => {
  try {
    const response = await client.post("/subscriptions/get-plans-by-product", { productId }); // POST with body
    return response?.data?.data || [];
  } catch (error) {
    console.error("Error fetching active plans:", error);
    toast.error("Error fetching active plans.");
    return [];
  }
};

export const getFeaturesWithProduct = async (productId: number): Promise<{ id: number; name: string }[]> => {
  try {
    const response = await client.post("/subscriptions/get-features-by-product", { productId }); // POST with body
    return response?.data?.data || [];
  } catch (error) {
    console.error("Error fetching active plans:", error);
    toast.error("Error fetching active plans.");
    return [];
  }
};