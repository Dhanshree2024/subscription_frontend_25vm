import axios from 'axios';
import { toast } from 'sonner';
import { encrypt,decrypt } from '../../../(auth)/encryption';
import Cookies from 'js-cookie';
export interface Role {
  id: string;
  name: string;
  description: string;
  markAsExternalRole: boolean;
  enableTwoFactorAuth: boolean;
  type: "system" | "custom";
  userCount: number;
  permissionCount:number;
  permissions: string[];
  color: string;
}

interface FetchRolesResponse {
  data: string[];
  total: number;
  currentPage: number;
  totalPages: number;
}

// ----- Update Role & Permissions -----
export const updateRoleAndPermission = async (
  roleData: Partial<Role> & { permissions: string[] }
): Promise<any> => {
  console.log("roleData", roleData);

  const url = new URL(window.location.href);
  const urlRoleId = url.searchParams.get("roleId");

  const encryptedRoleId = Cookies.get("role_id");
  const currentUserRoleId = encryptedRoleId
    ? parseInt(decrypt(encryptedRoleId))
    : null;

  console.log("cookies currentUserRoleId", currentUserRoleId);

  try {
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_API_URL}/organization-roles-permission/update-role-permissions`,
      roleData,
      {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
          "X-API-KEY": "Asset@2024",
        },
      }
    );

    if (response.status === 200) {
      const updatedPermissions = response.data.data?.permissions;

      if (updatedPermissions) {
        console.log("currentUserRoleId", currentUserRoleId, "urlRoleId", urlRoleId);

        if (parseInt(urlRoleId ?? "") === currentUserRoleId) {
          localStorage.setItem(
            "permissions",
            encrypt(JSON.stringify(updatedPermissions))
          );
          console.log("Self-role update ? localStorage refreshed");
        } else {
          console.log("Editing other role ? no localStorage update");
        }
      } else {
        console.warn("No updated permissions in response");
      }

      return response.data;
    } else {
      throw new Error("Failed to update role and permission data");
    }
  } catch (error) {
    console.error("Error updating role:", error);
    toast.error("Failed to update role");
    throw error;
  }
};

// ----- Save Role -----
export const saveRole = async (
  roleData: Omit<Role, "id" | "userCount" | "permissionCount" | "type" | "color">
): Promise<any> => {
  try {
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_API_URL}/organization-roles-permission/insert_organization_role_permission`,
      roleData,
      {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
          "X-API-KEY": "Asset@2024",
        },
      }
    );

    if (response.data.status === 200) {
      return response.data.data;
    } else {
      throw new Error("Failed to insert role and permission data");
    }
  } catch (error) {
    console.error("Error saving role:", error);
    toast.error("Failed to save role");
    throw error;
  }
};
export const fetchRoles = async (
  page = 1,
  limit = 10,
  searchQuery = ''
): Promise<FetchRolesResponse | []> => {
  const path = `${process.env.NEXT_PUBLIC_API_URL}/roles-permissions/getAll`;

  try {
    const response = await axios.get(path, {
      withCredentials: true,
      headers: { 'X-API-KEY': 'Asset@2024' },
      params: {
        page,
        limit,
        search: searchQuery,
      },
    });

        // console.log("role res",response)

    const { data, total, currentPage, totalPages } = response.data;

    console.log("data",data)
    return { data, total, currentPage, totalPages };
  } catch (error) {
    if (axios.isAxiosError(error)) {
      if (error.response) {
        toast.error(`Server Error: ${error.response.data.message}`);
      } else if (error.request) {
        console.error('No response received from the server');
        toast.error('An error occurred while fetching roles');
      } else {
        console.error('Error:', error.message);
        toast.error('An error occurred while fetching roles');
      }
    } else {
      console.error('Unknown error:', error);
      toast.error('An unknown error occurred while fetching roles');
    }

    return [];
  }
};



export interface RoleOption {
  value: string; // always string for consistency
  label: string;
}

export let roleOptions: RoleOption[] = [];

export const fetchRolesforDropdown = async (): Promise<void> => {
  try {
    const apiUrl = `${process.env.NEXT_PUBLIC_API_URL}/roles-permissions/getAllRolesForDropdown`;

    const response = await axios.get(apiUrl, {
      withCredentials: true,
      headers: { 'X-API-KEY': 'Asset@2024' },
    });

    const rawRoles = response.data.data; // already [{ value, label }, ...]

    console.log("rawRoles", rawRoles);

    // No need to remap, just assign
    roleOptions = rawRoles.map((role: any) => ({
      value: String(role.value),   // ensure string
      label: role.label,
    }));

    console.log("roleOptions", roleOptions);
  } catch (error) {
    console.error("Error fetching roles:", error);
    toast.error("Failed to load roles for dropdown");
  }
};



export const deleteRole = async (roleId: number): Promise<void> => {
  const path = `${process.env.NEXT_PUBLIC_API_URL}/roles-permissions/delete-role-permissions`;
  console.log("Role ID:", roleId);

  try {
    const response = await axios.post(
      path,
      { role_id: roleId },
      {
        withCredentials: true,
        headers: { "X-API-KEY": "Asset@2024" },
      }
    );

    if (response.status === 200) {
      toast.success("Role and permissions deleted successfully!");
    } else {
      toast.error("Failed to delete role. Please try again.");
    }
  } catch (error) {
    console.error("Error deleting role:", error);
    toast.error("An error occurred while deleting the role.");
  }
};


// export const bulkUpdateRolePermissions = async (
//   roleId: number,
//   permissions: string[]
// ): Promise<any> => {
//   try {
//     const response = await axios.post(
//       `${process.env.NEXT_PUBLIC_API_URL}/organization-roles-permission/bulk-update-role-permissions`,
//       { role_id: roleId, permissions },
//       {
//         withCredentials: true,
//         headers: {
//           "Content-Type": "application/json",
//           "X-API-KEY": "Asset@2024",
//         },
//       }
//     );

//     if (response.status === 200) {
//       return response.data;
//     } else {
//       throw new Error("Bulk update failed");
//     }
//   } catch (error) {
//     console.error("Error bulk updating permissions:", error);
//     toast.error("Failed to update permissions");
//     throw error;
//   }
// };


// rolesPayload = [{ role_id: number, permissions: any[] }, ...]
export const bulkUpdateRolePermissions = async (
  rolesPayload: { role_id: number; permissions: any[] }[]
): Promise<any> => {
  try {
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_API_URL}/organization-roles-permission/bulk-update-role-permissions`,
      { roles: rolesPayload },   // 🔹 wrap in "roles"
      {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
          "X-API-KEY": "Asset@2024",
        },
      }
    );

    if (response.status === 200) {
      return response.data;
    } else {
      throw new Error("Bulk update failed");
    }
  } catch (error) {
    console.error("Error bulk updating permissions:", error);
    toast.error("Failed to update permissions");
    throw error;
  }
};
