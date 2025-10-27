"use client";
import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/app/(common)/(components)/(models)/dialog";
import { Badge } from "@/app/(common)/(components)/(models)/badge";
import { Button } from "@/app/(common)/(components)/(models)/button";
import { Input } from "@/app/(common)/(components)/(models)/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/app/(common)/(components)/(models)/select";
import { Label } from "@/app/(common)/(components)/(models)/label";
import { Checkbox } from "@/app/(common)/(components)/(models)/checkbox";
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "@/app/(common)/(components)/(models)/dropdown-menu";
import { PhoneNumberInput } from "@/app/(common)/(components)/PhoneNumberInput"; // Assuming this is your custom component
import { User, Phone, Building, Eye, UserPlus, Edit, Mail, ChevronDown } from "lucide-react";
import { toast } from "sonner";
import { createUsers, getUserById, updateUsers } from "../API/user-apis"; // Replace with your actual API functions
import {
roleOptions as globalRoleOptions,  fetchRolesforDropdown,
} from "../../roles-permissions/api/roles";
// Define initial form state
const CLEARFORM = {
  first_name: "",
  middle_name: "",
  last_name: "",
  users_business_email: "",
  phone_number: "",
  branch: [],
  role_id: "",
  designation_id: "",
  department_id: "",
  is_active: false,
  is_department_head: false,
};

// Define initial validation state
const CLEARVALIDATION = {
  first_name: "",
  middle_name: "",
  last_name: "",
  users_business_email: "",
  phone_number: "",
  role_id: "",
  designation_id: "",
  department_id: "",
};

// // Format branch display for view mode
// const formatBranches = (branchIds: (string | number)[], organizationBranches: { value: string | number; label: string }[]) => {
//   return branchIds.length > 0
//     ? branchIds.map((id) => organizationBranches.find((b) => b.value === id)?.label).filter(Boolean).join(", ") || "-"
//     : "-";
// };

