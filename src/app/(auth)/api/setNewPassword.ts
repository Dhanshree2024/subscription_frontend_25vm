
import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

interface SetNewPasswordPayload {
  userId: number;
  oldPassword:string;
  newPassword: string;
  confirmPassword: string;
}

interface SetNewPasswordResponse {
  status: number;
  message: string;
  jwt_token:string;
  jwt_refresh_token:string;
  organization_schema_name:string;
  organization_id: string;
  user_id:string;
  role_id:string;
  main_user_id:string;
  permissions:string;
  plan_id: number; 
  data?: any;
}

/**
 * Validate the reset password link or OTP
 */
export const validateResetLink = async (
  userId: number
): Promise<{ valid: boolean; message?: string }> => {
  try {
    
    const response = await axios.get(`${API_URL}/auth/validate-reset-link`, {
      params: { userId },
    });

    if (response.status === 200 && response.data?.valid) {
      return { valid: true };
    } else {
      return {
        valid: false,
        message: response.data?.message || "Invalid or expired link",
      };
    }
  } catch (error: any) {
    return {
      valid: false,
      message:
        error.response?.data?.message ||
        "Failed to validate reset link. Please try again.",
    };
  }
};

/**
 * Validates password form inputs before sending to server
 */
export const validateSetPasswordInput = ({

  newPassword,
  confirmPassword,
}: Omit<SetNewPasswordPayload, "userId">): string | null => {
  if (!newPassword.trim()) return "New password is required.";
  if (!confirmPassword.trim()) return "Confirm password is required.";
  if (newPassword !== confirmPassword) return "Passwords do not match.";
  if (newPassword.length < 6) return "Password must be at least 6 characters.";
  return null;
};

/**
 * Set a new password for the user
 */
export const setNewPassword = async ({
  userId,
  oldPassword,
  newPassword,
  
}: SetNewPasswordPayload): Promise<SetNewPasswordResponse> => {
  try {
    const response = await axios.post(`${API_URL}/auth/reset-password`, {
       userId,
       oldPassword,
       newPassword,
       
    });

    return response.data;
  } catch (error: any) {
    if (error.response?.data?.message) {
      throw new Error(error.response.data.message);
    }
    throw new Error("Failed to set new password.");
  }
};
