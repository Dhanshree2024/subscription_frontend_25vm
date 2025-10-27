// src/api/verifyOTP.ts (or otpService.ts)
import client from "@/app/(modules)/pricing/API/client";

interface OfflinePaymentResponse {
  success: boolean;
  message: string;
  data?: any;
}

export const sendOfflinePaymentRequest = async (
  userId: string | number
): Promise<OfflinePaymentResponse> => {
  try {
    const response = await client.post("/subscriptions/payment-request", {
      user_id: userId,
    });
    return response.data; // always return backend payload
  } catch (error: any) {
    const data = error.response?.data;
    if (data?.success) {
      // treat as success if backend returned success=true
      return data;
    }
    throw new Error(data?.message || "Offline payment request failed.");
  }
};

export const fetchPaymentModes = async () => {
  try {
    const response = await client.get("/subscriptions/payment-modes");
    return response.data; // return backend payload
  } catch (error: any) {
    const data = error.response?.data;
    if (data?.success) {
      return data; // treat as success if backend returned success=true
    }
    throw new Error(data?.message || "Failed to fetch payment modes.");
  }
};
