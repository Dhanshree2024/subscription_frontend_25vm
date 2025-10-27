import { useState, useEffect } from "react";
import { useTheme } from "./ThemeProvider";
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
import { Textarea } from "../(components)/(models)/textarea";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "../(components)/(models)/avatar";
import { Badge } from "../(components)/(models)/badge";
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
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../(components)/(models)/dialog";
import { Switch } from "../(components)/(models)/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../(components)/(models)/select";
import { toast } from "sonner";
import {
  ArrowLeft,
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Shield,
  Edit,
  Save,
  X,
  Camera,
  Building,
  Briefcase,
  Clock,
  CheckCircle,
  AlertTriangle,
  Settings,
  Key,
  Bell,
  Globe,
  Palette,
  Sun,
  Moon,
  Monitor,
  Paintbrush,
  RefreshCw,
  FileText,
  Cpu,
  Mouse,
  Keyboard,
  Zap,
  Smartphone,
  Tablet,
  Laptop,
  Package,
  Info,
  HardDrive,
} from "lucide-react";

interface UserProfilePageProps {
  onBackToDashboard: () => void;
}

interface ThemePreset {
  name: string;
  primaryColor: string;
  description: string;
}

interface Asset {
  id: string;
  name: string;
  icon: any;
  quantity: number;
  configuration: {
    model?: string;
    specifications?: string;
    serialNumber?: string;
    assignedDate?: string;
    status?: string;
    warranty?: string;
  };
}

const themePresets: ThemePreset[] = [
  {
    name: "Ocean Blue",
    primaryColor: "#0068FF",
    description: "Default ocean blue theme",
  },
  {
    name: "Forest Green",
    primaryColor: "#22C55E",
    description: "Natural forest green",
  },
  {
    name: "Sunset Orange",
    primaryColor: "#F97316",
    description: "Warm sunset orange",
  },
  {
    name: "Purple Rain",
    primaryColor: "#8B5CF6",
    description: "Elegant purple theme",
  },
  { name: "Rose Pink", primaryColor: "#EC4899", description: "Soft rose pink" },
  {
    name: "Emerald",
    primaryColor: "#10B981",
    description: "Vibrant emerald green",
  },
  {
    name: "Crimson Red",
    primaryColor: "#EF4444",
    description: "Bold crimson red",
  },
  {
    name: "Amber Gold",
    primaryColor: "#F59E0B",
    description: "Rich amber gold",
  },
];

