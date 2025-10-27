// services/otpService.ts
import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

interface VerifyOTPResponse {
  statusCode: number;
  message:string;
  redirect?: string;
  error?: string;
}

export const verifyOTP = async (
  otpCode: string,
  userId: string | number
): Promise<VerifyOTPResponse> => {
  try {
    const response = await axios.post(`${API_URL}/organization/verify-otp`, {
      otp: otpCode,
      user_id: userId,
    });
    return response.data; // always return the backend payload
  } catch (error: any) {
    const data = error.response?.data;
    if (data?.statusCode === 200) {
      // treat this as success even though HTTP status was not 200
      return data;
    }
    throw new Error(data?.message || "OTP verification failed.");
  }
};


export const resendOTP = async (userId: string | number): Promise<any> => {
  try {
    const response = await axios.post(`${API_URL}/organization/resend-otp`, {
      userId,
      required_for: "2Auth OTP Resend",
    });

    return response.data;
  } catch (error: any) {
    throw new Error(error.response?.data?.message || "OTP resend failed.");
  }
};

