"use client";

import axios from "axios";
import Cookies from "js-cookie";
import { useEffect, useState } from "react";
import { encrypt,decrypt } from "../../../(auth)/encryption";


const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL as string;

// -------------------- Hook: usePermissions --------------------
export const usePermissions = (): Record<string, any> => {
  const [permissions, setPermissions] = useState<Record<string, any>>({});

  useEffect(() => {
    const encrypted = localStorage.getItem("permissions");

    if (encrypted) {
      try {
        const decrypted = decrypt(encrypted);
        if (!decrypted) return;

        const parsed =
          typeof decrypted === "string" ? JSON.parse(decrypted) : decrypted;

        setPermissions(parsed);
      } catch (err) {
        console.error("Error decrypting permissions:", err);
      }
    } else {
      console.warn("No permissions found in localStorage.");
    }
  }, []);

  return permissions;
};

// -------------------- API: updateRoleAndPermission --------------------
interface RoleData {
  [key: string]: any;
}

export const updateRoleAndPermission = async (roleData: RoleData): Promise<any> => {
  console.log("roleData", roleData);

  const url = new URL(window.location.href);
  const urlRoleId = url.searchParams.get("roleId");

  const encryptedRoleId = Cookies.get("role_id");
  const currentUserRoleId = encryptedRoleId
    ? parseInt(decrypt(encryptedRoleId))
    : null;

  try {
    const response = await axios.post(
      `${API_BASE_URL}/organization-roles-permission/update-role-permissions`,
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
      const updatedPermissions = response.data.data.permissions;

      if (updatedPermissions) {
        console.log("currentUserRoleId", currentUserRoleId, "urlRoleId", urlRoleId);

        if (parseInt(urlRoleId || "") === currentUserRoleId) {
          localStorage.setItem(
            "permissions",
            encrypt(JSON.stringify(updatedPermissions))
          );
          console.log("Self-role update? localStorage refreshed");
        } else {
          console.log("Editing other role? No localStorage update");
        }
      }

      return response.data;
    } else {
      throw new Error("Failed to update role and permission data");
    }
  } catch (error) {
    console.error("Error updating role:", error);
    throw error;
  }
};

// -------------------- API: fetchRoleWithPermission --------------------
export const fetchRoleWithPermission = async (roleId: number): Promise<any | undefined> => {
  if (!roleId) return;

  try {
    const apiUrl = `${API_BASE_URL}/organization-roles-permission/fetch-single-role-permissions`;

    const response = await axios.post(
      apiUrl,
      { role_id: roleId },
      {
        params: { role_id: roleId },
        withCredentials: true,
        headers: { "X-API-KEY": "Asset@2024" },
      }
    );

    if (response.data.status === 200) {
      return response.data.data;
    } else {
      throw new Error("Failed to fetch role and permission data");
    }
  } catch (error) {
    console.error("Error fetching role details:", error);
  }
};

// -------------------- API: saveRole --------------------
export const saveRole = async (roleData: RoleData): Promise<any> => {
  try {
    const response = await axios.post(
      `${API_BASE_URL}/organization-roles-permission/insert_organization_role_permission`,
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
    throw error;
  }
};