export function UserProfilePage({ onBackToDashboard }: UserProfilePageProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [showPasswordDialog, setShowPasswordDialog] = useState(false);
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [passwordErrors, setPasswordErrors] = useState<{
    [key: string]: string;
  }>({});

  // Use theme context
  const {
    theme: themeMode,
    primaryColor: customPrimaryColor,
    setTheme,
    setPrimaryColor,
  } = useTheme();
  const [selectedPreset, setSelectedPreset] = useState("Ocean Blue");

  // Mock user data
  const [userProfile, setUserProfile] = useState({
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@company.com",
    phone: "+1 (555) 123-4567",
    department: "IT Department",
    position: "Asset Manager",
    location: "Office A",
    joinDate: "2022-03-15",
    employeeId: "EMP-001",
    manager: "Sarah Wilson",
    bio: "Experienced asset manager with 5+ years in IT asset lifecycle management. Specializes in hardware procurement, software licensing, and compliance tracking.",
    avatar: "", // Empty for now, will show initials
    lastLogin: "2025-01-02 14:30",
    accountStatus: "Active",
    permissions: [
      "Asset Management",
      "User Management",
      "Reporting",
      "System Configuration",
    ],
  });

  // Mock allotted assets data
  const [allottedAssets, setAllottedAssets] = useState<Asset[]>([
    {
      id: "1",
      name: "Monitor",
      icon: Monitor,
      quantity: 2,
      configuration: {
        model: "Dell UltraSharp U2720Q",
        specifications: '27" 4K USB-C Hub Monitor',
        serialNumber: "DL001234567",
        assignedDate: "2024-01-15",
        status: "Active",
        warranty: "3 Years",
      },
    },
    {
      id: "2",
      name: "CPU",
      icon: Cpu,
      quantity: 1,
      configuration: {
        model: "Dell OptiPlex 7090",
        specifications: "Intel i7-11700, 16GB RAM, 512GB SSD",
        serialNumber: "DL789012345",
        assignedDate: "2024-01-15",
        status: "Active",
        warranty: "3 Years",
      },
    },
    {
      id: "3",
      name: "Mouse",
      icon: Mouse,
      quantity: 1,
      configuration: {
        model: "Logitech MX Master 3",
        specifications: "Wireless, Ergonomic, 4000 DPI",
        serialNumber: "LG456789012",
        assignedDate: "2024-01-15",
        status: "Active",
        warranty: "2 Years",
      },
    },
    {
      id: "4",
      name: "Keyboard",
      icon: Keyboard,
      quantity: 1,
      configuration: {
        model: "Logitech MX Keys",
        specifications: "Wireless, Backlit, Multi-device",
        serialNumber: "LG123456789",
        assignedDate: "2024-01-15",
        status: "Active",
        warranty: "2 Years",
      },
    },
    {
      id: "5",
      name: "UPS",
      icon: Zap,
      quantity: 1,
      configuration: {
        model: "APC Back-UPS Pro 1500",
        specifications: "1500VA/900W, 10 Outlets",
        serialNumber: "APC987654321",
        assignedDate: "2024-01-15",
        status: "Active",
        warranty: "3 Years",
      },
    },
    {
      id: "6",
      name: "Mobile",
      icon: Smartphone,
      quantity: 1,
      configuration: {
        model: "iPhone 14 Pro",
        specifications: "256GB, Space Black",
        serialNumber: "APL654321098",
        assignedDate: "2024-02-01",
        status: "Active",
        warranty: "1 Year",
      },
    },
    {
      id: "7",
      name: "Tablet",
      icon: Tablet,
      quantity: 1,
      configuration: {
        model: 'iPad Pro 12.9"',
        specifications: "512GB, WiFi + Cellular, Space Gray",
        serialNumber: "APL321098765",
        assignedDate: "2024-02-15",
        status: "Active",
        warranty: "1 Year",
      },
    },
    {
      id: "8",
      name: "Laptop",
      icon: Laptop,
      quantity: 1,
      configuration: {
        model: 'MacBook Pro 16"',
        specifications: "M3 Max, 32GB RAM, 1TB SSD",
        serialNumber: "APL098765432",
        assignedDate: "2024-01-10",
        status: "Active",
        warranty: "1 Year",
      },
    },
  ]);

  const [editForm, setEditForm] = useState(userProfile);

  // Load preset preference on component mount
  useEffect(() => {
    const savedPreset = localStorage.getItem("selectedPreset") || "Ocean Blue";
    setSelectedPreset(savedPreset);
  }, []);

  const handleThemeModeChange = (mode: "light" | "dark" | "system") => {
    setTheme(mode);

    toast.success("Theme Mode Updated", {
      description: `Switched to ${mode} mode`,
      duration: 2000,
    });
  };

  const handlePrimaryColorChange = (color: string) => {
    setPrimaryColor(color);

    // Find matching preset or set to custom
    const matchingPreset = themePresets.find(
      (preset) => preset.primaryColor.toLowerCase() === color.toLowerCase()
    );
    const presetName = matchingPreset ? matchingPreset.name : "Custom";
    setSelectedPreset(presetName);
    localStorage.setItem("selectedPreset", presetName);
  };

  const handlePresetChange = (presetName: string) => {
    const preset = themePresets.find((p) => p.name === presetName);
    if (preset) {
      setSelectedPreset(presetName);
      setPrimaryColor(preset.primaryColor);
      localStorage.setItem("selectedPreset", presetName);

      toast.success("Theme Applied", {
        description: `Applied ${preset.name} theme`,
        duration: 2000,
      });
    }
  };

  const resetToDefault = () => {
    const defaultColor = "#0068FF";
    const defaultMode = "system";
    const defaultPreset = "Ocean Blue";

    setTheme(defaultMode);
    setPrimaryColor(defaultColor);
    setSelectedPreset(defaultPreset);

    localStorage.setItem("selectedPreset", defaultPreset);

    toast.success("Theme Reset", {
      description: "Restored default theme settings",
      duration: 2000,
    });
  };

  const handleEditToggle = () => {
    if (isEditing) {
      setEditForm(userProfile); // Reset form if cancelling
    }
    setIsEditing(!isEditing);
  };

  const handleSave = () => {
    setUserProfile(editForm);
    setIsEditing(false);
  };

  const handleInputChange = (field: string, value: string) => {
    setEditForm((prev) => ({ ...prev, [field]: value }));
  };

  const handlePasswordChange = (field: string, value: string) => {
    setPasswordForm((prev) => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (passwordErrors[field]) {
      setPasswordErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const validatePassword = () => {
    const errors: { [key: string]: string } = {};

    if (!passwordForm.currentPassword) {
      errors.currentPassword = "Current password is required";
    }

    if (!passwordForm.newPassword) {
      errors.newPassword = "New password is required";
    } else if (passwordForm.newPassword.length < 8) {
      errors.newPassword = "Password must be at least 8 characters long";
    }

    if (!passwordForm.confirmPassword) {
      errors.confirmPassword = "Please confirm your new password";
    } else if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      errors.confirmPassword = "Passwords do not match";
    }

    if (passwordForm.currentPassword === passwordForm.newPassword) {
      errors.newPassword =
        "New password must be different from current password";
    }

    setPasswordErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handlePasswordSubmit = () => {
    if (validatePassword()) {
      // Simulate password change
      console.log("Changing password...");

      // Show success toast
      toast.success("Password Changed Successfully", {
        description:
          "Your password has been updated successfully. Please use your new password for future logins.",
        duration: 4000,
      });

      // Reset form and close dialog
      setPasswordForm({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
      setPasswordErrors({});
      setShowPasswordDialog(false);
    }
  };

  const handleCancelPasswordChange = () => {
    setPasswordForm({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
    setPasswordErrors({});
    setShowPasswordDialog(false);
  };

  const getInitials = (firstName: string, lastName: string) => {
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const InfoField = ({
    icon: Icon,
    label,
    value,
    field,
    type = "text",
  }: {
    icon: any;
    label: string;
    value: string;
    field?: string;
    type?: string;
  }) => (
    <div className="flex items-start gap-3 p-4 rounded-lg border border-border hover:border-primary/30 transition-colors duration-200">
      <div className="flex-shrink-0 mt-1">
        <div className="p-2 bg-primary/10 rounded-lg">
          <Icon className="h-4 w-4 text-primary" />
        </div>
      </div>
      <div className="flex-1 min-w-0">
        <Label className="text-sm font-medium text-foreground">{label}</Label>
        {isEditing && field ? (
          type === "textarea" ? (
            <Textarea
              value={editForm[field as keyof typeof editForm]}
              onChange={(e) => handleInputChange(field, e.target.value)}
              className="mt-1 border-border focus:border-primary focus:ring-primary"
            />
          ) : (
            <Input
              value={editForm[field as keyof typeof editForm]}
              onChange={(e) => handleInputChange(field, e.target.value)}
              className="mt-1 border-border focus:border-primary focus:ring-primary"
              type={type}
            />
          )
        ) : (
          <p className="mt-1 text-sm text-foreground break-words">{value}</p>
        )}
      </div>
    </div>
  );

  const AssetCard = ({ asset }: { asset: Asset }) => (
    <Card className="shadow-lg border-border hover:shadow-xl transition-shadow duration-200">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-primary/10 rounded-lg">
              <asset.icon className="h-6 w-6 text-primary" />
            </div>
            <div>
              <CardTitle className="text-lg text-foreground">
                {asset.name}
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                Quantity: {asset.quantity}
              </p>
            </div>
          </div>
          <Badge
            variant="secondary"
            className="bg-green-100 text-green-800 border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-800"
          >
            {asset.configuration.status}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="grid grid-cols-1 gap-3">
          <div className="flex items-start gap-2">
            <Info className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium text-foreground">Model</p>
              <p className="text-sm text-muted-foreground">
                {asset.configuration.model}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2">
            <HardDrive className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium text-foreground">
                Specifications
              </p>
              <p className="text-sm text-muted-foreground">
                {asset.configuration.specifications}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2">
            <Package className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium text-foreground">
                Serial Number
              </p>
              <p className="text-sm text-muted-foreground font-mono">
                {asset.configuration.serialNumber}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2">
            <Calendar className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium text-foreground">
                Assigned Date
              </p>
              <p className="text-sm text-muted-foreground">
                {formatDate(asset.configuration.assignedDate || "")}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2">
            <Shield className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium text-foreground">Warranty</p>
              <p className="text-sm text-muted-foreground">
                {asset.configuration.warranty}
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              onClick={onBackToDashboard}
              className="gap-2 text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Dashboard
            </Button>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-foreground">
                User Profile
              </h1>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {isEditing ? (
              <>
                <Button
                  variant="outline"
                  onClick={handleEditToggle}
                  className="gap-2"
                >
                  <X className="h-4 w-4" />
                  Cancel
                </Button>
                <Button onClick={handleSave} className="gap-2">
                  <Save className="h-4 w-4" />
                  Save Changes
                </Button>
              </>
            ) : (
              <Button onClick={handleEditToggle} className="gap-2">
                <Edit className="h-4 w-4" />
                Edit Profile
              </Button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Summary Card */}
          <div className="lg:col-span-1">
            <Card className="shadow-lg border-border">
              <CardContent className="p-6">
                <div className="space-y-6">
                  {/* Profile Header - Horizontal Layout */}
                  <div className="flex items-start justify-between gap-8">
                    {/* Left Side - Avatar */}
                    <div className="relative flex-shrink-0">
                      <Avatar className="w-24 h-24 border-4 border-card shadow-lg">
                        <AvatarImage src={userProfile.avatar} />
                        <AvatarFallback className="text-xl font-semibold bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
                          {getInitials(
                            userProfile.firstName,
                            userProfile.lastName
                          )}
                        </AvatarFallback>
                      </Avatar>
                      {isEditing && (
                        <Button
                          size="sm"
                          className="absolute -bottom-2 -left-2 rounded-full w-8 h-8 p-0 bg-primary hover:bg-primary/90"
                        >
                          <Camera className="h-4 w-4" />
                        </Button>
                      )}
                    </div>

                    {/* Right Side - Profile Info */}
                    <div className="flex-1 space-y-3 text-right">
                      <div>
                        <h2 className="text-xl font-bold text-foreground text-right">
                          {userProfile.firstName} {userProfile.lastName}
                        </h2>
                        <p className="text-muted-foreground text-right">
                          {userProfile.position}
                        </p>
                        <p className="text-sm text-muted-foreground text-right">
                          {userProfile.department}
                        </p>
                      </div>

                      {/* Status Badge */}
                      <div className="flex justify-end">
                        <Badge
                          variant="secondary"
                          className="bg-green-100 text-green-800 border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-800"
                        >
                          <CheckCircle className="h-3 w-3 mr-1" />
                          {userProfile.accountStatus}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  {/* Quick Stats */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Employee ID</span>
                      <span className="font-medium text-foreground">
                        {userProfile.employeeId}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Join Date</span>
                      <span className="font-medium text-foreground">
                        {formatDate(userProfile.joinDate)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Last Login</span>
                      <span className="font-medium text-foreground">
                        {userProfile.lastLogin}
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Permissions Card */}
            <Card className="mt-6 shadow-lg border-border">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2 text-lg text-foreground">
                  <Shield className="h-5 w-5 text-primary" />
                  Permissions & Access
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {userProfile.permissions.map((permission, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-2 rounded-lg bg-muted"
                    >
                      <span className="text-sm font-medium text-foreground">
                        {permission}
                      </span>
                      <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            <Tabs defaultValue="personal" className="w-full">
              <TabsList className="grid w-full grid-cols-3 bg-muted">
                <TabsTrigger
                  value="personal"
                  className="flex items-center gap-2"
                >
                  <User className="h-4 w-4" />
                  Personal Info
                </TabsTrigger>
                <TabsTrigger value="assets" className="flex items-center gap-2">
                  <Package className="h-4 w-4" />
                  Allotted Assets
                </TabsTrigger>
                <TabsTrigger
                  value="settings"
                  className="flex items-center gap-2"
                >
                  <Settings className="h-4 w-4" />
                  Settings
                </TabsTrigger>
              </TabsList>

              {/* Personal Information Tab */}
              <TabsContent value="personal" className="space-y-6">
                <Card className="shadow-lg border-border">
                  <CardHeader>
                    <CardTitle className="text-foreground">
                      Personal Information
                    </CardTitle>
                    <CardDescription className="text-muted-foreground">
                      Your personal details and contact information
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <InfoField
                        icon={User}
                        label="First Name"
                        value={userProfile.firstName}
                        field="firstName"
                      />
                      <InfoField
                        icon={User}
                        label="Last Name"
                        value={userProfile.lastName}
                        field="lastName"
                      />
                    </div>

                    <InfoField
                      icon={Mail}
                      label="Email Address"
                      value={userProfile.email}
                      field="email"
                      type="email"
                    />

                    <InfoField
                      icon={Phone}
                      label="Phone Number"
                      value={userProfile.phone}
                      field="phone"
                      type="tel"
                    />

                    <InfoField
                      icon={MapPin}
                      label="Location"
                      value={userProfile.location}
                      field="location"
                    />

                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-foreground flex items-center gap-2">
                        <FileText className="h-4 w-4 text-primary" />
                        Description
                      </Label>
                      {isEditing ? (
                        <Textarea
                          value={editForm.bio}
                          onChange={(e) =>
                            handleInputChange("bio", e.target.value)
                          }
                          className="border-border focus:border-primary focus:ring-primary"
                          rows={4}
                          placeholder="Tell us about yourself..."
                        />
                      ) : (
                        <div className="p-4 rounded-lg border border-border bg-muted">
                          <p className="text-sm text-foreground">
                            {userProfile.bio}
                          </p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>

                {/* Work Information Card */}
                <Card className="shadow-lg border-border">
                  <CardHeader>
                    <CardTitle className="text-foreground">
                      Work Information
                    </CardTitle>
                    <CardDescription className="text-muted-foreground">
                      Your role, department, and organizational details
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <InfoField
                        icon={Briefcase}
                        label="Position"
                        value={userProfile.position}
                        field="position"
                      />
                      <InfoField
                        icon={Building}
                        label="Department"
                        value={userProfile.department}
                        field="department"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <InfoField
                        icon={User}
                        label="Manager"
                        value={userProfile.manager}
                        field="manager"
                      />
                      <InfoField
                        icon={Calendar}
                        label="Join Date"
                        value={formatDate(userProfile.joinDate)}
                        field="joinDate"
                        type="date"
                      />
                    </div>

                    <InfoField
                      icon={Clock}
                      label="Employee ID"
                      value={userProfile.employeeId}
                      field="employeeId"
                    />
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Allotted Assets Tab */}
              <TabsContent value="assets" className="space-y-6">
                <Card className="shadow-lg border-border">
                  <CardHeader>
                    <CardTitle className="text-foreground flex items-center gap-2">
                      <Package className="h-5 w-5 text-primary" />
                      Allotted Assets
                    </CardTitle>
                    <CardDescription className="text-muted-foreground">
                      Your assigned hardware and equipment with configurations
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {allottedAssets.map((asset) => (
                        <AssetCard key={asset.id} asset={asset} />
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Settings Tab */}
              <TabsContent value="settings" className="space-y-6">
                <Card className="shadow-lg border-border">
                  <CardHeader>
                    <CardTitle className="text-foreground">
                      Account Settings
                    </CardTitle>
                    <CardDescription className="text-muted-foreground">
                      Manage your account preferences and security settings
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Theme Customization Section */}
                    <div className="space-y-6">
                      <div className="flex items-center gap-3 pb-2 border-b border-border">
                        <div className="p-2 bg-purple-100 dark:bg-purple-900/20 rounded-lg">
                          <Palette className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                        </div>
                        <div>
                          <h4 className="font-medium text-foreground">
                            Theme Customization
                          </h4>
                          <p className="text-sm text-muted-foreground">
                            Personalize your interface appearance
                          </p>
                        </div>
                      </div>

                      {/* Theme Mode Selection */}
                      <div className="space-y-4">
                        <Label className="text-sm font-medium text-foreground">
                          Theme Mode
                        </Label>
                        <div className="grid grid-cols-3 gap-3">
                          <button
                            onClick={() => handleThemeModeChange("light")}
                            className={`p-3 rounded-lg border transition-all ${
                              themeMode === "light"
                                ? "border-primary bg-primary/10 text-primary"
                                : "border-border hover:border-border/60 text-muted-foreground"
                            }`}
                          >
                            <Sun className="h-5 w-5 mx-auto mb-2" />
                            <span className="text-sm font-medium">Light</span>
                          </button>
                          <button
                            onClick={() => handleThemeModeChange("dark")}
                            className={`p-3 rounded-lg border transition-all ${
                              themeMode === "dark"
                                ? "border-primary bg-primary/10 text-primary"
                                : "border-border hover:border-border/60 text-muted-foreground"
                            }`}
                          >
                            <Moon className="h-5 w-5 mx-auto mb-2" />
                            <span className="text-sm font-medium">Dark</span>
                          </button>
                          <button
                            onClick={() => handleThemeModeChange("system")}
                            className={`p-3 rounded-lg border transition-all ${
                              themeMode === "system"
                                ? "border-primary bg-primary/10 text-primary"
                                : "border-border hover:border-border/60 text-muted-foreground"
                            }`}
                          >
                            <Monitor className="h-5 w-5 mx-auto mb-2" />
                            <span className="text-sm font-medium">System</span>
                          </button>
                        </div>
                      </div>

                      {/* Theme Presets */}
                      <div className="space-y-4">
                        <Label className="text-sm font-medium text-foreground">
                          Color Themes
                        </Label>
                        <Select
                          value={selectedPreset}
                          onValueChange={handlePresetChange}
                        >
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Choose a color theme" />
                          </SelectTrigger>
                          <SelectContent>
                            {themePresets.map((preset) => (
                              <SelectItem key={preset.name} value={preset.name}>
                                <div className="flex items-center gap-3">
                                  <div
                                    className="w-4 h-4 rounded-full border border-border"
                                    style={{
                                      backgroundColor: preset.primaryColor,
                                    }}
                                  />
                                  <div>
                                    <span className="font-medium text-foreground">
                                      {preset.name}
                                    </span>
                                    <p className="text-xs text-muted-foreground">
                                      {preset.description}
                                    </p>
                                  </div>
                                </div>
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Custom Color Picker */}
                      <div className="space-y-4">
                        <Label className="text-sm font-medium text-foreground">
                          Custom Primary Color
                        </Label>
                        <div className="flex items-center gap-4">
                          <div className="flex-1">
                            <Input
                              type="color"
                              value={customPrimaryColor}
                              onChange={(e) =>
                                handlePrimaryColorChange(e.target.value)
                              }
                              className="w-16 h-10 p-1 rounded border border-border"
                            />
                          </div>
                          <div className="flex-1">
                            <Input
                              type="text"
                              value={customPrimaryColor}
                              onChange={(e) =>
                                handlePrimaryColorChange(e.target.value)
                              }
                              placeholder="#0068FF"
                              className="font-mono"
                            />
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={resetToDefault}
                            className="gap-2"
                          >
                            <RefreshCw className="h-4 w-4" />
                            Reset
                          </Button>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          Enter a hex color code or use the color picker to
                          customize your theme
                        </p>
                      </div>

                      {/* Color Preview */}
                      <div className="p-4 rounded-lg border border-border bg-muted">
                        <h5 className="font-medium text-foreground mb-3">
                          Theme Preview
                        </h5>
                        <div className="flex gap-2">
                          <div
                            className="w-8 h-8 rounded border border-border bg-primary"
                            title="Primary Color"
                          />
                          <div
                            className="w-8 h-8 rounded border border-border"
                            style={{
                              backgroundColor: "hsl(var(--primary-hover))",
                            }}
                            title="Primary Hover"
                          />
                          <div
                            className="w-8 h-8 rounded border border-border"
                            style={{ backgroundColor: "hsl(var(--accent))" }}
                            title="Accent Color"
                          />
                        </div>
                      </div>
                    </div>

                    <Separator />

                    {/* Password Section */}
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 rounded-lg border border-border">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-yellow-100 dark:bg-yellow-900/20 rounded-lg">
                            <Key className="h-4 w-4 text-yellow-600 dark:text-yellow-400" />
                          </div>
                          <div>
                            <h4 className="font-medium text-foreground">
                              Password
                            </h4>
                            <p className="text-sm text-muted-foreground">
                              Last changed 30 days ago
                            </p>
                          </div>
                        </div>
                        <Dialog
                          open={showPasswordDialog}
                          onOpenChange={setShowPasswordDialog}
                        >
                          <DialogTrigger asChild>
                            <Button variant="outline" size="sm">
                              Change Password
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="sm:max-w-[425px]">
                            <DialogHeader>
                              <DialogTitle className="flex items-center gap-2 text-foreground">
                                <Key className="h-5 w-5 text-primary" />
                                Change Password
                              </DialogTitle>
                              <DialogDescription className="text-muted-foreground">
                                Enter your current password and choose a new
                                secure password.
                              </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4 py-4">
                              {/* Current Password */}
                              <div className="space-y-2">
                                <Label
                                  htmlFor="current-password"
                                  className="text-foreground"
                                >
                                  Current Password
                                </Label>
                                <Input
                                  id="current-password"
                                  type="password"
                                  value={passwordForm.currentPassword}
                                  onChange={(e) =>
                                    handlePasswordChange(
                                      "currentPassword",
                                      e.target.value
                                    )
                                  }
                                  placeholder="Enter your current password"
                                  className={
                                    passwordErrors.currentPassword
                                      ? "border-red-500"
                                      : ""
                                  }
                                />
                                {passwordErrors.currentPassword && (
                                  <p className="text-sm text-red-600">
                                    {passwordErrors.currentPassword}
                                  </p>
                                )}
                              </div>

                              {/* New Password */}
                              <div className="space-y-2">
                                <Label
                                  htmlFor="new-password"
                                  className="text-foreground"
                                >
                                  New Password
                                </Label>
                                <Input
                                  id="new-password"
                                  type="password"
                                  value={passwordForm.newPassword}
                                  onChange={(e) =>
                                    handlePasswordChange(
                                      "newPassword",
                                      e.target.value
                                    )
                                  }
                                  placeholder="Enter your new password"
                                  className={
                                    passwordErrors.newPassword
                                      ? "border-red-500"
                                      : ""
                                  }
                                />
                                {passwordErrors.newPassword && (
                                  <p className="text-sm text-red-600">
                                    {passwordErrors.newPassword}
                                  </p>
                                )}
                                <p className="text-xs text-muted-foreground">
                                  Password must be at least 8 characters long
                                </p>
                              </div>

                              {/* Confirm Password */}
                              <div className="space-y-2">
                                <Label
                                  htmlFor="confirm-password"
                                  className="text-foreground"
                                >
                                  Confirm New Password
                                </Label>
                                <Input
                                  id="confirm-password"
                                  type="password"
                                  value={passwordForm.confirmPassword}
                                  onChange={(e) =>
                                    handlePasswordChange(
                                      "confirmPassword",
                                      e.target.value
                                    )
                                  }
                                  placeholder="Confirm your new password"
                                  className={
                                    passwordErrors.confirmPassword
                                      ? "border-red-500"
                                      : ""
                                  }
                                />
                                {passwordErrors.confirmPassword && (
                                  <p className="text-sm text-red-600">
                                    {passwordErrors.confirmPassword}
                                  </p>
                                )}
                              </div>
                            </div>
                            <div className="flex justify-end space-x-2">
                              <Button
                                variant="outline"
                                onClick={handleCancelPasswordChange}
                              >
                                Cancel
                              </Button>
                              <Button
                                onClick={handlePasswordSubmit}
                                className="bg-primary hover:bg-primary/90"
                              >
                                Update Password
                              </Button>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </div>
                    </div>

                    {/* Notifications Section */}
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 rounded-lg border border-border">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
                            <Bell className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                          </div>
                          <div>
                            <h4 className="font-medium text-foreground">
                              Email Notifications
                            </h4>
                            <p className="text-sm text-muted-foreground">
                              Receive updates about asset changes
                            </p>
                          </div>
                        </div>
                        <Button variant="outline" size="sm">
                          Configure
                        </Button>
                      </div>
                    </div>

                    {/* Language Section */}
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 rounded-lg border border-border">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-green-100 dark:bg-green-900/20 rounded-lg">
                            <Globe className="h-4 w-4 text-green-600 dark:text-green-400" />
                          </div>
                          <div>
                            <h4 className="font-medium text-foreground">
                              Language & Region
                            </h4>
                            <p className="text-sm text-muted-foreground">
                              English (United States)
                            </p>
                          </div>
                        </div>
                        <Button variant="outline" size="sm">
                          Change
                        </Button>
                      </div>
                    </div>

                    {/* Danger Zone */}
                    <div className="pt-6 border-t border-border">
                      <div className="p-4 rounded-lg border border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/10">
                        <div className="flex items-center gap-3 mb-3">
                          <AlertTriangle className="h-5 w-5 text-red-600 dark:text-red-400" />
                          <h4 className="font-medium text-red-900 dark:text-red-400">
                            Disable Account
                          </h4>
                        </div>
                        <p className="text-sm text-red-700 dark:text-red-300 mb-4">
                          These actions cannot be undone. Please proceed with
                          caution.
                        </p>
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            className="text-red-600 dark:text-red-400 border-red-300 dark:border-red-800 hover:bg-red-50 dark:hover:bg-red-900/20"
                          >
                            Deactivate Account
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserProfilePage;
