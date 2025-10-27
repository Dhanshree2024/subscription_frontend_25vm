import React, { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../(components)/(models)/card";
import { Button } from "../(components)/(models)/button";
import { Input } from "../(components)/(models)/input";
import { Label } from "../(components)/(models)/label";
import { Badge } from "../(components)/(models)/badge";
import { Switch } from "../(components)/(models)/switch";
import { Separator } from "../(components)/(models)/separator";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../(components)/(models)/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../(components)/(models)/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../(components)/(models)/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../(components)/(models)/table";
import { ScrollArea } from "../(components)/(models)/scroll-area";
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
} from "../(components)/(models)/alert-dialog";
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
  type: "system" | "custom";
  userCount: number;
  permissions: string[];
  color: string;
}

interface User {
  id: string;
  name: string;
  email: string;
  roleId: string;
  status: "active" | "inactive";
  lastActive: string;
}

export function RolesPermissionsPage() {
  const [activeTab, setActiveTab] = useState("roles");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [isCreateRoleOpen, setIsCreateRoleOpen] = useState(false);
  const [isEditRoleOpen, setIsEditRoleOpen] = useState(false);
  const [filterModule, setFilterModule] = useState("all");
  const [isDeleting, setIsDeleting] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [permissionChanges, setPermissionChanges] = useState<
    Record<string, Record<string, boolean>>
  >({});
  const [filterRole, setFilterRole] = useState("all");
  const [permissionSearch, setPermissionSearch] = useState("");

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

  const [roles, setRoles] = useState<Role[]>([
    {
      id: "1",
      name: "Super Admin",
      description: "Full access to all system features and settings",
      type: "system",
      userCount: 2,
      permissions: modules.flatMap((m) => m.permissions.map((p) => p.id)),
      color: "bg-purple-100 text-purple-800",
    },
    {
      id: "2",
      name: "Admin",
      description: "Administrative access with some restrictions",
      type: "system",
      userCount: 5,
      permissions: [
        "assets.view",
        "assets.create",
        "assets.edit",
        "assets.export",
        "users.view",
        "users.create",
        "users.edit",
        "reports.view",
        "reports.create",
        "reports.export",
        "settings.view",
        "org.view",
        "org.edit",
      ],
      color: "bg-blue-100 text-blue-800",
    },
    {
      id: "3",
      name: "Asset Manager",
      description: "Full access to asset management features",
      type: "custom",
      userCount: 8,
      permissions: [
        "assets.view",
        "assets.create",
        "assets.edit",
        "assets.delete",
        "assets.export",
        "assets.import",
        "reports.view",
        "reports.create",
        "reports.export",
      ],
      color: "bg-green-100 text-green-800",
    },
    {
      id: "4",
      name: "Viewer",
      description: "Read-only access to system information",
      type: "custom",
      userCount: 15,
      permissions: ["assets.view", "reports.view", "users.view"],
      color: "bg-gray-100 text-gray-800",
    },
    {
      id: "5",
      name: "Department Head",
      description: "Manage departmental assets and users",
      type: "custom",
      userCount: 6,
      permissions: [
        "assets.view",
        "assets.create",
        "assets.edit",
        "assets.export",
        "users.view",
        "users.edit",
        "reports.view",
        "reports.create",
      ],
      color: "bg-orange-100 text-orange-800",
    },
  ]);

  const users: User[] = [
    {
      id: "1",
      name: "John Doe",
      email: "john@company.com",
      roleId: "1",
      status: "active",
      lastActive: "2 minutes ago",
    },
    {
      id: "2",
      name: "Jane Smith",
      email: "jane@company.com",
      roleId: "2",
      status: "active",
      lastActive: "1 hour ago",
    },
    {
      id: "3",
      name: "Mike Johnson",
      email: "mike@company.com",
      roleId: "3",
      status: "active",
      lastActive: "3 hours ago",
    },
    {
      id: "4",
      name: "Sarah Wilson",
      email: "sarah@company.com",
      roleId: "4",
      status: "inactive",
      lastActive: "2 days ago",
    },
    {
      id: "5",
      name: "Tom Brown",
      email: "tom@company.com",
      roleId: "5",
      status: "active",
      lastActive: "5 minutes ago",
    },
  ];

  const [newRole, setNewRole] = useState({
    name: "",
    description: "",
    permissions: [] as string[],
  });

  const [editingRole, setEditingRole] = useState({
    id: "",
    name: "",
    description: "",
    permissions: [] as string[],
  });

  const filteredRoles = roles.filter(
    (role) =>
      role.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      role.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Filter roles for matrix view
  const matrixRoles = roles.filter(
    (role) => filterRole === "all" || role.id === filterRole
  );

  // Filter modules and permissions for matrix view
  const matrixModules = modules.filter(
    (module) => filterModule === "all" || module.id === filterModule
  );

  // Filter permissions by search
  const filteredPermissions = (module: Module) => {
    if (!permissionSearch) return module.permissions;
    return module.permissions.filter(
      (permission) =>
        permission.name
          .toLowerCase()
          .includes(permissionSearch.toLowerCase()) ||
        permission.description
          .toLowerCase()
          .includes(permissionSearch.toLowerCase())
    );
  };

  const handleCreateRole = async () => {
    if (!newRole.name.trim()) {
      toast.error("Role name is required");
      return;
    }

    setIsSaving(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      const roleColors = [
        "bg-purple-100 text-purple-800",
        "bg-blue-100 text-blue-800",
        "bg-green-100 text-green-800",
        "bg-orange-100 text-orange-800",
        "bg-indigo-100 text-indigo-800",
        "bg-pink-100 text-pink-800",
      ];

      const newRoleData: Role = {
        id: (roles.length + 1).toString(),
        name: newRole.name,
        description: newRole.description,
        type: "custom",
        userCount: 0,
        permissions: newRole.permissions,
        color: roleColors[Math.floor(Math.random() * roleColors.length)],
      };

      setRoles([...roles, newRoleData]);
      setIsCreateRoleOpen(false);
      setNewRole({ name: "", description: "", permissions: [] });

      toast.success("Role Created Successfully", {
        description: `Role "${newRole.name}" has been created with ${newRole.permissions.length} permissions.`,
        duration: 4000,
        style: {
          backgroundColor: "#0068FF",
          border: "1px solid #0080FF",
          color: "#FFFFFF",
        },
      });
    } catch (error) {
      toast.error("Failed to create role", {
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

  const handleEditRole = (role: Role) => {
    setEditingRole({
      id: role.id,
      name: role.name,
      description: role.description,
      permissions: [...role.permissions],
    });
    setIsEditRoleOpen(true);
  };

  const handleSaveEditRole = async () => {
    if (!editingRole.name.trim()) {
      toast.error("Role name is required");
      return;
    }

    setIsSaving(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      const updatedRoles = roles.map((role) =>
        role.id === editingRole.id
          ? {
              ...role,
              name: editingRole.name,
              description: editingRole.description,
              permissions: editingRole.permissions,
            }
          : role
      );

      setRoles(updatedRoles);
      setIsEditRoleOpen(false);

      toast.success("Role Updated Successfully", {
        description: `Role "${editingRole.name}" has been updated with ${editingRole.permissions.length} permissions.`,
        duration: 4000,
        style: {
          backgroundColor: "#0068FF",
          border: "1px solid #0080FF",
          color: "#FFFFFF",
        },
      });
    } catch (error) {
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
    const roleToDelete = roles.find((r) => r.id === roleId);
    if (!roleToDelete) return;

    setIsDeleting(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      const updatedRoles = roles.filter((role) => role.id !== roleId);
      setRoles(updatedRoles);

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

  const toggleEditRolePermission = (permissionId: string) => {
    togglePermission(permissionId, editingRole.permissions, (perms) =>
      setEditingRole({ ...editingRole, permissions: perms })
    );
  };

  const toggleMatrixPermission = (roleId: string, permissionId: string) => {
    if (!isEditMode) return;

    const role = roles.find((r) => r.id === roleId);
    if (!role) return;

    const currentHasPermission = role.permissions.includes(permissionId);

    setPermissionChanges((prev) => ({
      ...prev,
      [roleId]: {
        ...prev[roleId],
        [permissionId]: !currentHasPermission,
      },
    }));
  };

  const hasPermissionChange = (roleId: string, permissionId: string) => {
    return (
      permissionChanges[roleId] &&
      permissionChanges[roleId][permissionId] !== undefined
    );
  };

  const getPermissionState = (roleId: string, permissionId: string) => {
    const role = roles.find((r) => r.id === roleId);
    if (!role) return false;

    if (hasPermissionChange(roleId, permissionId)) {
      return permissionChanges[roleId][permissionId];
    }

    return role.permissions.includes(permissionId);
  };

  const savePermissionChanges = async () => {
    setIsSaving(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      let changeCount = 0;
      const updatedRoles = roles.map((role) => {
        const roleChanges = permissionChanges[role.id];
        if (!roleChanges) return role;

        const newPermissions = [...role.permissions];

        Object.entries(roleChanges).forEach(([permissionId, shouldHave]) => {
          if (shouldHave && !newPermissions.includes(permissionId)) {
            newPermissions.push(permissionId);
            changeCount++;
          } else if (!shouldHave && newPermissions.includes(permissionId)) {
            const index = newPermissions.indexOf(permissionId);
            newPermissions.splice(index, 1);
            changeCount++;
          }
        });

        return {
          ...role,
          permissions: newPermissions,
        };
      });

      setRoles(updatedRoles);
      setPermissionChanges({});
      setIsEditMode(false);

      toast.success("Permissions Updated Successfully", {
        description: `${changeCount} permission changes have been saved.`,
        duration: 4000,
        style: {
          backgroundColor: "#0068FF",
          border: "1px solid #0080FF",
          color: "#FFFFFF",
        },
      });
    } catch (error) {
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
    const module = modules.find((m) => m.id === moduleId);
    if (!module) return;

    const modulePermissionIds = module.permissions.map((p) => p.id);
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

  const getChangesSummary = () => {
    let totalChanges = 0;
    Object.values(permissionChanges).forEach((roleChanges) => {
      totalChanges += Object.keys(roleChanges).length;
    });
    return totalChanges;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-6 py-8">
        {/* Header */}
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
                    Create Role
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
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

                    <div>
                      <h4 className="font-semibold text-lg mb-4">
                        Permissions by Module
                      </h4>
                      <div className="space-y-6">
                        {modules.map((module) => {
                          const Icon = module.icon;
                          const modulePermissionIds = module.permissions.map(
                            (p) => p.id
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
                                <div className="grid grid-cols-2 gap-3">
                                  {module.permissions.map((permission) => (
                                    <div
                                      key={permission.id}
                                      className="flex items-center space-x-2"
                                    >
                                      <Switch
                                        id={permission.id}
                                        checked={newRole.permissions.includes(
                                          permission.id
                                        )}
                                        onCheckedChange={() =>
                                          toggleNewRolePermission(permission.id)
                                        }
                                      />
                                      <div className="flex-1">
                                        <Label
                                          htmlFor={permission.id}
                                          className="text-sm font-medium"
                                        >
                                          {permission.name}
                                        </Label>
                                        <p className="text-xs text-gray-500">
                                          {permission.description}
                                        </p>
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
          <TabsList className="grid w-full grid-cols-3">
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
            <TabsTrigger value="users" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              User Assignment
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
                  {filteredRoles.map((role) => (
                    <Card
                      key={role.id}
                      className="border-l-4 border-l-blue-500"
                    >
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="font-semibold text-lg">
                                {role.name}
                              </h3>
                              <Badge className={role.color}>
                                {role.type === "system" ? "System" : "Custom"}
                              </Badge>
                              {role.name === "Super Admin" && (
                                <Crown className="h-4 w-4 text-yellow-500" />
                              )}
                            </div>
                            <p className="text-gray-600 mb-3">
                              {role.description}
                            </p>
                            <div className="flex items-center gap-4 text-sm text-gray-500">
                              <span className="flex items-center gap-1">
                                <Users className="h-4 w-4" />
                                {role.userCount} users
                              </span>
                              <span className="flex items-center gap-1">
                                <Shield className="h-4 w-4" />
                                {role.permissions.length} permissions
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
                            {role.type === "custom" && (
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
                                        {role.name}" role? This action cannot be
                                        undone and will affect {role.userCount}{" "}
                                        users.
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
                                            {role.permissions.length}{" "}
                                            permissions
                                          </span>
                                        </div>
                                      </div>
                                    </div>
                                    <AlertDialogFooter>
                                      <AlertDialogCancel disabled={isDeleting}>
                                        Cancel
                                      </AlertDialogCancel>
                                      <AlertDialogAction
                                        onClick={() =>
                                          handleDeleteRole(role.id)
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
            {selectedRole && (
              <Dialog
                open={!!selectedRole}
                onOpenChange={() => setSelectedRole(null)}
              >
                <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                      <Shield className="h-5 w-5" />
                      {selectedRole.name} - Role Details
                    </DialogTitle>
                    <DialogDescription>
                      View detailed permissions and settings for this role.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-6 py-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label>Role Type</Label>
                        <Badge className={selectedRole.color}>
                          {selectedRole.type === "system"
                            ? "System Role"
                            : "Custom Role"}
                        </Badge>
                      </div>
                      <div>
                        <Label>Users Assigned</Label>
                        <p className="text-sm text-gray-600">
                          {selectedRole.userCount} users
                        </p>
                      </div>
                    </div>

                    <div>
                      <Label>Description</Label>
                      <p className="text-sm text-gray-600">
                        {selectedRole.description}
                      </p>
                    </div>

                    <div>
                      <Label className="text-base font-semibold">
                        Permissions by Module
                      </Label>
                      <div className="space-y-4 mt-3">
                        {modules.map((module) => {
                          const modulePermissions = getPermissionsByModule(
                            module.id,
                            selectedRole.permissions
                          );
                          const Icon = module.icon;

                          if (modulePermissions.length === 0) return null;

                          return (
                            <Card
                              key={module.id}
                              className="border-2 border-gray-200"
                            >
                              <CardHeader className="pb-2">
                                <CardTitle className="flex items-center gap-2 text-base">
                                  <Icon className="h-4 w-4" />
                                  {module.name}
                                </CardTitle>
                              </CardHeader>
                              <CardContent>
                                <div className="grid grid-cols-2 gap-2">
                                  {modulePermissions.map((permission) => (
                                    <div
                                      key={permission.id}
                                      className="flex items-center gap-2"
                                    >
                                      <Check className="h-4 w-4 text-green-600" />
                                      <span className="text-sm">
                                        {permission.name}
                                      </span>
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
                      onClick={() => setSelectedRole(null)}
                    >
                      Close
                    </Button>
                    {selectedRole.type === "custom" && (
                      <Button
                        onClick={() => {
                          setSelectedRole(null);
                          handleEditRole(selectedRole);
                        }}
                      >
                        <Edit className="h-4 w-4 mr-2" />
                        Edit Role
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
                      Permissions by Module
                    </h4>
                    <div className="space-y-6">
                      {modules.map((module) => {
                        const Icon = module.icon;
                        const modulePermissionIds = module.permissions.map(
                          (p) => p.id
                        );
                        const hasAllPermissions = modulePermissionIds.every(
                          (id) => editingRole.permissions.includes(id)
                        );
                        const hasPartialPermissions =
                          modulePermissionIds.some((id) =>
                            editingRole.permissions.includes(id)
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
                                      selectAllModulePermissions(
                                        module.id,
                                        true
                                      )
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
                              <div className="grid grid-cols-2 gap-3">
                                {module.permissions.map((permission) => (
                                  <div
                                    key={permission.id}
                                    className="flex items-center space-x-2"
                                  >
                                    <Switch
                                      id={`edit-${permission.id}`}
                                      checked={editingRole.permissions.includes(
                                        permission.id
                                      )}
                                      onCheckedChange={() =>
                                        toggleEditRolePermission(permission.id)
                                      }
                                    />
                                    <div className="flex-1">
                                      <Label
                                        htmlFor={`edit-${permission.id}`}
                                        className="text-sm font-medium"
                                      >
                                        {permission.name}
                                      </Label>
                                      <p className="text-xs text-gray-500">
                                        {permission.description}
                                      </p>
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
                    onClick={() => setIsEditRoleOpen(false)}
                    disabled={isSaving}
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handleSaveEditRole}
                    disabled={isSaving || !editingRole.name.trim()}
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
                          {modules.map((module) => (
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
                      <Select value={filterRole} onValueChange={setFilterRole}>
                        <SelectTrigger className="w-48 border border-gray-300">
                          <SelectValue placeholder="Filter by role" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Roles</SelectItem>
                          {roles.map((role) => (
                            <SelectItem key={role.id} value={role.id}>
                              {role.name}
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
                            {matrixRoles.map((role) => (
                              <TableHead
                                key={role.id}
                                className="text-center min-w-[140px] border-r border-gray-200"
                              >
                                <div className="flex flex-col items-center gap-1">
                                  <span className="font-medium">
                                    {role.name}
                                  </span>
                                  <Badge className={`${role.color} text-xs`}>
                                    {role.type}
                                  </Badge>
                                </div>
                              </TableHead>
                            ))}
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {matrixModules.map((module) => {
                            const Icon = module.icon;
                            const modulePermissions =
                              filteredPermissions(module);

                            if (modulePermissions.length === 0) return null;

                            return (
                              <React.Fragment key={module.id}>
                                <TableRow className="bg-blue-50 border-t-2 border-blue-200">
                                  <TableCell
                                    colSpan={matrixRoles.length + 1}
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
                                  <TableRow
                                    key={permission.id}
                                    className="hover:bg-gray-50"
                                  >
                                    <TableCell className="border-r border-gray-200 sticky left-0 bg-white">
                                      <div className="pl-6">
                                        <div className="font-medium text-sm">
                                          {permission.name}
                                        </div>
                                        <div className="text-xs text-gray-500 mt-1">
                                          {permission.description}
                                        </div>
                                      </div>
                                    </TableCell>
                                    {matrixRoles.map((role) => {
                                      const hasPermission = getPermissionState(
                                        role.id,
                                        permission.id
                                      );
                                      const hasChange = hasPermissionChange(
                                        role.id,
                                        permission.id
                                      );

                                      return (
                                        <TableCell
                                          key={role.id}
                                          className="text-center border-r border-gray-200"
                                        >
                                          <div className="flex items-center justify-center">
                                            {isEditMode &&
                                            role.type === "custom" ? (
                                              <button
                                                onClick={() =>
                                                  toggleMatrixPermission(
                                                    role.id,
                                                    permission.id
                                                  )
                                                }
                                                className={`p-1 rounded-full hover:bg-gray-100 transition-colors ${
                                                  hasChange
                                                    ? "ring-2 ring-blue-500"
                                                    : ""
                                                }`}
                                              >
                                                {hasPermission ? (
                                                  <CheckCircle
                                                    className={`h-5 w-5 ${
                                                      hasChange
                                                        ? "text-blue-600"
                                                        : "text-green-600"
                                                    }`}
                                                  />
                                                ) : (
                                                  <XCircle
                                                    className={`h-5 w-5 ${
                                                      hasChange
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
                                                {role.type === "system" && (
                                                  <Lock className="h-3 w-3 text-gray-400 ml-1" />
                                                )}
                                              </div>
                                            )}
                                          </div>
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

          {/* Users Tab */}
          <TabsContent value="users" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>User Role Assignment</CardTitle>
                    <CardDescription>
                      Manage user role assignments and access levels
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                      <Input
                        placeholder="Search users..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10 w-64 border border-gray-300"
                      />
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>User</TableHead>
                      <TableHead>Current Role</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Last Active</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredUsers.map((user) => {
                      const userRole = getRoleById(user.roleId);
                      return (
                        <TableRow key={user.id}>
                          <TableCell>
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                                <User className="h-4 w-4 text-blue-600" />
                              </div>
                              <div>
                                <div className="font-medium">{user.name}</div>
                                <div className="text-sm text-gray-500">
                                  {user.email}
                                </div>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            {userRole && (
                              <Badge className={userRole.color}>
                                {userRole.name}
                              </Badge>
                            )}
                          </TableCell>
                          <TableCell>
                            <Badge
                              variant={
                                user.status === "active"
                                  ? "default"
                                  : "secondary"
                              }
                            >
                              {user.status}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-sm text-gray-500">
                            {user.lastActive}
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex items-center justify-end gap-2">
                              <Select defaultValue={user.roleId}>
                                <SelectTrigger className="w-32">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  {roles.map((role) => (
                                    <SelectItem key={role.id} value={role.id}>
                                      {role.name}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <Button variant="outline" size="sm">
                                <UserCog className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
