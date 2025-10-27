import client from "../../pricing/API/client";
import { toast } from "sonner";

// Minimal version for dropdowns, selectors, etc.
export interface UserOption {
  id: string | number;
  name: string;
  department_id?:  number;
  role?: string | number;
}

// Full response from backend
export interface OrganizationUser {
  user_id: number;
  first_name: string;
  last_name: string | null;
  users_business_email: string | null;
  phone_number: string | null;
  department_id: number | null;
  designation_id: number | null;
  branch_id: number | null;
  is_active: boolean;
  profile_image: string | null;
  created_at: string;
  updated_at: string;
  user_role?: {
    role_id: number;
    role_name: string;
  };
   status?: "Active" | "Inactive";
   last_login: string;
  [key: string]: any;

}

export interface FetchUsersResult {
  allUsers: OrganizationUser[];
  filteredUsers: OrganizationUser[];
  userOptions: UserOption[]; // optional: for use in dropdowns
}


export interface AddUserPayload {
  firstName: string;
  middleName?: string;
  lastName: string;
  phoneNumber: string;
  emailAddress: string;
  branch: number; // assuming multi-select but backend wants one
  department: string;
  designation: string;
  role: string;
  isDepartmentHead?: boolean;
  address: {
    street: string;
    landmark: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
}


export const updateUser = async (payload: AddUserPayload) => {
  try {
    const response = await client.post(
      `/organizational-profile/update-user-management-data`,
      payload
    );
    return response.data;
  } catch (error: any) {
    console.error("Error updating user:", error);
    throw error.response?.data || { message: "An error occurred" };
  }
};


export async function addUser(payload: AddUserPayload) {
  const backendData = {
    first_name: payload.firstName,
    middle_name: payload.middleName,
    last_name: payload.lastName,
    phone_number: payload.phoneNumber,
    users_business_email: payload.emailAddress,
    role_id: payload.role,
    department_id: payload.department,
    designation_id: payload.designation,
    branch_id: payload.branch,
    street: payload.address.street,
    landmark: payload.address.landmark,
    city: payload.address.city,
    state: payload.address.state,
    zip: payload.address.postalCode,
    country: payload.address.country,
  };

  try {
    const response = await client.post(
      `/organizational-profile/insert-new-user`,
      backendData
    );
    return response;
  } catch (error: any) {
    console.error("Add user error:", error);
    throw error;
  }
}

// export const fetchOrganizationUsers = async (
//   branchId: string | number | null = null,
//   departmentId: string | number | null = null
// ): Promise<FetchUsersResult> => {
//   console.log("IDs received:", branchId, departmentId);

//   try {
//     const response = await client.get(`/organizational-profile/fetchAllUsers`, {
//       params: {
//         ...(branchId && { branch_id: branchId }),
//         ...(departmentId && { department_id: departmentId }),
//       },
//     });

//     console.log("ALL USERS API RES", response);
//     const fetched = response?.data;

//     if (!fetched || !Array.isArray(fetched.data)) {
//       return { allUsers: [], filteredUsers: [], userOptions: [] };
//     }

//     const allUsers: OrganizationUser[] = fetched.data.map((user: any) => ({
//       ...user,
//       status: user.is_active && !user.is_deleted ? "Active" : "Inactive",
//     }));

//     const filteredUsers = departmentId
//       ? allUsers.filter((u) => u.department_id === departmentId)
//       : branchId
//       ? allUsers
//       : allUsers;

//     const userOptions: UserOption[] = allUsers.map((user) => ({
//       id: user.user_id,
//       name: user.last_name
//         ? `${user.first_name} ${user.last_name}`
//         : user.first_name,
//       department_id: user.department_id,
//       role: user.user_role?.role_name,
//     }));

//     return { allUsers, filteredUsers, userOptions };
//   } catch (error) {
//     console.error("Error fetching users:", error);
//     return { allUsers: [], filteredUsers: [], userOptions: [] };
//   }
// };


interface DeleteUsersResponse {
  status: number;
  message: string;
  data: {
    deleted: { user_id: number; message: string }[];
    failed: { user_id: number; message: string }[];
  };
}


export const deleteUsers = async (
  userIds: (string | number)[]
): Promise<DeleteUsersResponse> => {
  if (!userIds || userIds.length === 0) {
    throw new Error("No user IDs provided for deletion.");
  }

  const payload = { user_ids: userIds };

  const response = await client.post(
    `/organizational-profile/delete-user-management-data`,
    payload
  );

  return response.data.data;
};


export const resetPasswordByAdmin = async (userId: number): Promise<void> => {
  try {
    await client.post(`/organizational-profile/reset-password-by-admin`, null, {
      params: { userId },
    });
  } catch (error: any) {
    throw new Error(
      error?.response?.data?.message || "Failed to reset password by admin"
    );
  }
};


export const fetchSingleUserDetails = async (
  userId: number
): Promise<OrganizationUser | null> => {
  try {
    const response = await client.post(
      `/subscriptions/fetch-single-user-profile`,
      { user_id: userId }
    );

    console.log("user details res", response);
    return response.data?.data ?? null;
  } catch (error: any) {
    console.error("Error fetching user details:", error.message || error);
    return null;
  }
};



interface FetchUsersResult {
  data: any[];
  total: number;
  message?: string;
}

export const getAllUsers = async ({
  page = 1,
  limit = 10,
  search = "",
  status = "",
  branchId = null,
  departmentId = null,
}: {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
  branchId?: string | number | null;
  departmentId?: string | number | null;
}): Promise<FetchUsersResult> => {
  try {
    const response = await client.get(`/organizational-profile/get-all-users`, {
      params: {
        page,
        limit,
        ...(search && { search }),
        ...(status && { status }),
        ...(branchId && { branch_id: branchId }),
        ...(departmentId && { department_id: departmentId }),
      },
    });

    const result = response?.data;

    // ✅ If API returns list directly in `data`
    const users = result?.data || [];
    const total = result?.total || users.length || 0;

    // ✅ Map and clean user data for table
    const cleanedUsers = users.map((user: any) => ({
      userId: user.userId,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      status: user.is_active && !user.is_deleted ? "Active" : "Inactive",
      role: user.role || "User",
      department: user.user_department?.departmentName || "-",
      designation: user.user_designation?.designation_name || "-",
    }));

    return { data: cleanedUsers, total, message: result?.message };
  } catch (error) {
    console.error("❌ Error fetching users:", error);
    return { data: [], total: 0, message: "Failed to load users" };
  }
};

export interface RoleOption {
  value: number | string;
  label: string;
}

export const fetchAllInternalRoles = async (
  page: number = 1,
  limit: number = 100,
  search: string = ""
): Promise<RoleOption[]> => {
  try {
    const res = await client.get(`/organizational-profile/all-internal-roles-data`, {
      params: { page, limit, search },
    });

    // Map backend response to { value, label } format
    const data = res?.data?.data || [];
    return data.map((role: any) => ({
      value: role.roleId, // or the id field from your backend
      label: role.roleName, // or the name field from your backend
    }));
  } catch (error: any) {
    console.error("Failed to fetch roles:", error);
    return [];
  }
};
