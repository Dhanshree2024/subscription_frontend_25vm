import client from "../../pricing/API/client";
import { toast } from "sonner";
import axios from 'axios';
const ASSET_API_URL = "http://localhost:8013";
const HRMS_API_URL = "http://localhost:8014";


export interface RegisterOrganizationPayload {
  // Company
  companyName: string;
  industryId: number | string;
  industryName?: string;
  productId?: number;

  // Primary Contact
  firstName: string;
  lastName: string;
  businessEmail: string;
  phoneNumber: string;

  // Billing Contact
  billingFirstName: string;
  billingLastName: string;
  billingEmail: string;
  billingPhone: string;
  planId?: number;
  billingCycle?: string;
  startDate?: string;
  endDate?: string;
  price?: string;
  sameAsPrimary?: boolean;

  
}

interface RegisterOrganizationResponse {
  statusCode: number;
  message?: string;
  data?: {
    organization_id: number;
    email_sent: boolean;
    email: string;
    userId:number;
    schema: string;
    subscriptionId: number;
  };
}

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

// export const fetchAllSubscriptions = async (
//   page: number,
//   limit: number,
//   search: string,
//   status: "All" | "Active" | "Inactive"
// ) => {
//   try {
//     const response = await client.get("/subscriptions/all-subscriptions", {
//       params: { page, limit, search, status },
//     });
//     return response?.data || { subscriptions: [], total: 0, success: false };
//   } catch (error) {
//     toast.error("Error fetching subscriptions.");
//     return { subscriptions: [], total: 0, success: false };
//   }
// };
export const fetchAllSubscriptions = async (
  page: number,
  limit: number,
  search: string,
  status?: "All" | "Active" | "Inactive"
) => {
  try {
    const response = await client.get("/subscriptions/get-all-organisations", {
      params: { page, limit, search, status },
    });

    // The backend now returns organizations in `data` with total, page, limit
    const { data, total } = response?.data || { data: [], total: 0 };

    return {
      subscriptions: data, // rename data to subscriptions for consistency with previous code
      total,
      success: true,
    };
  } catch (error) {
    toast.error("Error fetching subscriptions.");
    return { subscriptions: [], total: 0, success: false };
  }
}

// export async function registerCustomer(
//   payload: RegisterOrganizationPayload
// ): Promise<RegisterOrganizationResponse> {
//   try {
//     const response = await client.post<RegisterOrganizationResponse>(
//       `/subscriptions/create-customer/`,
//       payload
//     );

//     console.log("response create customer api", response.data);
//     return response.data;
//   } catch (error: any) {
//     throw new Error(
//       error.response?.data?.message || "Failed to register customer"
//     );
//   }
// }
// export async function registerCustomer(payload: any) {
//   try {
//     // Step 1: Create customer in billing
//     const billingRes = await client.post("/subscriptions/create-customer/", payload);

//     if (!billingRes.data.success) {
//       toast.error(billingRes.data.message || "Failed to register customer in billing.");
//       return { success: false, data: null };
//     }

//     toast.success(billingRes.data.message || "Customer registered in billing!");

//     // Step 2: Create organization in Asset
//     try {
//       const assetRes = await axios.post(
//         `${ASSET_API_URL}/organization/create`,
//         payload,
//         {
//           headers: { "X-API-KEY": "Asset@2024" },
//           withCredentials: true,
//         }
//       );

//       if (!assetRes.data.success) {
//         toast.error(assetRes.data.message || "Asset org creation failed.");
//         return { success: false, partial: "billingOnly", billing: billingRes.data };
//       }

//       toast.success("Organization created in Asset!");
//       return { success: true, billing: billingRes.data, asset: assetRes.data };

