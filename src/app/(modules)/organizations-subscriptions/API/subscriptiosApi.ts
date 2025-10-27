import client from "../../pricing/API/client";
import { toast } from "sonner";

export const fetchTrialLiveSubscriptions  = async (
  page: number,
  limit: number,
  search: string,
  status: "All" | "Active" | "Inactive"
) => {
  try {
    console.log("status2222:",status);
    const response = await client.get("/subscriptions/trial-live-subscriptions", {
      params: { page, limit, search, status },
    });
    return response?.data || { data: [], total: 0 };
  } catch (error) {
    toast.error("Error fetching features.");
    return { data: [], total: 0 };
  }
};

export const fetchTrialSubscriptions = async (
  page: number,
  limit: number,
  search: string,
  status: "All" | "Active" | "Inactive"
) => {
  try {
    const response = await client.post(
      `/subscriptions/trial-subscriptions?page=${page}&limit=${limit}&search=${search}&status=${status}`
    );
    return response?.data || { trial: [], total: 0 };
  } catch (error) {
    toast.error("Error fetching trial subscriptions.");
    return { trial: [], total: 0 };
  }
};


export const fetchLiveSubscriptions = async (
  page: number,
  limit: number,
  search: string,
  status: "All" | "Active" | "Inactive"
) => {
  try {
    console.log("Fetching trial subscriptions with status:", status);

    const response = await client.post(
      `/subscriptions/live-subscriptions?page=${page}&limit=${limit}&search=${search}&status=${status}`
    );
    // Response should have { success, data, total }
    return response?.data || { data: [], total: 0 };
  } catch (error) {
    toast.error("Error fetching trial subscriptions.");
    return { data: [], total: 0 };
  }
};

export const deleteSubscription = async (subscriptionId: number) => {
  try {
    const response = await client.post(`/subscriptions/delete/${subscriptionId}`);
    if (response.data.success) {
      toast.success(response.data.message);
      return true;
    } else {
      toast.error(response.data.message || "Failed to delete subscription.");
      return false;
    }
  } catch (error) {
    toast.error("Error deleting subscription.");
    return false;
  }
};

export const getOverridesByOrganisation = async (organisationId: number) => {
  try {
    const response = await client.post(`/subscriptions/override-by-organisation`, {
      organisation_id: organisationId,
    });

    if (response?.data?.success) {
      return response.data.data;
    } else {
      toast.error(response?.data?.message || "Failed to fetch overrides");
      return [];
    }
  } catch (error: any) {
    toast.error(error?.response?.data?.message || "Error fetching overrides");
    return [];
  }
};

export const updateOverrides = async (
  orgId: number,
  updates: {
    override_id?: number;
    feature_id: number;
    plan_id: number;
    mapping_id?: number;
    override_value: string;
    default_value?: string;
  }[]
) => {
  try {
    const response = await client.post(`/subscriptions/update-overrides`, {
      org_id: orgId,
      updates,
    });

    if (response?.data?.statusCode === 200) {
      toast.success("Overrides saved successfully");
      return response.data.data;
    } else {
      toast.error(response?.data?.message || "Failed to update overrides");
      return null;
    }
  } catch (error: any) {
    toast.error(error?.response?.data?.message || "Error updating overrides");
    return null;
  }
};

export const fetchAllRenewals  = async (
  page: number,
  limit: number,
  search: string,
  status: "All" | "Active" | "Inactive",
   filters?: {
    renewalStatus?: string;
    quoteStatus?: string;
    startDate?: string;
    endDate?: string;
    plan?: string;
  }
) => {
  try {
    console.log("status2222:",status);
    const response = await client.get("/subscriptions/get-all-renewals", {
      params: { page, limit, search, status, ...filters  },
    });
    return response?.data || { data: [], total: 0 };
  } catch (error) {
    toast.error("Error fetching features.");
    return { data: [], total: 0 };
  }
};

export const toggleLoginAccess = async (subscriptionId: number) => {
  try {
    const response = await client.post(`/subscriptions/toggle-login/${subscriptionId}`);
    if (response.data.success) {
      toast.success(response.data.message);
      return response.data.data; // return updated subscription
    } else {
      toast.error(response.data.message || "Failed to toggle login access.");
      return null;
    }
  } catch (error) {
    toast.error("Error toggling login access.");
    return null;
  }
};

export const getAllRenewalStatuses = async (): Promise<{ id: number; name: string }[]> => {
  try {
    const response = await client.get("/subscriptions/get-all-status"); // Backend route
    // Map data if needed, assuming backend returns: { success, message, data: [...] }
    return response?.data?.data || [];
  } catch (error) {
    console.error("Error fetching renewal statuses:", error);
    toast.error("Error fetching renewal statuses.");
    return [];
  }
};