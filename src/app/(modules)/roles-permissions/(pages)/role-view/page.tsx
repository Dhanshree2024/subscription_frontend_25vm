"use client";
import SideBarComponent from "@/app/(common)/(components)/SideBar";
import React, { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/app/(common)/(components)/(models)/card";

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/app/(common)/(components)/(models)/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/app/(common)/(components)/(models)/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/app/(common)/(components)/(models)/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/app/(common)/(components)/(models)/table";
import { ScrollArea } from "@/app/(common)/(components)/(models)/scroll-area";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/app/(common)/(components)/(models)/alert-dialog";
import {
  Search,
  Plus,
  Edit,
  Trash2,
  Users,
  Shield,
  Settings,
  FileText,
  Package,
  CreditCard,
  Database,
  UserCheck,
  Eye,
  Filter,
  Download,
  Upload,
  MoreHorizontal,
  Check,
  X,
  Crown,
  User,
  UserCog,
  Save,
  AlertTriangle,
  RefreshCw,
  Lock,
  Unlock,
  CheckCircle,
  XCircle,
} from "lucide-react";
import { toast } from "sonner";
import { Label } from "@/app/(common)/(components)/(models)/label";
import { Button } from "@/app/(common)/(components)/(models)/button";
import { Input } from "@/app/(common)/(components)/(models)/input";
import { Switch } from "@/app/(common)/(components)/(models)/switch";
import { Badge } from "@/app/(common)/(components)/(models)/badge";
import { fetchRoles, saveRole, updateRoleAndPermission , deleteRole, bulkUpdateRolePermissions} from "../../api/roles";
import permissionsData from "../../permissionData";
import { fetchRoleWithPermission } from "../../api/permissions";
interface Permission {
  id: string;
  name: string;
  description: string;
}

interface Module {
  id: string;
  name: string;
  role_description: string;
  icon: React.ComponentType<any>;
  permissions: Permission[];
}


interface Permission {
  id: string;
  name: string;
  description: string;
}

interface Module {
  id: string;
  name: string;
  description: string;
  icon: React.ComponentType<any>;
  permissions: Permission[];
}
interface Role {
  id: string;
  name: string;
  description: string;
  markAsExternalRole: boolean;
  enableTwoFactorAuth: boolean;
  role_type: "system" | "custom";
  userCount: number;
  permissionCount: number;
  permissions: string[];
  color: string;
}

function RolesPermissionsPage() {

  const [activeTab, setActiveTab] = useState("roles");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [isCreateRoleOpen, setIsCreateRoleOpen] = useState(false);
  const [isEditRoleOpen, setIsEditRoleOpen] = useState(false);
  const [filterModule, setFilterModule] = useState("all");
    console.log("filterModule", filterModule)

  const [isDeleting, setIsDeleting] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [permissionChanges, setPermissionChanges] = useState<
    Record<string, Record<string, boolean>>
  >({});
  const [filterRole, setFilterRole] = useState("all");
  const [permissionSearch, setPermissionSearch] = useState("");
  console.log("permissionSearch", permissionSearch)
  const [roledata, setRoleData] = useState("");
  const [permissions, setPermissions] = useState(permissionsData);
  const [selectedPermissions, setSelectedPermissions] = useState(permissionsData);

  
  const permissionKeys = [
    "create",
    "view",
    "edit",
    "delete",
    "import",
    "export",
  ];


  const childModules = permissions.flatMap((group) =>
    group.children.map((child) => ({
      id: child.moduleName.toLowerCase().replace(/\s+/g, "-"),
      name: child.moduleName,
      description: "", // keep empty for now
      icon: Package, // placeholder icon
      permissions: permissionKeys.map((key) => ({
        key,
        value: child[key] ?? false, // take the boolean from backend
      })),
    }))
  );

  
// load roles initially and on search
useEffect(() => {
  const loadRoles = async () => {
    try {
      const rolesData = await fetchRoles(1, 10, searchQuery); // ✅ pass searchQuery
      if (Array.isArray(rolesData.data)) {
        setRoleData(rolesData.data);
      } else {
        setRoleData([]);
      }
    } catch (err) {
      setRoleData([]);
    }
  };

  loadRoles();
}, [searchQuery]); 

  useEffect(() => {
  if (selectedRole?.role_id) {
    fetchRoleWithPermission(selectedRole.role_id)
      .then((data) => {
        // store this in state for rendering
        setSelectedPermissions(data);
      })
      .catch((err) => console.error("Error:", err));
  }
}, [selectedRole]);

  // Sample data
  const modules: Module[] = [
    {
      id: "assets",
      name: "Asset Management",
      description: "Manage and track all organizational assets",
      icon: Package,
      permissions: [
        {
          id: "assets.view",
          name: "View Assets",
          description: "View asset information and details",
        },
        {
          id: "assets.create",
          name: "Create Assets",
          description: "Add new assets to the system",
        },
        {
          id: "assets.edit",
          name: "Edit Assets",
          description: "Modify existing asset information",
        },
        {
          id: "assets.delete",
          name: "Delete Assets",
          description: "Remove assets from the system",
        },
        {
          id: "assets.export",
          name: "Export Assets",
          description: "Export asset data",
        },
        {
          id: "assets.import",
          name: "Import Assets",
          description: "Import asset data from external sources",
        },
      ],
    },
    {
      id: "users",
      name: "User Management",
      description: "Manage users and their access",
      icon: Users,
      permissions: [
        {
          id: "users.view",
          name: "View Users",
          description: "View user profiles and information",
        },
        {
          id: "users.create",
          name: "Create Users",
          description: "Add new users to the system",
        },
        {
          id: "users.edit",
          name: "Edit Users",
          description: "Modify user information and settings",
        },
        {
          id: "users.delete",
          name: "Delete Users",
          description: "Remove users from the system",
        },
        {
          id: "users.roles",
          name: "Manage Roles",
          description: "Assign and modify user roles",
        },
      ],
    },
    {
      id: "reports",
      name: "Reports & Analytics",
      description: "Generate and view system reports",
      icon: FileText,
      permissions: [
        {
          id: "reports.view",
          name: "View Reports",
          description: "Access and view system reports",
        },
        {
          id: "reports.create",
          name: "Create Reports",
          description: "Generate custom reports",
        },
        {
          id: "reports.export",
          name: "Export Reports",
          description: "Export reports in various formats",
        },
        {
          id: "reports.schedule",
          name: "Schedule Reports",
          description: "Set up automated report generation",
        },
      ],
    },
    {
      id: "settings",
      name: "System Settings",
      description: "Configure system settings and preferences",
      icon: Settings,
      permissions: [
        {
          id: "settings.view",
          name: "View Settings",
          description: "Access system configuration",
        },
        {
          id: "settings.edit",
          name: "Edit Settings",
          description: "Modify system settings",
        },
        {
          id: "settings.backup",
          name: "Backup & Restore",
          description: "Manage system backups",
        },
        {
          id: "settings.logs",
          name: "View Logs",
          description: "Access system logs and audit trails",
        },
      ],
    },
    {
      id: "billing",
      name: "Billing & Payments",
      description: "Manage subscriptions and billing",
      icon: CreditCard,
      permissions: [
        {
          id: "billing.view",
          name: "View Billing",
          description: "Access billing information",
        },
        {
          id: "billing.manage",
          name: "Manage Billing",
          description: "Modify billing settings and payments",
        },
        {
          id: "billing.invoices",
          name: "Manage Invoices",
          description: "Generate and manage invoices",
        },
      ],
    },
    {
      id: "organization",
      name: "Organization",
      description: "Manage organization settings and structure",
      icon: Database,
      permissions: [
        {
          id: "org.view",
          name: "View Organization",
          description: "Access organization information",
        },
        {
          id: "org.edit",
          name: "Edit Organization",
          description: "Modify organization settings",
        },
        {
          id: "org.departments",
          name: "Manage Departments",
          description: "Create and manage departments",
        },
      ],
    },
  ];

  const [roles, setRoles] = useState<Role[]>([]);
  const [newRole, setNewRole] = useState({
    name: "",
    description: "",
    role_type:"custom",
    enableTwoFactorAuth: false,
    markAsExternalRole: false,
    permissions: [] as string[],
  });

  const [editingRole, setEditingRole] = useState({
    id: "",
    name: "",
    enableTwoFactorAuth: false,
    markAsExternalRole: false,
    description: "",
    permissions: [] as string[],
  });


  const transformRoleDataForMatrix = (roledata) => {
    
    const rolesArray = Array.isArray(roledata)
      ? roledata
      : roledata?.data || roledata?.roles || [];
          
      return rolesArray;

  };



  const matrixRoles = transformRoleDataForMatrix(roledata).filter(
    (role) => filterRole === "all" || role.id === filterRole
  );


  console.log("matrixRoles", roledata);
  // Filter modules and permissions for matrix view
  const matrixModules = childModules.filter((module) => {
  const moduleMatch =
    filterModule === "all" || module.id === filterModule;

  const searchMatch =
    !permissionSearch ||
    module.name.toLowerCase().includes(permissionSearch.toLowerCase());

  return moduleMatch && searchMatch;
});


const [selectedRoleId, setSelectedRoleId] = useState<string>("all");

const handleRoleSelect = (roleId: number | "all") => {
  setSelectedRoleId(roleId === "all" ? "all" : String(roleId));
};

const rolesToRender =
  selectedRoleId === "all"
    ? matrixRoles
    : matrixRoles.filter((r) => r.role_id === Number(selectedRoleId));

console.log("rolesToRender result:", rolesToRender);





  const roleColors = [
    "bg-purple-100 text-purple-800",
    "bg-blue-100 text-blue-800",
    "bg-green-100 text-green-800",
    "bg-orange-100 text-orange-800",
    "bg-indigo-100 text-indigo-800",
    "bg-pink-100 text-pink-800",
  ];
 const roleColorMap: Record<number, string> = {};
let colorIndex = 0;

const getColorForRole = (id: number) => {
  if (!roleColorMap[id]) {
    // assign next available color
    roleColorMap[id] = roleColors[colorIndex % roleColors.length];
    colorIndex++;
  }
  return roleColorMap[id];
};

  const handleCreateRole = async () => {
    if (!newRole.name.trim()) {
      toast.error("Role name is required");
      return;
    }

    // ✅ Validate at least one permission
    if (!newRole.permissions.length) {
      toast.error("At least one permission is required");
      return;
    }

    setIsSaving(true);

    try {
      // Transform UI permissions to backend format
      const transformedPermissions = childModules.map((module) => ({
        moduleName: module.name,
        children: [
          {
            // moduleName: module.name,
            fullaccess: [
              "create",
              "view",
              "edit",
              "delete",
              "import",
              "export",
            ].every((key) =>
              newRole.permissions.includes(`${module.id}:${key}`)
            ),
            create: newRole.permissions.includes(`${module.id}:create`),
            view: newRole.permissions.includes(`${module.id}:view`),
            edit: newRole.permissions.includes(`${module.id}:edit`),
            delete: newRole.permissions.includes(`${module.id}:delete`),
            import: newRole.permissions.includes(`${module.id}:import`),
            export: newRole.permissions.includes(`${module.id}:export`),
            angularPermissions: {},
          },
        ],
      }));

      const roleData = {
        roleName: newRole.name,
        roledescription: newRole.description,
        is_outside_organization: newRole.markAsExternalRole,
        is_compulsary: newRole.enableTwoFactorAuth,
        permissions: transformedPermissions,
        role_type: "custom"
      };

      // Call backend save function
      const response = await saveRole(roleData);

      toast.success(response?.message || "Role added successfully!");
      setIsCreateRoleOpen(false);
      setNewRole({
        name: "",
        description: "",
        permissions: [],
        markAsExternalRole: false,
        enableTwoFactorAuth: false,
      });
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Error saving role. Please try again."
      );
    } finally {
      setIsSaving(false);
    }
  };

  // const handleEditRole = (role: Role) => {
  //   setEditingRole({
  //     id: role.role_id,
  //     name: role.role_name,
  //     description: role.role_description,
  //     permissions: [...role.permissions],
  //   });
  //   setIsEditRoleOpen(true);
  // };

const findPermissionIdByAction = (moduleName, action) => {
  if (!moduleName || !action) return null; // defensive
  const mod = childModules.find(m => m.name?.toLowerCase() === moduleName.toLowerCase());
  if (!mod || !Array.isArray(mod.permissions)) return null;
  
  const perm = mod.permissions.find(p => p?.name?.toLowerCase() === action.toLowerCase());
  return perm?.id || null;
};



const handleEditRole = async (role) => {
  const roleWithPermissions = await fetchRoleWithPermission(role.role_id); // API call

  setEditingRole({
    id: role.role_id,
    name: role.role_name,
    description: role.role_description,
  permissions: role.permissions

  });

  setIsEditRoleOpen(true)
};



 const handleSaveEditRole = async () => {
  if (!editingRole.name.trim()) {
    toast.error("Role name is required");
    return;
  }

  setIsSaving(true);

  try {
    const payload = {
      role_id: editingRole.id,
      roleName: editingRole.name,
      roledescription: editingRole.description,
      permissions: editingRole.permissions,
      is_deleted: false,
      is_compulsary: editingRole.enableTwoFactorAuth ?? false,
      is_outside_organization: editingRole.markAsExternalRole ?? false,
    };

    const response = await updateRoleAndPermission(payload);

    // Update state from API
    const updatedRole = response.data.SaveRoleData;
    setRoles((prev) =>
      prev.map((role) => (role.id === updatedRole.role_id ? updatedRole : role))
    );

    setIsEditRoleOpen(false);

    toast.success("Role Updated Successfully", {
      description: `Role "${updatedRole.role_name}" has been updated with ${payload.permissions.length} permissions.`,
      duration: 4000,
      style: {
        backgroundColor: "#0068FF",
        border: "1px solid #0080FF",
        color: "#FFFFFF",
      },
    });
  } catch (error) {
    console.error(error);
    toast.error("Failed to update role", {
      description: "Please try again later.",
      duration: 4000,
      style: {
        backgroundColor: "#FF4D4F",
        border: "1px solid #FF6B6D",
        color: "#FFFFFF",
      },
    });
  } finally {
    setIsSaving(false);
  }
};



  const handleDeleteRole = async (roleId: string) => {
   
    setIsDeleting(true);

    try {
      // Simulate API call
await deleteRole(roleId);
fetchRoles(); // refresh after delete

     

      toast.success("Role Deleted Successfully", {
        description: `Role "${roleToDelete.name}" has been permanently deleted.`,
        duration: 4000,
        style: {
          backgroundColor: "#FF4D4F",
          border: "1px solid #FF6B6D",
          color: "#FFFFFF",
        },
      });
    } catch (error) {
      toast.error("Failed to delete role", {
        description: "Please try again later.",
        duration: 4000,
        style: {
          backgroundColor: "#FF4D4F",
          border: "1px solid #FF6B6D",
          color: "#FFFFFF",
        },
      });
    } finally {
      setIsDeleting(false);
    }
  };

  const togglePermission = (
    permissionId: string,
    permissions: string[],
    setter: (perms: string[]) => void
  ) => {
    if (permissions.includes(permissionId)) {
      setter(permissions.filter((p) => p !== permissionId));
    } else {
      setter([...permissions, permissionId]);
    }
  };

  const toggleNewRolePermission = (permissionId: string) => {
    togglePermission(permissionId, newRole.permissions, (perms) =>
      setNewRole({ ...newRole, permissions: perms })
    );
  };

const toggleEditRolePermission = (
  moduleName: string,
  permissionKey: string,
  newValue: boolean
) => {
  const updatedPermissions = editingRole.permissions.map(p => {
    if (p.moduleName === moduleName) {
      return { ...p, [permissionKey]: newValue }; // toggle the specific key
    }
    return p;
  });

  setEditingRole(prev => ({ ...prev, permissions: updatedPermissions }));
};


const getBaselinePermission = (
  roleId: string | number,
  moduleName: string,
  key: string
) => {
  const role = matrixRoles.find((r: any) => r.role_id === roleId);
  if (!role) return false;

  const moduleObj = role.permissions?.find((p: any) => p.moduleName === moduleName);
  if (!moduleObj) return false;

  console.log("value in base permission", moduleObj)
  return moduleObj?.[key] === true;
};

const hasPermissionChange = (
  roleId: string | number,
  moduleName: string,
  key: string
) => {
  return (
    permissionChanges?.[roleId]?.[moduleName]?.[key] !== undefined
  );
};

const getPermissionState = (
  roleId: string | number,
  moduleName: string,
  key: string
) => {
  // show pending change if any; otherwise baseline
  if (hasPermissionChange(roleId, moduleName, key)) {
    return permissionChanges[roleId][moduleName][key] === true;
  }
  return getBaselinePermission(roleId, moduleName, key);
};


 
const toggleMatrixPermission = (
  roleId: string | number,
  moduleName: string,
  key: string
) => {
  if (!isEditMode) return;

  const current = getPermissionState(roleId, moduleName, key);

  console.log("current permission ", current)
  setPermissionChanges((prev) => ({
    ...prev,
    [roleId]: {
      ...(prev[roleId] || {}),
      [moduleName]: {
        ...(prev[roleId]?.[moduleName] || {}),
        [key]: !current,
      },
    },
  }));
};
 
 console.log("permission changes", permissionChanges)



const buildUpdatedPermissionsForRole = (role: any) => {
  const changesForRole = permissionChanges[role.role_id] || {};

  // ✅ Start with full baseline (clone so we don't mutate state)
  const baseline = (role.permissions || []).map((p: any) => ({ ...p }));

  // Index by moduleName
  const byName = new Map<string, any>(
    baseline.map((m: any) => [m.moduleName, m])
  );

  // ✅ Apply each change
  Object.entries(changesForRole).forEach(([moduleName, keyMap]) => {
    let target = byName.get(moduleName);

    // If module missing in baseline, create a full default object
    if (!target) {
      target = {
        moduleName,
        view: false,
        edit: false,
        create: false,
        delete: false,
        import: false,
        export: false,
      };
      byName.set(moduleName, target);
    }

    Object.entries(keyMap as Record<string, boolean>).forEach(
      ([key, val]) => {
        if (key in target) {
          target[key] = !!val;
        }
      }
    );
  });

  // ✅ Return full array (all modules, including untouched ones)
  return Array.from(byName.values());
};


const savePermissionChanges = async () => {
  setIsSaving(true);
  try {
    const rolesToUpdate = matrixRoles
      .filter((role: any) => permissionChanges[role.role_id])
      .map((role: any) => ({
        role_id: role.role_id,
        permissions: buildUpdatedPermissionsForRole(role),
      }));

    if (rolesToUpdate.length === 0) {
      setIsSaving(false);
      setIsEditMode(false);
      return;
    }

    // 🔹 SINGLE bulk call with all changed roles
    await bulkUpdateRolePermissions(rolesToUpdate);

    // 🔹 Locally update UI
    const nextMatrixRoles = matrixRoles.map((role: any) => {
      const changed = rolesToUpdate.find((r) => r.role_id === role.role_id);
      if (!changed) return role;
      return { ...role, permissions: changed.permissions };
    });

    // setMatrixRoles(nextMatrixRoles);
    setPermissionChanges({});
    setIsEditMode(false);

    toast.success("Permissions updated", {
      description: `${getChangesSummary()} changes saved.`,
      duration: 4000,
      style: {
        backgroundColor: "#0068FF",
        border: "1px solid #0080FF",
        color: "#FFFFFF",
      },
    });
  } catch (e) {
    console.error("Save failed", e);
    toast.error("Failed to save changes", {
      description: "Please try again later.",
      duration: 4000,
      style: {
        backgroundColor: "#FF4D4F",
        border: "1px solid #FF6B6D",
        color: "#FFFFFF",
      },
    });
  } finally {
    setIsSaving(false);
  }
};



  const cancelPermissionChanges = () => {
    setPermissionChanges({});
    setIsEditMode(false);
    toast.info("Changes cancelled", {
      description: "All pending changes have been discarded.",
      duration: 3000,
    });
  };

  const getRoleById = (roleId: string) => roles.find((r) => r.id === roleId);

  const getPermissionsByModule = (moduleId: string, permissions: string[]) => {
    const module = modules.find((m) => m.id === moduleId);
    if (!module) return [];
    return module.permissions.filter((p) => permissions.includes(p.id));
  };

  const selectAllModulePermissions = (
    moduleId: string,
    isEditing: boolean = false
  ) => {
    const module = childModules.find((m) => m.id === moduleId);
    if (!module) return;

    // Use the same prefixed format everywhere
    const modulePermissionIds = module.permissions.map(
      (p) => `${module.id}:${p.key}`
    );

    const currentPermissions = isEditing
      ? editingRole.permissions
      : newRole.permissions;
    const hasAllPermissions = modulePermissionIds.every((id) =>
      currentPermissions.includes(id)
    );

    if (hasAllPermissions) {
      // Remove all module permissions
      const newPermissions = currentPermissions.filter(
        (id) => !modulePermissionIds.includes(id)
      );
      if (isEditing) {
        setEditingRole({ ...editingRole, permissions: newPermissions });
      } else {
        setNewRole({ ...newRole, permissions: newPermissions });
      }
    } else {
      // Add all module permissions
      const newPermissions = [
        ...new Set([...currentPermissions, ...modulePermissionIds]),
      ];
      if (isEditing) {
        setEditingRole({ ...editingRole, permissions: newPermissions });
      } else {
        setNewRole({ ...newRole, permissions: newPermissions });
      }
    }
  };

  const selectAllModulePermissionsForEdit = (moduleName: string, selectAll: boolean) => {
  if (!editingRole) return;

  // Clone permissions deeply to avoid mutating state directly
  const updatedPermissions = editingRole.permissions.map((p: any) => ({ ...p }));

  // Find the target module
  const targetModule = updatedPermissions.find(
    (m: any) => m.moduleName === moduleName
  );

  if (targetModule) {
    // Flip all permission keys inside that module
    Object.keys(targetModule).forEach((key) => {
      if (key !== "moduleName") {
        targetModule[key] = selectAll;
      }
    });
  } else {
    // If module doesn't exist yet, create one with all true/false
    const moduleDef = childModules.find((m) => m.name === moduleName);
    if (moduleDef) {
      const newModule = { moduleName };
      moduleDef.permissions.forEach((p) => {
        newModule[p.key] = selectAll;
      });
      updatedPermissions.push(newModule);
    }
  }

  setEditingRole({
    ...editingRole,
    permissions: updatedPermissions,
  });
};

  const getChangesSummary = () => {
    let totalChanges = 0;
    Object.values(permissionChanges).forEach((roleChanges) => {
      totalChanges += Object.keys(roleChanges).length;
    });
    return totalChanges;
  };


  console.log("roles", roles)

  return (
    <>
      <SideBarComponent />

      {/* <div className="min-h-screen bg-gray-50"> */}
      <div className="container ml-auto px-6 py-10">
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                <Shield className="h-8 w-8 text-blue-600" />
                Roles & Permissions
              </h1>
              <p className="text-gray-600 mt-2">
                Manage user roles and control access to system features
              </p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" className="flex items-center gap-2">
                <Download className="h-4 w-4" />
                Export Settings
              </Button>
              <Dialog
                open={isCreateRoleOpen}
                onOpenChange={setIsCreateRoleOpen}
              >
                <DialogTrigger asChild>
                  <Button className="flex items-center gap-2">
                    <Plus className="h-4 w-4" />
                    Add Role
                  </Button>
                </DialogTrigger>
                <DialogContent className="!w-[70rem] !max-w-[90vw] max-h-[80vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>Create New Role</DialogTitle>
                    <DialogDescription>
                      Define a new role and assign permissions for system
                      access.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-6 py-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="roleName">Role Name *</Label>
                        <Input
                          id="roleName"
                          value={newRole.name}
                          onChange={(e) =>
                            setNewRole({ ...newRole, name: e.target.value })
                          }
                          placeholder="Enter role name"
                          className="border border-gray-300"
                        />
                      </div>
                      <div>
                        <Label htmlFor="roleDescription">Description</Label>
                        <Input
                          id="roleDescription"
                          value={newRole.description}
                          onChange={(e) =>
                            setNewRole({
                              ...newRole,
                              description: e.target.value,
                            })
                          }
                          placeholder="Enter role description"
                          className="border border-gray-300"
                        />
                      </div>
                    </div>

                    <div className="flex items-center space-x-4 mt-4">
                      <label className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          checked={newRole.markAsExternalRole}
                          onChange={(e) =>
                            setNewRole({
                              ...newRole,
                              markAsExternalRole: e.target.checked,
                            })
                          }
                        />
                        <span>Mark as External Role?</span>
                      </label>

                      <label className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          checked={newRole.enableTwoFactorAuth}
                          onChange={(e) =>
                            setNewRole({
                              ...newRole,
                              enableTwoFactorAuth: e.target.checked,
                            })
                          }
                        />
                        <span>Enable Two-Factor Authentication</span>
                      </label>
                    </div>

                    <div>
                      <h4 className="font-semibold text-lg mb-4">
                        Permissions by Module 1
                      </h4>

                      {/* Turn this into a grid for the cards */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {childModules.map((module) => {
                          const Icon = module.icon;
                          const modulePermissionIds = module.permissions.map(
                            (p) => `${module.id}:${p.key}` // store with module ID prefix
                          );
                          const hasAllPermissions = modulePermissionIds.every(
                            (id) => newRole.permissions.includes(id)
                          );
                          const hasPartialPermissions =
                            modulePermissionIds.some((id) =>
                              newRole.permissions.includes(id)
                            ) && !hasAllPermissions;

                          return (
                            <Card
                              key={module.id}
                              className="border-2 border-gray-200"
                            >
                              <CardHeader className="pb-3">
                                <div className="flex items-center justify-between">
                                  <div>
                                    <CardTitle className="flex items-center gap-2 text-base">
                                      <Icon className="h-5 w-5" />
                                      {module.name}
                                    </CardTitle>
                                    <CardDescription className="text-sm">
                                      {module.description}
                                    </CardDescription>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Button
                                      variant="outline"
                                      size="sm"
                                      onClick={() =>
                                        selectAllModulePermissions(module.id)
                                      }
                                      className="text-xs"
                                    >
                                      {hasAllPermissions
                                        ? "Deselect All"
                                        : hasPartialPermissions
                                        ? "Select All"
                                        : "Select All"}
                                    </Button>
                                  </div>
                                </div>
                              </CardHeader>

                              <CardContent>
                                {/* This grid keeps permissions two per row inside each card */}
                                <div className="grid grid-cols-2 gap-3">
                                  {module.permissions.map((permission) => (
                                    <div
                                      key={permission.key}
                                      className="flex items-center space-x-2"
                                    >
                                      <Switch
                                        id={`${module.id}:${permission.key}`}
                                        checked={newRole.permissions.includes(
                                          `${module.id}:${permission.key}`
                                        )}
                                        onCheckedChange={() =>
                                          toggleNewRolePermission(
                                            `${module.id}:${permission.key}`
                                          )
                                        }
                                      />

                                      <div className="flex-1">
                                        <Label
                                          htmlFor={permission.key}
                                          className="text-sm font-medium"
                                        >
                                          {permission.key
                                            .charAt(0)
                                            .toUpperCase() +
                                            permission.key.slice(1)}
                                        </Label>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </CardContent>
                            </Card>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                  <DialogFooter>
                    <Button
                      variant="outline"
                      onClick={() => setIsCreateRoleOpen(false)}
                      disabled={isSaving}
                    >
                      Cancel
                    </Button>
                    <Button
                      onClick={handleCreateRole}
                      disabled={isSaving || !newRole.name.trim()}
                    >
                      {isSaving ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                          Creating Role...
                        </>
                      ) : (
                        <>
                          <Plus className="h-4 w-4 mr-2" />
                          Create Role
                        </>
                      )}
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <Tabs
          value={activeTab}
          onValueChange={setActiveTab}
          className="space-y-6"
        >
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="roles" className="flex items-center gap-2">
              <Shield className="h-4 w-4" />
              Roles
            </TabsTrigger>
            <TabsTrigger
              value="permissions"
              className="flex items-center gap-2"
            >
              <Settings className="h-4 w-4" />
              Permissions Matrix
            </TabsTrigger>
          </TabsList>

          {/* Roles Tab */}
          <TabsContent value="roles" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>System Roles</CardTitle>
                    <CardDescription>
                      Manage roles and their associated permissions
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                      <Input
                        placeholder="Search roles..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10 w-64 border border-gray-300"
                      />
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4">
                  {Array.isArray(roledata) &&
                    roledata?.map((role) => (
                      <Card
                        key={role.role_id}
                        className="border-l-4 border-l-blue-500"
                      >
                        <CardContent className="p-6">
                          <div className="flex items-center justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-2">
                                <h3 className="font-semibold text-lg">
                                  {role.role_name}
                                </h3>
                                <Badge
                                  className={getColorForRole(role.role_id)}
                                >
                                  {role.role_type === "system"
                                    ? "System"
                                    : "Custom"}
                                </Badge>
                                {role.role_name === "Admin" && (
                                  <Crown className="h-4 w-4 text-yellow-500" />
                                )}
                              </div>
                              <p className="text-gray-600 mb-3">
                                {role.role_description}
                              </p>
                              <div className="flex items-center gap-4 text-sm text-gray-500">
                                <span className="flex items-center gap-1">
                                  <Users className="h-4 w-4" />
                                  {role.userCount} users
                                </span>
                                <span className="flex items-center gap-1">
                                  <Shield className="h-4 w-4" />
                                  {role.permissionCount} permissions
                                </span>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setSelectedRole(role)}
                                className="flex items-center gap-2"
                              >
                                <Eye className="h-4 w-4" />
                                View
                              </Button>
                              {role.role_type === "custom" && (
                                <>
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => handleEditRole(role)}
                                    className="flex items-center gap-2"
                                  >
                                    <Edit className="h-4 w-4" />
                                    Edit
                                  </Button>
                                  <AlertDialog>
                                    <AlertDialogTrigger asChild>
                                      <Button
                                        variant="outline"
                                        size="sm"
                                        className="flex items-center gap-2 text-red-600 hover:text-red-700"
                                      >
                                        <Trash2 className="h-4 w-4" />
                                        Delete
                                      </Button>
                                    </AlertDialogTrigger>
                                    <AlertDialogContent>
                                      <AlertDialogHeader>
                                        <AlertDialogTitle className="flex items-center gap-2">
                                          <AlertTriangle className="h-5 w-5 text-red-600" />
                                          Delete Role
                                        </AlertDialogTitle>
                                        <AlertDialogDescription>
                                          Are you sure you want to delete the "
                                          {role.name}" role? This action cannot
                                          be undone and will affect{" "}
                                          {role.userCount} users.
                                        </AlertDialogDescription>
                                      </AlertDialogHeader>
                                      <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg">
                                        <div className="space-y-1">
                                          <div className="flex items-center gap-2">
                                            <span className="text-sm font-medium text-red-900">
                                              Role:
                                            </span>
                                            <span className="text-sm text-red-800">
                                              {role.name}
                                            </span>
                                          </div>
                                          <div className="flex items-center gap-2">
                                            <span className="text-sm font-medium text-red-900">
                                              Users affected:
                                            </span>
                                            <span className="text-sm text-red-800">
                                              {role.userCount} users
                                            </span>
                                          </div>
                                          <div className="flex items-center gap-2">
                                            <span className="text-sm font-medium text-red-900">
                                              Permissions:
                                            </span>
                                            <span className="text-sm text-red-800">
                                              {role.permissionCount} permissions
                                            </span>
                                          </div>
                                        </div>
                                      </div>
                                      <AlertDialogFooter>
                                        <AlertDialogCancel
                                          disabled={isDeleting}
                                        >
                                          Cancel
                                        </AlertDialogCancel>
                                        <AlertDialogAction
                                          onClick={() =>
                                            handleDeleteRole(role.role_id)
                                          }
                                          className="bg-red-600 hover:bg-red-700"
                                          disabled={isDeleting}
                                        >
                                          {isDeleting ? (
                                            <>
                                              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                                              Deleting...
                                            </>
                                          ) : (
                                            <>
                                              <Trash2 className="h-4 w-4 mr-2" />
                                              Delete Role
                                            </>
                                          )}
                                        </AlertDialogAction>
                                      </AlertDialogFooter>
                                    </AlertDialogContent>
                                  </AlertDialog>
                                </>
                              )}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                </div>
              </CardContent>
            </Card>

            {/* Role Details Modal */}
            {selectedRole && selectedPermissions && (
  <Dialog open={!!selectedRole} onOpenChange={() => setSelectedRole(null)}>
    <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
      <DialogHeader>
        <DialogTitle className="flex items-center gap-2">
          <Shield className="h-5 w-5" />
          {selectedPermissions.role_name} - Role Details
        </DialogTitle>
        <DialogDescription>
          View detailed permissions and settings for this role.
        </DialogDescription>
      </DialogHeader>

      <div className="space-y-6 py-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label>Role Type</Label>
            
            <Badge  className={getColorForRole(selectedPermissions.role_id)}>
              {selectedPermissions.role_type === "system" ? "System Role" : "Custom Role"}
            </Badge>
          </div>
          <div>
            <Label>Users Assigned</Label>
            <p className="text-sm text-gray-600">
              {selectedPermissions.userCount ?? 0} users
            </p>
          </div>
        </div>

        <div>
          <Label>Description</Label>
          <p className="text-sm text-gray-600">{selectedPermissions.role_description}</p>
        </div>

        <div>
          <Label className="text-base font-semibold">Permissions by Module</Label>
          <div className="space-y-4 mt-3">
          {selectedRole?.permissions?.map((module, i) => (
  <Card key={i} className="border-2 border-gray-200">
    <CardHeader className="pb-2">
      <CardTitle className="flex items-center gap-2 text-base">
        {module.moduleName}
      </CardTitle>
    </CardHeader>
    <CardContent>
      <div className="grid grid-cols-2 gap-2">
        {Object.entries(module).map(([action, value]) =>
          action !== "moduleName" && action !== "angularPermissions" ? (
            <div key={action} className="flex items-center gap-2">
              {value ? (
                <Check className="h-4 w-4 text-green-600" />
              ) : (
                <X className="h-4 w-4 text-gray-400" />
              )}
              <span className="text-sm">{action}</span>
            </div>
          ) : null
        )}
      </div>
    </CardContent>
  </Card>
))}

          </div>
        </div>
      </div>

      <DialogFooter>
        <Button variant="outline" onClick={() => setSelectedRole(null)}>
          Close
        </Button>
        {selectedPermissions.role_type === "custom" && (
          <Button
            onClick={() => {
              setSelectedRole(null);
              handleEditRole(selectedPermissions);
            }}
          >
            <Edit className="h-4 w-4 mr-2" /> Edit Role
          </Button>
        )}
      </DialogFooter>
    </DialogContent>
  </Dialog>
)}


            {/* Edit Role Modal */}
            <Dialog open={isEditRoleOpen} onOpenChange={setIsEditRoleOpen}>
              <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Edit Role</DialogTitle>
                  <DialogDescription>
                    Modify role information and permissions.
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-6 py-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="editRoleName">Role Name *</Label>
                      <Input
                        id="editRoleName"
                        value={editingRole.name}
                        onChange={(e) =>
                          setEditingRole({
                            ...editingRole,
                            name: e.target.value,
                          })
                        }
                        placeholder="Enter role name"
                        className="border border-gray-300"
                      />
                    </div>
                    <div>
                      <Label htmlFor="editRoleDescription">Description</Label>
                      <Input
                        id="editRoleDescription"
                        value={editingRole.description}
                        onChange={(e) =>
                          setEditingRole({
                            ...editingRole,
                            description: e.target.value,
                          })
                        }
                        placeholder="Enter role description"
                        className="border border-gray-300"
                      />
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-lg mb-4">
                      Permissions by Module 3
                    </h4>
                    <div className="space-y-6">
                     {childModules.map((module) => {
  const Icon = module.icon;

  // --- For CREATE (array of IDs) ---
  const modulePermissionIds = module.permissions.map((p) => p.id);
  const hasAllPermissionsCreate = modulePermissionIds.every(
    (id) => newRole?.permissions?.includes(id)
  );

  // --- For EDIT (array of objects with keys) ---
  const matchedModule = editingRole.permissions.find(
    (p: any) => p.moduleName === module.name
  );

  const hasAllPermissionsEdit = matchedModule
    ? module.permissions.every((p) => matchedModule[p.key] === true)
    : false;

  const hasPartialPermissionsEdit =
    matchedModule &&
    module.permissions.some((p) => matchedModule[p.key] === true) &&
    !hasAllPermissionsEdit;

  return (
    <Card key={module.id} className="border-2 border-gray-200">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2 text-base">
              <Icon className="h-5 w-5" />
              {module.name}
            </CardTitle>
            <CardDescription className="text-sm">
              {module.description}
            </CardDescription>
          </div>

          {/* --- Button needs to respect mode --- */}
          <div className="flex items-center gap-2">
            {editingRole ? (
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  selectAllModulePermissionsForEdit(
                    module.name,
                    !hasAllPermissionsEdit
                  )
                }
                className="text-xs"
              >
                {hasAllPermissionsEdit ? "Deselect All" : "Select All"}
              </Button>
            ) : (
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  selectAllModulePermissions(module.id, false)
                }
                className="text-xs"
              >
                {hasAllPermissionsCreate ? "Deselect All" : "Select All"}
              </Button>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <div className="grid grid-cols-2 gap-3">
          {module.permissions.map((permission) => {
            const matchedModule = editingRole.permissions.find(
              (p: any) => p.moduleName === module.name
            );

            const isChecked = matchedModule
              ? matchedModule[permission.key]
              : false;

            return (
              <div key={permission.key} className="flex items-center space-x-2">
                <Switch
                  checked={isChecked}
                  onCheckedChange={(newValue) =>
                    toggleEditRolePermission(module.name, permission.key, newValue)
                  }
                />
                <div className="flex-1">
                  <Label
                    htmlFor={`edit-${permission.key}`}
                    className="text-sm font-medium"
                  >
                    {permission.key}
                  </Label>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
})}

                    </div>
                  </div>
                </div>
                <DialogFooter>
                  <Button
                    variant="outline"
                    onClick={() => setIsEditRoleOpen(false)}
                    disabled={isSaving}
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handleSaveEditRole}
                    // disabled={isSaving || !editingRole?.role_name.trim()}
                  >
                    {isSaving ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                        Saving Changes...
                      </>
                    ) : (
                      <>
                        <Save className="h-4 w-4 mr-2" />
                        Save Changes
                      </>
                    )}
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </TabsContent>

          {/* Permissions Matrix Tab */}
          <TabsContent value="permissions" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Permissions Matrix</CardTitle>
                    <CardDescription>
                      Interactive permissions matrix - click to edit permissions
                      for each role
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-3">
                    {isEditMode && (
                      <div className="bg-blue-50 border border-blue-200 rounded-lg px-3 py-1 text-sm text-blue-700">
                        Edit Mode Active - {getChangesSummary()} changes pending
                      </div>
                    )}
                    <Button
                      variant={isEditMode ? "default" : "outline"}
                      onClick={() => setIsEditMode(!isEditMode)}
                      className="flex items-center gap-2"
                    >
                      {isEditMode ? (
                        <>
                          <Lock className="h-4 w-4" />
                          Exit Edit Mode
                        </>
                      ) : (
                        <>
                          <Edit className="h-4 w-4" />
                          Edit Permissions
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Filter Controls */}
                  <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <div className="flex items-center gap-2">
                      <Filter className="h-4 w-4 text-gray-500" />
                      <span className="text-sm font-medium">Filters:</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Label htmlFor="module-filter" className="text-sm">
                        Module:
                      </Label>
                      <Select
                        value={filterModule}
                        onValueChange={setFilterModule}
                      >
                        <SelectTrigger className="w-48 border border-gray-300">
                          <SelectValue placeholder="Filter by module" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Modules</SelectItem>
                          {childModules.map((module) => (
                            <SelectItem key={module.id} value={module.id}>
                              {module.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex items-center gap-2">
                      <Label htmlFor="role-filter" className="text-sm">
                        Role:
                      </Label>
                    <Select
  value={selectedRoleId ? String(selectedRoleId) : "all"}
  onValueChange={(val) =>
    handleRoleSelect(val === "all" ? "all" : Number(val))
  }
>
  <SelectTrigger className="w-48 border border-gray-300">
    <SelectValue placeholder="Filter by role" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="all">All Roles</SelectItem>
    {matrixRoles.map((role) => (
      <SelectItem key={role.role_id} value={String(role.role_id)}>
        {role.role_name}
      </SelectItem>
    ))}
  </SelectContent>
</Select>


                    </div>
                    <div className="flex items-center gap-2">
                      <Search className="h-4 w-4 text-gray-500" />
                      <Input
                        placeholder="Search permissions..."
                        value={permissionSearch}
                        onChange={(e) => setPermissionSearch(e.target.value)}
                        className="w-48 border border-gray-300"
                      />
                    </div>
                  </div>

                  {/* Save/Cancel Controls */}
                  {isEditMode && getChangesSummary() > 0 && (
                    <div className="flex items-center justify-between p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <div className="flex items-center gap-2">
                        <AlertTriangle className="h-4 w-4 text-blue-600" />
                        <span className="text-sm font-medium text-blue-900">
                          You have {getChangesSummary()} unsaved changes
                        </span>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          onClick={cancelPermissionChanges}
                          disabled={isSaving}
                        >
                          Cancel Changes
                        </Button>
                        <Button
                          onClick={savePermissionChanges}
                          disabled={isSaving}
                        >
                          {isSaving ? (
                            <>
                              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                              Saving...
                            </>
                          ) : (
                            <>
                              <Save className="h-4 w-4 mr-2" />
                              Save Changes
                            </>
                          )}
                        </Button>
                      </div>
                    </div>
                  )}

                  {/* Permissions Table */}
                  <div className="border-2 border-gray-200 rounded-lg overflow-hidden">
                    <ScrollArea className="h-[700px] w-full">
                      <Table>
                        <TableHeader>
                          <TableRow className="bg-gray-50">
                            <TableHead className="w-[250px] border-r border-gray-200 sticky left-0 bg-gray-50">
                              <div className="font-semibold">
                                Module / Permission
                              </div>
                            </TableHead>
                            {rolesToRender.map((role) => (
                              <TableHead
                                key={role.role_id}
                                className="text-center min-w-[140px] border-r border-gray-200"
                              >
                                <div className="flex flex-col items-center gap-1">
                                  <span className="font-medium">
                                    {role.role_name}
                                  </span>
                                  <Badge  className={getColorForRole(role.role_id)}>
                                    {role.role_type}
                                  </Badge>

                        
                                </div>
                              </TableHead>
                            ))}
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                        {matrixModules.map((module) => {
  const Icon = module.icon;
  // const modulePermissions = module.permissions;
 const modulePermissions = module.permissions;
  if (!modulePermissions || modulePermissions.length === 0) return null;

  // console.log("modulePermissions",modulePermissions)
  return (
    <React.Fragment key={module.id}>
      <TableRow className="bg-blue-50 border-t-2 border-blue-200">
        <TableCell
          colSpan={rolesToRender.length + 1}
          className="border-r border-gray-200"
        >
          <div className="flex items-center gap-2 font-semibold text-blue-900 p-2">
            <Icon className="h-5 w-5" />
            {module.name}
            <span className="text-xs font-normal text-blue-700">
              ({modulePermissions.length} permissions)
            </span>
          </div>
        </TableCell>
      </TableRow>

      {modulePermissions.map((permission) => (
        <TableRow key={`${module.id}-${permission.key}`} className="hover:bg-gray-50">
          <TableCell className="border-r border-gray-200 sticky left-0 bg-white">
            <div className="pl-6">
              <div className="font-medium text-sm">{permission.key}</div>
            </div>
          </TableCell>

          {rolesToRender.map((role) => {
            // Find the role's permission record for this module
            const roleModulePerm = role.permissions?.find(
              (p) => p.moduleName === module.name
            );

            // Check if the specific permission key (view, edit, create, delete) is true
            const hasPermission = roleModulePerm?.[permission.key] === true;

            return (
             <TableCell
  key={`${role.role_id}-${module.id}-${permission.key}`}
  className="text-center border-r border-gray-200"
>
  {isEditMode && role.role_type === "custom" ? (
    <button
      onClick={() =>
        toggleMatrixPermission(role.role_id, module.name, permission.key)
      }
      className={`p-1 rounded-full hover:bg-gray-100 transition-colors ${
        hasPermissionChange(role.role_id, module.name, permission.key)
          ? "ring-2 ring-blue-500"
          : ""
      }`}
    >
      {/* ✅ Instead of only `hasPermission`, check live state (changes override base) */}
      {getPermissionState(role.role_id, module.name, permission.key) ? (
        <CheckCircle
          className={`h-5 w-5 ${
            hasPermissionChange(role.role_id, module.name, permission.key)
              ? "text-blue-600"
              : "text-green-600"
          }`}
        />
      ) : (
        <XCircle
          className={`h-5 w-5 ${
            hasPermissionChange(role.role_id, module.name, permission.key)
              ? "text-blue-600"
              : "text-gray-300"
          }`}
        />
      )}
    </button>
  ) : (
    <div className="flex items-center justify-center">
      {hasPermission ? (
        <Check className="h-4 w-4 text-green-600" />
      ) : (
        <X className="h-4 w-4 text-gray-300" />
      )}
      {role.role_type === "system" && (
        <Lock className="h-3 w-3 text-gray-400 ml-1" />
      )}
    </div>
  )}
</TableCell>

            );
          })}
        </TableRow>
      ))}
    </React.Fragment>
  );
})}

                        </TableBody>
                      </Table>
                    </ScrollArea>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
      {/* </div> */}
    </>
  );
}

export default RolesPermissionsPage;
