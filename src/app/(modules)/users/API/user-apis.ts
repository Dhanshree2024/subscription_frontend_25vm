import axios from "axios";
import { toast } from "sonner";
import api from "@/app/(common)/api-intercepter";
export const getUserById = async (user_id: number|string) => {
    try {
        const apiUrl = `${process.env.NEXT_PUBLIC_API_URL}/organizational-profile/fetch-single-user-data`;

        const response = await api.post(
            apiUrl,
            { user_id },
            {
                withCredentials: true,
                headers: { "X-API-KEY": "Asset@2024" },
            }
        );

        const data = response.data.data;
console.log("API Response:", response.data);

        // Normalize branches just in case
        const formattedData = {
            ...data,
            branch: data?.branch ?? [],
        };

        return formattedData;
    } catch (error: any) {
        console.error("Fetch User Error:", error);
        throw error.response?.data || { message: "Failed to fetch User" };
    }
};


export const getAllUsers = async ({
    status = ["All"],
    page = 1,
    limit = 10,
    search = "",
    sortField = "first_name",
    sortOrder = "ASC",
}: {
    status?: string[];
    page?: number;
    limit?: number;
    search?: string;
    sortField?: string;
    sortOrder?: "ASC" | "DESC";
}) => {
    try {
        const apiUrl = `${process.env.NEXT_PUBLIC_API_URL}/organizational-profile/getOrganizationUsers`;

        // keep your query params logic
        const customFilters = { status };
        const params = new URLSearchParams();
        params.append("page", page.toString());
        params.append("limit", limit.toString());
        params.append("search", search);
        params.append("sortField", sortField);
        params.append("sortOrder", sortOrder);
        params.append("customFilters", JSON.stringify(customFilters));

        const response = await api.get(`${apiUrl}?${params.toString()}`, {
            withCredentials: true,
            headers: { "X-API-KEY": "Asset@2024" },
        });

        const result = response?.data;
        console.log("result", result);

        if (result?.data) {
            return {
                list: result.data,    // ✅ user list
                meta: result.meta,    // ✅ meta from API, no manual remap
            };
        } else {
            toast.error(result?.message || "No Users found.");
            return { list: [], meta: null };
        }
    } catch (error) {
        console.error("Error fetching Users:", error);
        toast.error("Error fetching Users data.");
        return { list: [], meta: null };
    }
};



export const createUsers = async (payload: any) => {
    
    console.log("payload-create", payload)
    
    
    try {
        const apiUrl = `${process.env.NEXT_PUBLIC_API_URL}/organizational-profile/insert-new-user`;
        const response = await api.post(apiUrl, payload, {
            withCredentials: true,
            headers: { "X-API-KEY": "Asset@2024" },
        });

        return response.data;
    } catch (error: any) {
        console.error("Create Users Error:", error);
        throw error.response?.data || { message: "Failed to create Users" };
    }


}


export const updateUsers = async (payload: any, userId: string | number) => {
    
    console.log("updateUsers", payload)
    console.log("userId", userId)

    if (!userId) {
        console.error("userId is missing!", userId)
    }

    if (!payload) {
        console.error("payload is missing!", payload)
    }

    try {
        const apiUrl = `${process.env.NEXT_PUBLIC_API_URL}/organizational-profile/update-user-management-data`

        // ✅ Await axios
        const response = await api.post(
            apiUrl,
            {
                ...payload,
                userId: userId
            },
            {
                withCredentials: true,
                headers: { "X-API-KEY": "Asset@2024" },
            }
        )

        // ✅ This will now have actual data
        console.log("response", response.data)

        return response.data;
        
    } catch (error: any) {
        console.error("Update user Error:", error)
        throw error.response?.data || { message: "Failed to update user" }
    }


}


export const activateUsers = async (userIds: number[]) => {
        
    if (!Array.isArray(userIds) || userIds.length === 0) {
        throw new Error("userIds must be a non-empty array");
    }

    try {
        const apiUrl = `${process.env.NEXT_PUBLIC_API_URL}/organizational-profile/activate-users`;

        const response = await api.post(
            apiUrl,
            { userIds: userIds },
            {
                withCredentials: true,
                headers: { "X-API-KEY": "Asset@2024" },
            }
        );

        return response.data;
    } catch (error: any) {
        console.error("Activate users Error:", error);
        throw error.response?.data || { message: "Failed to activate users" };
    }
    
}


export const deactivateUsers = async (userIds: number[]) => {
    
    if (!Array.isArray(userIds) || userIds.length === 0) {
        throw new Error("userIds must be a non-empty array");
    }

    try {
        const apiUrl = `${process.env.NEXT_PUBLIC_API_URL}/organizational-profile/deactivate-users`;

        const response = await api.post(
            apiUrl,
            { userIds: userIds },
            {
                withCredentials: true,
                headers: { "X-API-KEY": "Asset@2024" },
            }
        );

        return response.data;
    } catch (error: any) {
        console.error("Deactivate users Error:", error);
        throw error.response?.data || { message: "Failed to deactivate users" };
    }


}