//     } catch (assetErr: any) {
//       console.error("Asset creation error:", assetErr);
//       toast.error(assetErr.response?.data?.message || "Asset org creation failed.");
//       return { success: false, partial: "billingOnly", billing: billingRes.data };
//     }
//   } catch (error: any) {
//     console.error("Billing creation error:", error);
//     toast.error(error.response?.data?.message || "Failed to register customer in billing.");
//     return { success: false, data: null };
//   }
// }

// export async function registerCustomer(payload: any) {
//   try {
//     const response = await client.post("/subscriptions/create-customer/", payload);

//     if (response.data.success) {
//       toast.success(response.data.message || "Customer registered in billing!");

      
     
//     } else {
//       toast.error(response.data.message || "Failed to register customer.");
//     }

//     console.log("response create customer api", response.data);
//     return response.data;
//   } catch (error: any) {
//     toast.error(error.response?.data?.message || "Failed to register customer");
//     return { success: false, data: null };
//   }
// }
/////////////
// export async function registerCustomer(
//   payload: RegisterOrganizationPayload
// ): Promise<RegisterOrganizationResponse> {
//   try {
//     // 1️⃣ Create org in Billing
//     const billingRes = await client.post("/subscriptions/create-customer", payload);

//     if (
//       !billingRes.data ||
//       (billingRes.data.statusCode && billingRes.data.statusCode >= 400)
//     ) {
//       throw new Error(
//         billingRes.data?.message || "Failed to create organization in Billing"
//       );
//     }

//     console.log("Billing response:", billingRes.data);

//     // 2️⃣ Fire-and-forget Asset org creation
//     const assetPayload = {
//       companyName: payload.companyName,
//       firstName: payload.firstName,
//       lastName: payload.lastName,
//       businessEmail: payload.businessEmail,
//       phoneNumber: payload.phoneNumber,
//       industryId: payload.industryId,
//     };
//     axios
//       .post(`${ASSET_API_URL}/organization/create-customer-organisation`, assetPayload, {
//         headers: { "X-API-KEY": "Asset@2024" },
//         withCredentials: true,
//       })
//       .then((res) => {
//         console.log(" Organization created in Asset backend:", res.data);

//         const assetUserId = res.data?.data?.userId;
//         if (assetUserId) {
//           localStorage.setItem("assetUserId", assetUserId.toString());
//           console.log("assetUserId stored:", assetUserId);
//         } else {
//           console.warn(" assetUserId not found in Asset response", res.data);
//         }
//       })
//       .catch((err) => {
//         console.error(
//           "❌ Failed to create organization in Asset backend:",
//           err?.response?.data?.message || err.message
//         );
//       });

//     //  Return Billing data only
//     return billingRes.data as RegisterOrganizationResponse;
//   } catch (error: any) {
//     console.error("❌ Error creating organization:", error);

//     // Explicit API error handling
//     if (error.response?.status >= 400) {
//       throw new Error(error.response?.data?.message || error.message);
//     }

