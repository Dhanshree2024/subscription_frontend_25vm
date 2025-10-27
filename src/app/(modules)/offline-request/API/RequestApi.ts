// src/api/plans.ts
import client from "../../pricing/API/client";
import { toast } from "sonner";
const ASSET_API_URL = "http://localhost:8013";
const HRMS_API_URL = "http://localhost:8014";
// export const fetchOfflineRequests = async (
//     page: number,
//     limit: number,
//     search: string,
//     status: "All" | "pending" | "approved" | "rejected"
//   ) => {
//     try {
//       const response = await client.get("/subscriptions/offline-requests", {
//         params: { page, limit, search, status },
//       });
  
//       // ✅ Return the array directly
//       return response?.data?.data || []; 
//     } catch (error) {
//       toast.error("Error fetching offline payment requests.");
//       return [];
//     }
//   };
  export const fetchOfflineRequests = async (
  page: number,
  limit: number,
  search: string,
  status: "All" | "pending" | "approved" | "rejected"
) => {
  try {
    const response = await client.get("/subscriptions/offline-requests", {
      params: { page, limit, search, status },
    });

    const { data, total, page: currentPage, limit: pageLimit } = response.data;

    return {
      data: data || [],
      total: total || 0,
      page: currentPage || 1,
      limit: pageLimit || 10,
    };
  } catch (error) {
    toast.error("Error fetching offline payment requests.");
    return {
      data: [],
      total: 0,
      page: 1,
      limit: 10,
    };
  }
};

  // Update request status (approve/reject)
export const updateRequestStatus = async (payload: {
    request_id: number;
    status: "approve" | "reject";
  }) => {
    try {
      const response = await client.post("/subscriptions/update-request-status", payload);
      toast.success(`Request ${payload.status}d successfully`);
      return response?.data;
    } catch (error: any) {
      toast.error(error.response?.data?.message || `Failed to ${payload.status} request`);
      throw error;
    }
  };

  export const fetchOrganizations = async () => {
    try {
      const response = await client.get("/subscriptions/all-organisations"); // <-- matches backend endpoint
      return response?.data || [];
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to fetch organizations");
      return [];
    }
  };
  // create-or-update

  // export const AddOrder = async (payload : any) => {
  //   try {
  //     const response = await client.post("/subscriptions/create-or-update", payload);
  //     toast.success(`Request ${payload.status}d successfully`);
  //     return response?.data;
  //   } catch (error: any) {
  //     toast.error(error.response?.data?.message || `Failed to ${payload.status} request`);
  //     throw error;
  //   }
  // };

export const AddOrder = async (payload: any) => {
  try {
    // 1️⃣ Create/update order
    const orderResponse = await client.post("/subscriptions/create-or-update", payload);
    toast.success(`Request ${payload.status}d successfully`);

    // 2️⃣ Extract organization & subscription details
       const backendData = orderResponse?.data?.data; // extract inner data
    const orgData = backendData?.organization;
    const subscriptionData = backendData?.subscription;
        toast.success(`Request backendData successfully:`, backendData);

    toast.success(`Request orgData successfully:`,orgData);
    toast.success(`Request subscriptionData successfully:`,subscriptionData);

    if (!orgData || !subscriptionData) {
      console.warn("Organization or subscription details missing in order response");
      return { order: orderResponse?.data };
    }

    const commonPayload = {
      companyName: orgData.companyName,
      firstName: orgData.firstName,
      lastName: orgData.lastName,
      businessEmail: orgData.businessEmail,
      phoneNumber: orgData.phoneNumber,
      industryId: orgData.industryId,
      industryName: orgData.industryName,
      org_billing_id: orgData.organizationId,
    };

    // ✅ Get productId from the response subscription
    const productId = Number(subscriptionData.productId);
    let productResponse: any = null;

    // 3️⃣ Call the correct product API
    if (productId === 1) {
      try {
        const res = await fetch(`${ASSET_API_URL}/organization/create-customer-organisation`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(commonPayload),
        });
        productResponse = await res.json();
        console.log("Asset org created:", productResponse);
        if (productResponse?.data?.userId) {
          localStorage.setItem("assetUserId", productResponse.data.userId.toString());
        }
      } catch (err: any) {
        console.error("Asset org creation failed:", err?.message || err);
      }
    } else if (productId === 2) {
      try {
        const res = await fetch(`${HRMS_API_URL}/organization/create-customer-organisation-hrms`, {
          method: "POST",
          headers: { 
            "Content-Type": "application/json",
            "X-API-KEY": "HRMS", // your custom header
          },
          body: JSON.stringify(commonPayload),
        });
        productResponse = await res.json();
        console.log("HRMS org created:", productResponse);
        if (productResponse?.data?.userId) {
          localStorage.setItem("hrmsUserId", productResponse.data.userId.toString());
        }
      } catch (err: any) {
        console.error("HRMS org creation failed:", err?.message || err);
      }
    } else {
      console.warn("No product API called for productId:", productId);
    }

    // 4️⃣ Return combined response
    return {
      order: orderResponse?.data,
      product: productResponse,
    };
  } catch (error: any) {
    toast.error(error.response?.data?.message || `Failed to ${payload.status} request`);
    throw error;
  }
};

export const fetchPlanFeatures = async (plan_id: number) => {
  try {
    const response = await client.post("/subscriptions/plan-features", { plan_id });
    if (response.data.success) {
      return response.data.data; // features array
    } else {
      toast.error(response.data.message || "Failed to fetch plan features");
      return [];
    }
  } catch (error: any) {
    toast.error(error.response?.data?.message || "Network error while fetching plan features");
    return [];
  }
};