const AddUser = ({
   open,
  onOpenChange,
  userId,
  view,
  refreshList,
}: {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  userId?: number | string | undefined | null;
  view?: boolean;
  refreshList: () => void;
}) => {
  const [formData, setFormData] = useState(CLEARFORM);
  const [validation, setValidation] = useState(CLEARVALIDATION);
  const [isSubmitting, setIsSubmitting] = useState(false);
const [roleOptions, setRoleOptions] = useState([]);

  // Close Modal
  const handleClose = () => {
    setFormData(CLEARFORM);
    setValidation(CLEARVALIDATION);
    if (onOpenChange) onOpenChange(false);
  };

  // Fetch user details for edit/view mode
  console.log("userId 5678:",userId);
  useEffect(() => {
    if (open && userId) {
          console.log("userId 1234:",userId);

      const fetchUserDetails = async () => {
        try {
          const userData = await getUserById(userId);
          console.log("userData:",userData);
          setFormData({
            first_name: userData?.first_name || "",
            middle_name: userData?.middle_name || "",
            last_name: userData?.last_name || "",
            users_business_email: userData?.users_business_email || "",
            phone_number: userData?.phone_number || "",
            branch: userData?.branch || [],
            role_id: userData?.role_id ? String(userData.role_id) : "",
            designation_id: userData?.designation_id ? String(userData.designation_id) : "",
            department_id: userData?.department_id ? String(userData.department_id) : "",
            is_active: userData?.is_active ?? false,
            is_department_head: userData?.is_department_head ?? false,
          });
        } catch (error) {
          console.warn("UserAddEditView", error);
          toast.error("Failed to fetch user details");
        }
      };
      fetchUserDetails();
    } else if (open && !userId) {
      setFormData(CLEARFORM);
      setValidation(CLEARVALIDATION);
    }
  }, [userId, open]);

  // Handle input changes
  const handleInputChange = (field: keyof typeof CLEARFORM, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));

    // Validate input
    let error = "";
    if (field === "first_name") {
      if (!value) error = "First Name is required.";
      else if (value.length < 2) error = "First Name must be at least 2 characters.";
    } else if (field === "middle_name" && value && value.length < 2) {
      error = "Middle Name must be at least 2 characters.";
    } else if (field === "last_name" && value && value.length < 2) {
      error = "Last Name must be at least 2 characters.";
    } else if (field === "users_business_email" && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      error = "Invalid email format.";
    } else if (field === "phone_number") {
      if (!value) error = "Phone Number is required.";
      else if (!/^\d{10}$/.test(value)) error = "Phone Number must be exactly 10 digits.";
    }

    setValidation((prev) => ({ ...prev, [field]: error }));
  };

  // Validate form
  const validateForm = () => {
    const errors = { ...CLEARVALIDATION };
    let isValid = true;

    if (!formData.first_name) {
      errors.first_name = "First Name is required.";
      isValid = false;
    } else if (formData.first_name.length < 2) {
      errors.first_name = "First Name must be at least 2 characters.";
      isValid = false;
    }

    if (formData.middle_name && formData.middle_name.length < 2) {
      errors.middle_name = "Middle Name must be at least 2 characters.";
      isValid = false;
    }

    if (formData.last_name && formData.last_name.length < 2) {
      errors.last_name = "Last Name must be at least 2 characters.";
      isValid = false;
    }

    if (formData.users_business_email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.users_business_email)) {
      errors.users_business_email = "Invalid email format.";
      isValid = false;
    }

    if (!formData.phone_number) {
      errors.phone_number = "Phone Number is required.";
      isValid = false;
    } else if (!/^\d{10}$/.test(formData.phone_number)) {
      errors.phone_number = "Phone Number must be exactly 10 digits.";
      isValid = false;
    }

    setValidation(errors);
    return isValid;
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (view) return;

    if (!validateForm()) {
      toast.warning("Please fix the errors in the form.");
      return;
    }

    setIsSubmitting(true);
    try {
      let result;
      if (userId) {
        // Update
        result = await updateUsers(formData, userId);
      } else {
        // Create
        result = await createUsers(formData);
      }

      // Handle Success
      if (result.status === 200 || result.status === 201) {
        toast.success(result.message || (userId ? "User updated successfully" : "User created successfully"));
        refreshList();
        setFormData(CLEARFORM);
        handleClose();
      } else {
        toast.warning(result.message || "Something went wrong");
      }
    } catch (error: any) {
      console.error("User form error:", error);
      const errorMessage =
        error.response?.data?.message || error.message || `Failed to ${userId ? "update" : "create"} user`;
      toast.error(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Dynamic dialog title and description
  const dialogTitle = view ? "View User" : userId ? "Edit User" : "Add New User";
  const dialogDescription = view
    ? "Complete information about the selected user."
    : userId
      ? "Update user details and information."
      : "Create a new user account with profile information.";
const [loadingRoles, setLoadingRoles] = useState(true);

useEffect(() => {
  const loadRoles = async () => {
    try {
      await fetchRolesforDropdown();
      setRoleOptions([...globalRoleOptions]);
    } finally {
      setLoadingRoles(false);
    }
  };
  loadRoles();
}, []);



  return (
    <Dialog open={open} onOpenChange={onOpenChange || handleClose}>
      <DialogContent className="!w-[70rem] !max-w-[90vw] max-h-[95vh]">
        <DialogHeader className="pb-3">
          <DialogTitle className="flex items-center gap-2">
            {view ? <Eye className="h-5 w-5 text-blue-600" /> : <UserPlus className="h-5 w-5 text-blue-600" />}
            {dialogTitle}
          </DialogTitle>
          <DialogDescription>{dialogDescription}</DialogDescription>
        </DialogHeader>

        {view && userId ? (
          <div className="overflow-y-auto max-h-[calc(95vh-200px)] pr-2">
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Full Name</p>
                  <p className="font-semibold">
                    {[
                      formData.first_name,
                      formData.last_name,
                      formData.middle_name
                    ]
                      .filter(Boolean) // removes null/undefined/empty
                      .join(" ") || "-"}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Email</p>
                  <p className="font-semibold">{formData.users_business_email || "-"}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Phone Number</p>
                  <p className="font-semibold">{formData.phone_number || "-"}</p>
                </div>
                {/* <div>
                  <p className="text-sm font-medium text-muted-foreground">Branch</p>
                  <p className="font-semibold">{formatBranches(formData.branch, organizationBranches)}</p>
                </div> */}
                {/* <div>
                  <p className="text-sm font-medium text-muted-foreground">Department</p>
                  <p className="font-semibold">
                    {formData.department_id
                      ? departmentOption.find((d) => String(d.value) === String(formData.department_id))?.label || "-"
                      : "-"}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Designation</p>
                  <p className="font-semibold">
                    {formData.designation_id
                      ? designationOptions.find((d) => String(d.value) === String(formData.designation_id))?.label || "-"
                      : "-"}
                  </p>
                </div> */}
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Role</p>
                  <p className="font-semibold">
                    {formData.role_id
                      ? roleOptions.find((r) => String(r.value) === String(formData.role_id))?.label || "-"
                      : "-"}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Status</p>
                  <Badge
                    variant={formData.is_active ? "default" : "secondary"}
                    className={
                      formData.is_active
                        ? "bg-green-100 text-green-800 hover:bg-green-200"
                        : "bg-red-100 text-red-800 hover:bg-red-200"
                    }
                  >
                    {formData.is_active ? "Active" : "Inactive"}
                  </Badge>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Department Head</p>
                  <p className="font-semibold">{formData.is_department_head ? "Yes" : "No"}</p>
                </div>
              </div>
            </div>
            <DialogFooter className="mt-4 pt-3 border-t border-gray-200">
              <Button type="button" variant="outline" onClick={handleClose}>
                Close
              </Button>
              {/* <Button
                onClick={() => {
                  if (onOpenChange) onOpenChange(false);
                  if (userId) {
                    // Trigger edit mode (parent component should handle this)
                    onOpenChange?.(true);
                  }
                }}
                className="bg-blue-600 hover:bg-blue-700"
              >
                <Edit className="h-4 w-4 mr-2" />
                Edit User
              </Button> */}
            </DialogFooter>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="overflow-y-auto max-h-[calc(95vh-200px)] pr-2">
              <div className="space-y-4">
                {/* Personal & Contact Information */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Personal Information */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 pb-1 border-b border-gray-200">
                      <User className="h-4 w-4 text-blue-600" />
                      <h3 className="font-medium text-gray-900">Personal Information</h3>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <Label htmlFor="first_name" className="text-sm font-medium">
                          First Name <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="first_name"
                          value={formData.first_name}
                          onChange={(e) => handleInputChange("first_name", e.target.value.trim())}
                          placeholder="First name"
                          className="h-9 border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                        />
                        {validation.first_name && <p className="text-red-500 text-sm">{validation.first_name}</p>}
                      </div>
                      <div className="space-y-1">
                        <Label htmlFor="middle_name" className="text-sm font-medium">
                          Middle Name
                        </Label>
                        <Input
                          id="middle_name"
                          value={formData.middle_name}
                          onChange={(e) => handleInputChange("middle_name", e.target.value.trim())}
                          placeholder="Middle name"
                          className="h-9 border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                        />
                        {validation.middle_name && <p className="text-red-500 text-sm">{validation.middle_name}</p>}
                      </div>
                    </div>
                    <div className="grid grid-cols-1 gap-3">
                      <div className="space-y-1">
                        <Label htmlFor="last_name" className="text-sm font-medium">
                          Last Name
                        </Label>
                        <Input
                          id="last_name"
                          value={formData.last_name}
                          onChange={(e) => handleInputChange("last_name", e.target.value.trim())}
                          placeholder="Last name"
                          className="h-9 border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                        />
                        {validation.last_name && <p className="text-red-500 text-sm">{validation.last_name}</p>}
                      </div>
                    </div>
                  </div>
                  {/* Contact Information */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 pb-1 border-b border-gray-200">
                      <Phone className="h-4 w-4 text-green-600" />
                      <h3 className="font-medium text-gray-900">Contact Information</h3>
                    </div>
                    <div className="space-y-1">
                      <Label htmlFor="users_business_email" className="text-sm font-medium">
                        Email
                      </Label>
                      <Input
                        id="users_business_email"
                        type="email"
                        value={formData.users_business_email}
                        onChange={(e) => handleInputChange("users_business_email", e.target.value.trim())}
                        placeholder="user@norbik.com"
                        className="h-9 border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                      />
                      {validation.users_business_email && (
                        <p className="text-red-500 text-sm">{validation.users_business_email}</p>
                      )}
                    </div>
                    <div className="space-y-1">
                      <Label htmlFor="phone_number" className="text-sm font-medium">
                        Phone Number <span className="text-red-500">*</span>
                      </Label>
                      <PhoneNumberInput
                        value={formData.phone_number}
                        onChange={(value) => handleInputChange("phone_number", value.trim())}
                        placeholder="Phone number"
                        className="h-9 border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                        defaultCountry="IND"
                      />
                      {validation.phone_number && <p className="text-red-500 text-sm">{validation.phone_number}</p>}
                    </div>
                  </div>
                </div>
                {/* Organization Information */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2 pb-1 border-b border-gray-200">
                    <Building className="h-4 w-4 text-purple-600" />
                    <h3 className="font-medium text-gray-900">Organization Information</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="space-y-1">
                      <Label htmlFor="role_id" className="text-sm font-medium">
                        Role
                      </Label>
                      <Select
  value={formData.role_id ? String(formData.role_id) : ""}
  onValueChange={(value) => handleInputChange("role_id", value)}
>
  <SelectTrigger className="h-9 border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500">
    <SelectValue placeholder="Select role" />
  </SelectTrigger>
  <SelectContent>
  {loadingRoles ? (
    <div className="p-2 text-gray-500 text-sm">Loading roles...</div>
  ) : roleOptions.length > 0 ? (
    roleOptions.map((role) => (
      <SelectItem key={role.value} value={String(role.value)}>
        {role.label}
      </SelectItem>
    ))
  ) : (
    <div className="p-2 text-gray-500 text-sm">No roles available</div>
  )}
</SelectContent>
</Select>

                    </div>
                  </div>
                </div>
               
              </div>
            </div>
            <DialogFooter className="mt-4 pt-3 border-t border-gray-200">
              <Button type="button" variant="outline" onClick={handleClose} disabled={isSubmitting}>
                {view ? "Close" : "Cancel"}
              </Button>
              {!view && (
                <Button
                  type="submit"
                  disabled={isSubmitting || !formData.first_name}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                      {userId ? "Updating User..." : "Sending Invitation..."}
                    </>
                  ) : (
                    <>
                      {userId ? (
                        "Update User"
                      ) : (
                        <>
                          <Mail className="h-4 w-4 mr-2" />
                          Send Invitation
                        </>
                      )}
                    </>
                  )}
                </Button>
              )}
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default AddUser;