import axios from "axios";
import Cookies from "js-cookie";


const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  withCredentials: true,
  headers: {
    "X-API-KEY": "Asset@2024",
  },
});

// Response interceptor
api.interceptors.response.use(
  (response) => response, // pass through successful responses
  (error) => {
    if (error.response?.status === 401) {
      const redirectUrl = error.response.data?.redirectUrl || "/sign-in";

      // Clear frontend cookies and session storage for current user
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

      // Redirect user
      window.location.href = redirectUrl;
    }

    return Promise.reject(error);
  }
);

export default api;