export const deleteUsers = async (userIds: number[]) => {
    
    
    console.log("userIds", userIds);
    
    
    try {
        const apiUrl = `${process.env.NEXT_PUBLIC_API_URL}/organizational-profile/delete-user-management-data`;

        const response = await api.post(
            apiUrl,
            { userIds: userIds },
            {
                withCredentials: true,
                headers: { "X-API-KEY": "Asset@2024" },
            }
        );

        console.log("delete-response", response.data);
        return response.data; // return the API response for caller use
    } catch (error: any) {
        console.error("Delete Location Error:", error);
        throw error?.response?.data || { message: "Failed to delete users" };
    }
    
}



export const usersExport = async ({
    status = ["All"],
    search = "",
    sortField = "first_name",
    sortOrder = "ASC",
    selectedIds = [],
}: {
    status?: string[];
    search?: string;
    sortField?: string;
    sortOrder?: "ASC" | "DESC";
    selectedIds?: number[];
}) => {
    try {
        const apiUrl = `${process.env.NEXT_PUBLIC_API_URL}/organizational-profile/export-users-excel`;

        // ✅ wrap filters inside customFilters
        const payload = {
            search,
            sortField,
            sortOrder,
            selectedIds,
            customFilters: {
                status,
                // add role_id, department_id, etc. when needed
            },
        };

        const response = await api.post(apiUrl, payload, {
            responseType: 'blob',
            withCredentials: true,
            headers: {
                'X-API-KEY': 'Asset@2024',
            },
        });

        // ✅ Create download link
        const url = window.URL.createObjectURL(new Blob([response.data]));
        const link = document.createElement("a");
        link.href = url;

        // Dynamic filename (fallback if backend header not picked up)
        const contentDisposition = response.headers["content-disposition"];
        let fileName = "users.xlsx";
        if (contentDisposition) {
            const match = contentDisposition.match(/filename="?(.+)"?/);
            if (match?.[1]) {
                fileName = match[1];
            }
        }

        link.setAttribute("download", fileName);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    } catch (error) {
        console.error("❌ Error exporting users:", error);
        throw error;
    }
};


export const generateUserUploadTemplate = async () => {
    try {
        const response = await api.get(
            `${process.env.NEXT_PUBLIC_API_URL}/organizational-profile/download-user-template`, // Adjust this URL to match your backend route
            {
                responseType: 'arraybuffer',
                withCredentials: true,
                headers: {
                    'X-API-KEY': 'Asset@2024', // Adjust as needed
                },
            }
        );

        const blob = new Blob([response.data], {
            type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        });

        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = 'user_template.xlsx'; // File name
        link.click();
        toast.success('Template downloaded successfully!');

        // Optional: Cleanup
        URL.revokeObjectURL(link.href);
    } catch (error) {
        console.error('Error downloading the user template:', error);
    }
};

export const BulkImportUser = () => {
}



export const userPasswordReset = async (userIds: number[], usersList?: any[]) => {
    try {
        const processedEmails: string[] = [];

        for (const userId of userIds) {
            try {
                await api.post(
                    `${process.env.NEXT_PUBLIC_API_URL}/organizational-profile/reset-password-by-admin`,
                    null,
                    {
                        params: { userId },
                        withCredentials: true,
                        headers: { "X-API-KEY": "Asset@2024" },
                        
                    }
                );

                // Collect email for toast message if usersList provided
                if (usersList) {
                    const user = usersList.find((u) => u.user_id === userId);
                    if (user?.users_business_email) {
                        processedEmails.push(user.users_business_email);
                    }
                }
            } catch (err) {
                console.error(`❌ Failed to reset password for userId: ${userId}`, err);
                toast.error(`Failed to reset password for user ID: ${userId}`);
            }
        }

        // Final toast summary
        if (processedEmails.length > 0) {
            toast.success(`Reset email sent to: ${processedEmails.join(", ")}`);
        } else {
            toast.success("Password reset requests processed.");
        }
    } catch (error) {
        console.error("Reset error:", error);
        toast.error("Failed to process reset password requests");
    }
};


export interface UserOption {
  value: any;
  label: any;
  is_active: any;
}
// Store dropdown options globally
export let userDropdownOptions:UserOption[]= [];

// Fetch users for dropdown
export const fetchUserDropdownOptions = async (): Promise<void> => {
    try {
        const apiUrl = `${process.env.NEXT_PUBLIC_API_URL}/organizational-profile/users-for-dropdown-of-filter`;

        const response = await axios.get(apiUrl, {
            withCredentials: true,
            headers: { "X-API-KEY": "Asset@2024" },
        });

        if (response?.data?.data) {
            const fetchedUsers = response.data.data; // <-- use .data here

            // Clear previous data
            userDropdownOptions = [];
            
            console.log("fetchedUsers", fetchedUsers)

            fetchedUsers.forEach((item: any) => {
                userDropdownOptions.push({
                    value: item.value,
                    label: `${item.label}`, // use label if available
                    is_active: item.is_active,
                });
            });
            
            // toast.success("Users loaded successfully!");
        } else {
            toast.error("Failed to fetch users data.");
        }
    } catch (error: any) {
        toast.error("Error fetching users data.");
    }
};
