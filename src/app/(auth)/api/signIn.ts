import axios from "axios";
import { decrypt, encrypt } from "../encryption";
import Cookies from "js-cookie";
const API_URL = process.env.NEXT_PUBLIC_API_URL;
import { toast } from "sonner";

export const loginUser = async (
  email: string,
  password: string
): Promise<{ redirect?: string; error?: string }> => {
  try {
    const apiUrl = `${API_URL}/auth/login`;

    const response = await axios.post(apiUrl, {
      email: email.trim(),
      password: password.trim(),
    }, { withCredentials: true }); // <-- important

    if (response.status === 200) {
      const data = response.data.data;

      if (data.status === 440 && data?.redirect) {
        return { redirect: data.redirect }; // --> frontend will redirect
      }
      const { role, user_id, passwordSet, role_id, main_user_id, profile_image, permissions } = data;

      if (role?.is_compulsary === true) {
        return { redirect: `/authentication/userauthentication/userauth-cover?userId=${user_id}` };
      }

      if (!passwordSet) {
        return { redirect: `/set-new-password?userId=${user_id}` };
      }

      // Frontend-accessible info only
      // Cookies.set("role_id", encrypt(role_id.toString()), { path: "/" });

      if (profile_image) {
        Cookies.set("profile_image", encrypt(profile_image.toString()), { path: "/" });
      }

      if (permissions) {
        localStorage.setItem("permissions", encrypt(JSON.stringify(permissions)));
      } else {
        localStorage.setItem("permissions", "null");
      }

      return { redirect: "/dashboard" };
    }

    return { error: response.data.message || "Invalid credentials" };
  } catch (error: any) {
    // return {
    //   error: error.response?.data?.message || "An error occurred. Please try again.",
    // };
    const status = error.response?.status;
    const data = error.response?.data;
  
    // 🔥 Subscription expired handling
    if (status === 440 && data?.data?.redirect) {
      return { redirect: `${data.data.redirect}?subId=${data.data.subscription_id}&orgId=${data.data.organization_id}` };
    }
  
    return {
      error: data?.message || "An error occurred. Please try again.",
    };
  }
};

export const handleLogout = async () => {
  try {
    const path = `${process.env.NEXT_PUBLIC_API_URL}/auth/logout`;
    const response = await axios.post(
      path,
      {},
      {
        withCredentials: true,
        headers: {
          "X-API-KEY": "Asset@2024",
        },
      }
    );

    if (response.status === 200) {
      // Clear only sensitive/session cookies
      Cookies.remove("jwtToken");
      Cookies.remove("jwt_refresh_token");
      Cookies.remove("x-organization-schema");
      Cookies.remove("system_user_id");
      Cookies.remove("organization_id");
      Cookies.remove("main_user_id");
      Cookies.remove("role_id");
      Cookies.remove("profile_image");

      // Keep remember_email and remember_password cookies

      // Clear storages
      localStorage.removeItem("permissions");
      sessionStorage.clear();

      // Redirect to login
      window.location.href = "/sign-in";
    } else {
      console.error("Failed to log out");
    }
  } catch (error) {
    console.error("Error during logout:", error);
  }
};


export const handleLogoutAll = async () => {
  try {
    const path = `${process.env.NEXT_PUBLIC_API_URL}/auth/logout-all`;
    const response = await axios.post(path, {}, {
      withCredentials: true,
      headers: { "X-API-KEY": "Asset@2024" }
    });

    if (response.status === 200) {
      // Clear local cookies and storage same as logout
      Cookies.remove("jwtToken");
      Cookies.remove("jwt_refresh_token");
      Cookies.remove("x-organization-schema");
      Cookies.remove("system_user_id");
      Cookies.remove("organization_id");
      Cookies.remove("main_user_id");
      Cookies.remove("role_id");
      Cookies.remove("profile_image");
      Cookies.remove("permissions");
      sessionStorage.clear();

      window.location.href = "/auth/sign-in";
    } else {
      console.error("Failed to log out all sessions");
    }
  } catch (error) {
    console.error("Error during logout-all:", error);
  }
};


// Frontend: call logout-all API with userId in body
export const handleLogoutAllByUserId = async (userId: number) => {
  
  console.log("userId", userId);
  
  if (!userId) {
    console.error("userId id not get yet!")
  }
  
  try {
    
    const path = `${process.env.NEXT_PUBLIC_API_URL}/auth/logout-all-by-id`;
    
    const response = await axios.post(
      path,
      { userId }, // <-- send userId in body
      {
        withCredentials: true,
        headers: { "X-API-KEY": "Asset@2024" },
      }
    );

    if (response.status === 200) {
      
      console.log(`All sessions logged out for user ${userId}`);

      // If current logged-in user matches, clear cookies/storage and redirect
      const currentUserIdEncrypted = Cookies.get("system_user_id");
      if (currentUserIdEncrypted && Number(decrypt(currentUserIdEncrypted)) === userId) {
        const cookiesToClear = [
          "jwtToken",
          "jwt_refresh_token",
          "x-organization-schema",
          "system_user_id",
          "organization_id",
          "main_user_id",
          "role_id",
          "profile_image",
          "permissions",
          "session_id",
        ];
        cookiesToClear.forEach((c) => Cookies.remove(c));
        sessionStorage.clear();
        window.location.href = "/auth/sign-in";
      }
    } else {
      console.error("Failed to log out all sessions");
    }
  } catch (error) {
    console.error("Error during logout-all by user:", error);
  }
};


export const fetchLoggedInUserProfile = async () => {
  try {
    const path = `${process.env.NEXT_PUBLIC_API_URL}/subscriptions/fetch-single-user-profile`;

    // Since backend determines the user, no need to send user_id
    const response = await axios.post(path, {}, {
      withCredentials: true, // send cookies automatically
      headers: { "X-API-KEY": "Asset@2024" },
    });

    if (response.status === 200 && response.data?.success) {
      console.log("Logged-in user profile:", response.data.data);
      return response.data.data; // return profile object
    } else {
      console.error("Failed to fetch user profile:", response.data?.message);
      return null;
    }
  } catch (error) {
    console.error("Error fetching logged-in user profile:", error);
    return null;
  }
};