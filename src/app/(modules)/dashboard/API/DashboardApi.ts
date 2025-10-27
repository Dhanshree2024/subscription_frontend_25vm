import client from "../../pricing/API/client";
import { toast } from "sonner";

export const fetchDashboardCounts = async () => {
  try {
    const response = await client.get("/subscriptions/dashboard-counts");
    return response?.data || {};
  } catch (error) {
    console.error("Error fetching dashboard counts:", error);
    toast.error("Failed to fetch dashboard data.");
    return {};
  }
};