//     // Fallback if something unexpected happens
//     return {
//       statusCode: 500,
//       message: error.message || "Unknown error creating organization",
//     };
//   }
// }
export async function registerCustomer(
  payload: RegisterOrganizationPayload
): Promise<RegisterOrganizationResponse> {
  try {
    // 1️⃣ Always create org in Billing
    const billingRes = await client.post("/subscriptions/create-customer", payload);

    if (!billingRes.data || (billingRes.data.statusCode && billingRes.data.statusCode >= 400)) {
      throw new Error(
        billingRes.data?.message || "Failed to create organization in Billing"
      );
    }

    console.log("Billing response:", billingRes.data);

    // 2️⃣ Prepare common payload for product org creation
    const commonPayload = {
      companyName: payload.companyName,
      firstName: payload.firstName,
      lastName: payload.lastName,
      businessEmail: payload.businessEmail,
      phoneNumber: payload.phoneNumber,
      industryId: payload.industryId,
      industryName: payload.industryName,
    };
   const productId = Number(payload.productId);

    // 3️⃣ Switch API based on productId
    // if (productId === 1) {
    //   // 🔹 Asset API
    //   axios.post(`${ASSET_API_URL}/organization/create-customer-organisation`, commonPayload, {
    //     headers: { "X-API-KEY": "Asset@2024" },
    //     withCredentials: true,
    //   })
    //   .then(res => {
    //     console.log("✅ Asset org created:", res.data);
    //     const assetUserId = res.data?.data?.userId;
    //     if (assetUserId) {
    //       localStorage.setItem("assetUserId", assetUserId.toString());
    //     }
    //   })
    //   .catch(err => {
    //     console.error("❌ Asset org creation failed:", err?.response?.data?.message || err.message);
    //   });

    // } else if (productId === 2) {
    //   // 🔹 HRMS API
    //   axios.post(`${HRMS_API_URL}/organization/create-customer-organisation-hrms`, commonPayload, {
    //     headers: { "X-API-KEY": "HRMS" },
    //     withCredentials: true,
    //   })
    //   .then(res => {
    //     console.log("✅ HRMS org created:", res.data);
    //     const hrmsUserId = res.data?.data?.userId;
    //     if (hrmsUserId) {
    //       localStorage.setItem("hrmsUserId", hrmsUserId.toString());
    //     }
    //   })
    //   .catch(err => {
    //     console.error("❌ HRMS org creation failed:", err?.response?.data?.message || err.message);
    //   });

    // } else {
    //   console.warn("⚠️ No API call for productId:", payload.productId);
    // }

    // 4️⃣ Return Billing data
    return billingRes.data as RegisterOrganizationResponse;

  } catch (error: any) {
    console.error("❌ Error creating organization:", error);

    if (error.response?.status >= 400) {
      throw new Error(error.response?.data?.message || error.message);
    }

    return {
      statusCode: 500,
      message: error.message || "Unknown error creating organization",
    };
  }
}

export async function getSubscriptionDetails(subscription_id: number) {
  try {
    const response = await client.post("/subscriptions/subscription-details", {
      subscription_id,
    });

    console.log("Fetched subscription details:", response.data);
    return response.data; // success, message, data
  } catch (error: any) {
    throw new Error(
      error.response?.data?.message || "Failed to fetch subscription details"
    );
  }
}

export async function getOrganisationDetails(organization_id: number) {
  try {
    const response = await client.post("/subscriptions/organization-details", {
      organization_id,
    });

    console.log("Fetched subscription details:", response.data);
    return response.data; // success, message, data
  } catch (error: any) {
    throw new Error(
      error.response?.data?.message || "Failed to fetch subscription details"
    );
  }
}

export const updateCustomer = async (data: any) => {
  try {
    const response = await client.post('/subscriptions/update-customer', data);
    if (response.data.success) {
      toast.success('Customer updated successfully');
    } else {
      toast.error('Failed to update customer');
    }
    return response.data;
  } catch (error: any) {
    toast.error(error.response?.data?.message || 'Error updating customer.');
    return { success: false, data: null };
  }
};
// active-payment-methods

export const getPaymentMethod = async (): Promise<{ id: number; name: string }[]> => {
  try {
    const response = await client.get("/subscriptions/active-payment-methods"); // backend route
    return response?.data?.data || [];
  } catch (error) {
    console.error("Error fetching active plans:", error);
    toast.error("Error fetching active plans.");
    return [];
  }
};


export const fetchAllUsersWithOrganization = async (
  page: number,
  limit: number,
  search: string,
  status: "All" | "Active" | "Inactive"
) => {
  try {
    const response = await client.get("/subscriptions/getAllUsersWithOrganization", {
      params: { page, limit, search, status },
    });

    // Map response structure to match frontend expectations
    return response?.data || { data: [], total: 0, success: false };
  } catch (error: any) {
    toast.error("Error fetching users.");
    console.error("fetchAllUsersWithOrganization error:", error);
    return { data: [], total: 0, success: false };
  }
};