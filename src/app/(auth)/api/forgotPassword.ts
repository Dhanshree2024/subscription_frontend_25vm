import axios from "axios";
import Cookies from "js-cookie";
import { encrypt } from "../encryption";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export const sendOtp = async (email: string) => {
  try {
    const response = await axios.post(`${API_URL}/auth/forgot-password`, { email });
    return response.data;
  } catch (error: any) {
    throw error.response?.data?.message || "An error occurred while sending the OTP.";
  }
};

export const verifyOtp = async (otpCode: string, userId: number) => {
  try {
    const response = await axios.post(`${API_URL}/auth/verify-forgotpassword-otp`, {
      otp: otpCode,
      userId,
    });
    console.log("res data", response.data)
    return response.data;
  } catch (error: any) {
    throw error.response?.data?.message || "An error occurred during OTP verification.";
  }
};

export const resetPassword = async (newPassword: string, userId: number) => {
  try {
    const response = await axios.post(`${API_URL}/auth/reset-password`, {
      newPassword,
      userId,
    });

    console.log("RESET PASSWORD RESPONSE", response)
    if (response.status === 200) {

      localStorage.removeItem("fp_email");
      localStorage.removeItem("fp_userId");

      const data = response.data;
      
      Cookies.set("jwtToken", data.jwt_token, { path: "/" });
      Cookies.set("jwt_refresh_token", data.jwt_refresh_token, { path: "/" });
      Cookies.set("x-organization-schema", encrypt(data.organization_schema_name), { path: "/" });
      Cookies.set("system_user_id", encrypt(data.user_id.toString()), { path: "/" });
      Cookies.set("organization_id", encrypt(data.organization_id.toString()), { path: "/" });
      Cookies.set("role_id", encrypt(data.role_id.toString()), { path: "/" });
      Cookies.set("main_user_id", encrypt(data.main_user_id.toString()), { path: "/" });

      if (data.profile_image) {
        Cookies.set("profile_image", encrypt(data.profile_image.toString()), { path: "/" });
      }


      // Set permissions in localStorage
      if (data.permissions) {
        localStorage.setItem("permissions", encrypt(JSON.stringify(data.permissions)));
      } else {
        localStorage.setItem("permissions", '');
      }
    }

    return response.data;
  } catch (error: any) {
    throw error.response?.data?.message || "Failed to reset password. Please try again.";
  }
};

export const resendOtp = async (userId: number) => {
  try {
    const response = await axios.post(`${API_URL}/organization/resend-otp`, {
      userId,
      required_for: "Password Reset",
    });
    return response.data;
  } catch (error: any) {
    throw error.response?.data?.message || "Failed to resend OTP. Please try again.";
  }
};
