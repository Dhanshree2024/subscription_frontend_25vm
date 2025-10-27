"use client"

import { useState, useEffect } from "react";
// import { ThemeProvider, useTheme } from "./(pages)/ThemeProvider";
import { useTheme ,ThemeProvider} from "@/app/(common)/(components)/ThemeProvider";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/app/(common)/(components)/(models)/card";
import { Button } from "@/app/(common)/(components)/(models)/button";
import { Input } from "@/app/(common)/(components)/(models)/input";
import { Label } from "@/app/(common)/(components)/(models)/label";
import { Textarea } from "@/app/(common)/(components)/(models)/textarea";
import { Avatar,AvatarFallback, AvatarImage } from "@/app/(common)/(components)/(models)/avatar";
import { Badge } from "@/app/(common)/(components)/(models)/badge";
import { Separator } from "@/app/(common)/(components)/(models)/separator";
import { Tabs,TabsContent, TabsList, TabsTrigger  } from "@/app/(common)/(components)/(models)/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger  } from "@/app/(common)/(components)/(models)/dialog";
import { Switch } from "@/app/(common)/(components)/(models)/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/app/(common)/(components)/(models)/select";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/app/(common)/(components)/(models)/collapsible";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/app/(common)/(components)/(models)/dropdown-menu";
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
  PackagePlus,
  Info,
  HardDrive,
  BarChart3,
  PieChart,
  ClipboardCheck,
  Users,
  Building2,
  ShoppingBag,
  ChevronDown,
  ChevronRight,
  Star,
  MoreVertical,
  LogOut,
  Layers,
  Grid,
  List,
  Archive,
  UserCheck,
  Tags,
  Server,
  Printer,
  Cable,
  Armchair,
  RectangleHorizontal,
  Car,
  Lightbulb,
  PenTool,
  BookOpen,
  Projector,
  Activity,
  Heart,
  Search,
  TrendingDown,
  ArrowUpDown,
  Trash2,
  BarChart,
  Check,
} from "lucide-react";
// import { Logo } from "@/app/(common)/(components)/Logo";
import { fetchSingleUserDetails, updateUser  } from "../users/API/usersAPI";
import { encrypt, decrypt } from "@/app/(auth)/encryption";
import Cookies from "js-cookie";
import { setNewPassword } from "@/app/(auth)/api/setNewPassword";
export const dynamic = "force-dynamic";


interface UserProfilePageProps {
  onBackToDashboard: () => void;
  onLogout?: () => void;
  onNavigateToSection?: (section: string) => void;
}

interface ThemePreset {
  name: string;
  primaryColor: string;
  description: string;
}


const themePresets: ThemePreset[] = [
  { name: "Ocean Blue", primaryColor: "#0068FF", description: "Default ocean blue theme" },
  { name: "Forest Green", primaryColor: "#22C55E", description: "Natural forest green" },
  { name: "Sunset Orange", primaryColor: "#F97316", description: "Warm sunset orange" },
  { name: "Purple Rain", primaryColor: "#8B5CF6", description: "Elegant purple theme" },
  { name: "Rose Pink", primaryColor: "#EC4899", description: "Soft rose pink" },
  { name: "Emerald", primaryColor: "#10B981", description: "Vibrant emerald green" },
  { name: "Crimson Red", primaryColor: "#EF4444", description: "Bold crimson red" },
  { name: "Amber Gold", primaryColor: "#F59E0B", description: "Rich amber gold" },
];

function UserProfilePage({ onLogout, onNavigateToSection }: UserProfilePageProps) {
   
  
  if (typeof window === "undefined") return null;
  // Use theme context
  const { theme: themeMode, primaryColor: customPrimaryColor, setTheme, setPrimaryColor } = useTheme();
  const [selectedPreset, setSelectedPreset] = useState('Ocean Blue');
  const encryptedUserId = Cookies.get("main_user_id") as string;
  const decryptedUserId = decrypt(encryptedUserId);
   
   
   
   
   
   
   
   
   
   
   
   
   
   
   
   
   
   
   
   
   
   
   
   
   
   
   
   
   
   

     

  
   


  // Editing states
  const [isEditing, setIsEditing] = useState(false);
  const [showPasswordDialog, setShowPasswordDialog] = useState(false);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [showDeactivateDialog, setShowDeactivateDialog] = useState(false);
  const [customColor, setCustomColor] = useState('#0068FF');
  const [colorPickerValues, setColorPickerValues] = useState({
    r: 0,
    g: 104,
    b: 255
  });
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [passwordErrors, setPasswordErrors] = useState<{[key: string]: string}>({});

  // Navigation states - exact copy from Dashboard
  const [activeSection, setActiveSection] = useState("user-profile");
  const [expandedSettings, setExpandedSettings] = useState(false);
  const [expandedOrganizational, setExpandedOrganizational] = useState(false);
  const [expandedAssetSettings, setExpandedAssetSettings] = useState(false);
  const [expandedItAssets, setExpandedItAssets] = useState(false);
  const [expandedNonItAssets, setExpandedNonItAssets] = useState(false);
  const [expandedHardware, setExpandedHardware] = useState(false);
  const [expandedSoftware, setExpandedSoftware] = useState(false);
  const [expandedCloud, setExpandedCloud] = useState(false);
  const [expandedData, setExpandedData] = useState(false);
  const [expandedConsumable, setExpandedConsumable] = useState(false);
  const [expandedElectrical, setExpandedElectrical] = useState(false);
  const [expandedFurniture, setExpandedFurniture] = useState(false);
  const [expandedOfficeEquipment, setExpandedOfficeEquipment] = useState(false);
  const [expandedAudit, setExpandedAudit] = useState(false);
  const [expandedReports, setExpandedReports] = useState(false);
  const [expandedManageAsset, setExpandedManageAsset] = useState(false);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [expandedFavorites, setExpandedFavorites] = useState(true);
  
const [userDetails, setUserDetails] = useState<null | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [userProfile, setUserProfile] = useState<null | null>(null);
const [allottedAssets, setAllottedAssets] = useState<any[]>([]);
console.log("allottedAssets", allottedAssets)

  useEffect(() => {
    const getUser = async () => {
      try {
        const userId = decryptedUserId; // 👈 id kahi tari session/cookie madhun ghe
        const data = await fetchSingleUserDetails(userId);
        console.log("data",data)
        if (data) {
          setUserProfile(data);
          setAllottedAssets(data.assets_mapped || []);
        }
      } catch (err) {
        console.error("Failed to load user:", err);
      } finally {
        setLoading(false);
      }
    };

    getUser();
  }, []);


  console.log("user profile", userProfile)
  // Load favorites from localStorage on mount
  useEffect(() => {
    const savedFavorites = localStorage.getItem('norbik-favorites');
    if (savedFavorites) {
      try {
        setFavorites(JSON.parse(savedFavorites));
      } catch (error) {
        console.error('Error loading favorites:', error);
      }
    }
  }, []);
  
  // Load preset preference on component mount
  useEffect(() => {
    const savedPreset = localStorage.getItem('selectedPreset') || 'Ocean Blue';
    setSelectedPreset(savedPreset);
    
    // Initialize custom color with current primary color
    if (customPrimaryColor) {
      setCustomColor(customPrimaryColor);
      setColorPickerValues(hexToRgb(customPrimaryColor));
    }
  }, [customPrimaryColor]);
  
  // Mock user data


  // const [allottedAssets, setAllottedAssets] = useState<Asset[]>(
  //   [
  //   {
  //     id: "1",
  //     name: "Monitor",
  //     icon: Monitor,
  //     quantity: 2,
  //     configuration: {
  //       model: "Dell UltraSharp U2720Q",
  //       specifications: "27\" 4K USB-C Hub Monitor",
  //       serialNumber: "DL001234567",
  //       assignedDate: "2024-01-15",
  //       status: "Active",
  //       warranty: "3 Years"
  //     }
  //   },
  // ]);

  const [editForm, setEditForm] = useState(userProfile);
console.log("editForm", editForm)
  // Sync editForm with userProfile when userProfile changes
  useEffect(() => {
    setEditForm(userProfile);
  }, [userProfile]);

  const getInitials = (first_name: string, last_name: string) => {
    return `${first_name?.charAt(0)}${last_name?.charAt(0)}`.toUpperCase();
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const handleThemeModeChange = (mode: 'light' | 'dark' | 'system') => {
    setTheme(mode);
    
    toast.success("Theme Mode Updated", {
      description: `Switched to ${mode} mode`,
      duration: 2000,
    });
  };

  const handlePrimaryColorChange = (color: string) => {
    setPrimaryColor(color);
    
    // Find matching preset or set to custom
    const matchingPreset = themePresets.find(preset => preset.primaryColor.toLowerCase() === color.toLowerCase());
    const presetName = matchingPreset ? matchingPreset.name : 'Custom';
    setSelectedPreset(presetName);
    localStorage.setItem('selectedPreset', presetName);
  };

  const handlePresetChange = (presetName: string) => {
    const preset = themePresets.find(p => p.name === presetName);
    if (preset) {
      setSelectedPreset(presetName);
      setPrimaryColor(preset.primaryColor);
      localStorage.setItem('selectedPreset', presetName);
      
      toast.success("Theme Applied", {
        description: `Applied ${preset.name} theme`,
        duration: 2000,
      });
    }
   };
   
   

  // Color picker functions
  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : { r: 0, g: 104, b: 255 };
  };

  const rgbToHex = (r: number, g: number, b: number) => {
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  };

  const handleColorChange = (newColor: string) => {
    setCustomColor(newColor);
    const rgb = hexToRgb(newColor);
    setColorPickerValues(rgb);
    handlePrimaryColorChange(newColor);
  };

  const handleRgbChange = (channel: 'r' | 'g' | 'b', value: number) => {
    const newValues = { ...colorPickerValues, [channel]: value };
    setColorPickerValues(newValues);
    const hex = rgbToHex(newValues.r, newValues.g, newValues.b);
    setCustomColor(hex);
    handlePrimaryColorChange(hex);
  };

  const resetToDefault = () => {
    const defaultColor = '#0068FF';
    const defaultMode = 'system';
    const defaultPreset = 'Ocean Blue';
    
    setTheme(defaultMode);
    setPrimaryColor(defaultColor);
    setSelectedPreset(defaultPreset);
    setCustomColor(defaultColor);
    setColorPickerValues(hexToRgb(defaultColor));
    
    localStorage.setItem('selectedPreset', defaultPreset);
    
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

   const handleSave = async () => {
     try {
       if (!userProfile?.user_id) {
         toast.error("User ID missing, cannot update.");
         return;
       }

       // ✅ Only send editable fields
       const payload = {
         userId: userProfile.user_id,
         first_name: editForm.first_name,
         last_name: editForm.last_name,
         users_business_email: editForm.users_business_email,
         phone_number: editForm.phone_number,
         location: editForm.location,
         bio: editForm.bio,
       };

       await updateUser(payload);

       // Update local state & exit edit mode
       // setUserProfile((prev) => ({ ...prev, ...payload }));
       setIsEditing(false);

       toast.success("User updated successfully!");
     } catch (error: any) {
       console.error("Error saving user:", error);
       toast.error(error.message || "Failed to save user changes.");
     }
   };

  const handleInputChange = (field: string, value: string) => {
    setEditForm(prev => ({ ...prev, [field]: value }));
  };

  const handlePasswordChange = (field: string, value: string) => {
    setPasswordForm(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (passwordErrors[field]) {
      setPasswordErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validatePassword = () => {
    const errors: {[key: string]: string} = {};
    
    if (!passwordForm.currentPassword) {
      errors.currentPassword = 'Current password is required';
    }
    
    if (!passwordForm.newPassword) {
      errors.newPassword = 'New password is required';
    } else if (passwordForm.newPassword.length < 8) {
      errors.newPassword = 'Password must be at least 8 characters long';
    }
    
    if (!passwordForm.confirmPassword) {
      errors.confirmPassword = 'Please confirm your new password';
    } else if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
    }
    
    if (passwordForm.currentPassword === passwordForm.newPassword) {
      errors.newPassword = 'New password must be different from current password';
    }
    
    setPasswordErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handlePasswordSubmit = async () => {
    if (validatePassword()) {
      // Simulate password change

      const response = await setNewPassword({
        userId: Number(userProfile.id),
        oldPassword: passwordForm.currentPassword,   // ✅ from state
        newPassword: passwordForm.newPassword,   
        confirmPassword: passwordForm.confirmPassword
      });
      
      // Show success toast
      toast.success("Password Changed Successfully", {
        description: "Your password has been updated successfully. Please use your new password for future logins.",
        duration: 4000,
      });
      
      // Reset form and close dialog
      setPasswordForm({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
      setPasswordErrors({});
      setShowPasswordDialog(false);
    }
  };


  const handleCancelPasswordChange = () => {
    setPasswordForm({
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    });
    setPasswordErrors({});
    setShowPasswordDialog(false);
  };

  const handleDeactivateAccount = () => {
    // Show success toast
    toast.success("Account Deactivated", {
      description: "Your account has been deactivated successfully. You are being logged out.",
      duration: 3000,
    });

    // Close the dialog
    setShowDeactivateDialog(false);

    // Wait a moment for the toast to show, then logout
    setTimeout(() => {
      if (onLogout) {
        onLogout();
      }
    }, 1500);
  };

  const handleCancelDeactivation = () => {
    setShowDeactivateDialog(false);
  };

  // Helper functions for favorites - exact copy from Dashboard
  const toggleFavorite = (menuId: string, menuName: string) => {
    const newFavorites = favorites.includes(menuId)
      ? favorites.filter(id => id !== menuId)
      : [...favorites, menuId];
    
    setFavorites(newFavorites);
    localStorage.setItem('norbik-favorites', JSON.stringify(newFavorites));
    
    const action = favorites.includes(menuId) ? 'removed from' : 'added to';
    toast.success(`${menuName} ${action} favorites`);
  };

  const isFavorite = (menuId: string) => favorites.includes(menuId);

  // Get favorite menu items for display - exact copy from Dashboard
  const getFavoriteMenuItems = () => {
    const allMenuItems = [
      { id: 'dashboard', name: 'Dashboard', icon: BarChart3 },
      { id: 'all-assets', name: 'All Asset', icon: Package },
      { id: 'it-assets', name: 'IT Asset', icon: Monitor },
      { id: 'hardware', name: 'Hardware', icon: HardDrive },
      { id: 'software', name: 'Software', icon: Package },
      { id: 'cloud', name: 'Cloud', icon: Globe },
      { id: 'data', name: 'Data', icon: FileText },
      { id: 'consumable', name: 'Consumable Inventory', icon: Package },
      { id: 'non-it-assets', name: 'Non IT Asset', icon: Building2 },
      { id: 'audit', name: 'Audit', icon: ClipboardCheck },
      { id: 'reports', name: 'Reports', icon: BarChart },
      { id: 'manage-asset', name: 'Manage Asset', icon: Package },
      { id: 'settings', name: 'Setting', icon: Settings },
      { id: 'organizational', name: 'Organizational', icon: Building },
      { id: 'organization', name: 'Organization', icon: Building2 },
      { id: 'roles-permissions', name: 'Role & Permission', icon: Shield },
      { id: 'users', name: 'User', icon: Users },
      { id: 'branch', name: 'Location', icon: MapPin },
      { id: 'vendors', name: 'Vendor', icon: ShoppingBag },
    ];

    return allMenuItems.filter(item => favorites.includes(item.id));
  };

  const handleSectionNavigation = (section: string) => {
    if (onNavigateToSection) {
      onNavigateToSection(section);
    } else {
      setActiveSection(section);
    }
  };

  const handleLogoutClick = () => {
    if (onLogout) {
      onLogout();
    }
  };

 const AssetCard = ({ asset }) => (
  <Card className="shadow-lg border-border hover:shadow-xl transition-shadow duration-200 w-full">
    <CardContent className="p-6">
      <div className="flex items-center gap-6">
        {/* Left Side - Icon and Basic Info */}
        <div className="flex items-center gap-4 flex-shrink-0">
          <div className="p-3 bg-primary/10 rounded-lg">
                      {<Monitor className="h-8 w-8 text-primary" />}
            {/* {asset.icon && <asset.icon className="h-8 w-8 text-primary" />} */}
          </div>
          <div>
            <CardTitle className="text-xl text-foreground">{asset?.asset?.asset_item?.asset_item_name}</CardTitle>
             <Badge
              variant="secondary"
              className=" !text-[10px] !px-1.5 !py-0 bg-secondary-100
               text-green-800 border-green-200 dark:bg-green-900/20
                dark:text-green-400 dark:border-green-800 mt-1"
            >
              {asset?.asset?.main_category?.main_category_name}
            </Badge>
            <p></p>
            <Badge
              variant="secondary"
              className=" !text-[10px] !px-1.5 !py-0 bg-secondary-100 text-green-800 border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-800 mt-1"
            >
              {asset?.asset?.sub_category?.sub_category_name}
            </Badge>
            <p className="text-sm text-muted-foreground">Quantity: {asset?.quantity}</p>
            <Badge
              variant="secondary"
              className="!text-[10px] !px-1.5 !py-0 
                        bg-green-100 text-green-800 border-green-200 
                        dark:bg-green-900/20 dark:text-green-400 dark:border-green-800 mt-1"
            >
              {asset?.status?.status_type_name}
            </Badge>

          </div>
        </div>

        {/* Right Side - Horizontal Details Grid */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          <div className="flex items-start gap-2">
            <Info className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium text-foreground">Model</p>
              <p className="text-sm text-muted-foreground">{asset?.asset?.manufacturer}{' '}{asset?.asset?.asset_title}</p>
            </div>
          </div>

          <div className="flex items-start gap-2">
            <HardDrive className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium text-foreground">Specifications</p>
              <p className="text-sm text-muted-foreground">{asset?.configuration?.specifications}</p>
            </div>
          </div>

          <div className="flex items-start gap-2">
            <Package className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium text-foreground">Serial Number</p>
              <p className="text-sm text-muted-foreground font-mono">{asset?.configuration?.serialNumber}</p>
            </div>
          </div>

          <div className="flex items-start gap-2">
            <Calendar className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium text-foreground">Assigned Date</p>
              <p className="text-sm text-muted-foreground">{formatDate(asset?.updated_at || '')}</p>
            </div>
          </div>

          <div className="flex items-start gap-2">
            <Shield className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium text-foreground">Warranty</p>
              <p className="text-sm text-muted-foreground">{asset?.configuration?.warranty}</p>
            </div>
          </div>
        </div>
      </div>
    </CardContent>
  </Card>
);


  return (
  
       <div className="w-full px-2 py-2 bg-background text-foreground">

          {/* Page Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl font-semibold text-foreground">User Profile</h1>
              <p className="text-sm text-muted-foreground">Manage your personal information and settings</p>
            </div>
            <div className="flex items-center gap-3">
              {isEditing ? (
                <>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={handleEditToggle}
                    className="gap-2"
                  >
                    <X className="h-4 w-4" />
                    Cancel
                  </Button>
                  <Button 
                    size="sm" 
                    onClick={handleSave}
                    className="gap-2"
                  >
                    <Save className="h-4 w-4" />
                    Save Changes
                  </Button>
                </>
              ) : (
                <Button 
                  size="sm" 
                  onClick={handleEditToggle}
                  className="gap-2"
                >
                  <Edit className="h-4 w-4" />
                  Edit Profile
                </Button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Sidebar - Profile Summary */}
            <div className="lg:col-span-1">
              <Card className="shadow-lg border-border">
                <CardContent className="p-6">
                  <div className="space-y-6">
                    {/* Profile Header */}
                    <div className="flex items-start gap-6">
                      <Avatar className="h-24 w-24 bg-primary flex-shrink-0">
                        <AvatarImage src={userProfile?.avatar?.avatar} alt={`${userProfile?.first_name} ${userProfile?.last_name}`} />
                        <AvatarFallback className="text-xl bg-primary text-white font-semibold">
                          {getInitials(userProfile?.first_name, userProfile?.last_name)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0 pt-1">
                        <div className="text-right">
                          <h2 className="text-xl font-semibold text-foreground">{userProfile?.first_name} {userProfile?.last_name}</h2>
                          <p className="text-base text-muted-foreground mt-1">{userProfile?.user_designation?.designation_name}</p>
                          <p className="text-base text-muted-foreground">{userProfile?.user_department?.departmentName} Department</p>
                          <div className="flex justify-end mt-3">
                            <Badge className="bg-green-100 text-green-800 border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-800">
                              <Check className="h-3 w-3 mr-1" />
                              {userProfile?.is_active? "Active" : "Disabled"}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </div>

                    <Separator />

                    {/* Quick Details */}
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Employee ID</span>
                        <span className="text-sm font-medium text-foreground">{userProfile?.employeeId}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Join Date</span>
                        <span className="text-sm font-medium text-foreground">{formatDate(userProfile?.created_at)}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Last Login</span>
                        <span className="text-sm font-medium text-foreground">{userProfile?.last_login}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              {/* Permissions & Access Card - Separate Card */}
              <Card className="shadow-lg border-border mt-6">
                <CardContent className="p-6">
                  <div className="space-y-6">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-primary/10 dark:bg-primary/20 rounded-full flex items-center justify-center border border-primary/20 dark:border-primary/30">
                        <Shield className="h-4 w-4 text-primary dark:text-primary" />
                      </div>
                      <h3 className="font-semibold text-foreground">Permissions & Access</h3>
                    </div>
                    <div className="space-y-4">
                      {userProfile?.permissions?.map((permission, index) => (
                        <div key={index} className="flex items-center gap-3 py-2">
                          <div className="p-1.5 bg-green-100 rounded-full dark:bg-green-900/20 flex-shrink-0">
                            <Check className="h-4 w-4 text-green-600 dark:text-green-400" />
                          </div>
                          <span className="text-sm font-medium text-foreground">{permission}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-2">
              <Tabs defaultValue="personal" className="space-y-6">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="personal" className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    Personal Info
                  </TabsTrigger>
                  
                  <TabsTrigger value="settings" className="flex items-center gap-2">
                    <Settings className="h-4 w-4" />
                    Settings
                  </TabsTrigger>
                </TabsList>

                {/* Personal Information Tab */}
                <TabsContent value="personal" className="space-y-6">
                  {/* Personal Information */}
                  <Card className="shadow-lg border-border">
                    <CardHeader>
                      <CardTitle className="text-foreground">Personal Information</CardTitle>
                      <CardDescription>Your personal details and contact information</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {isEditing ? (
                        /* Edit Mode - Form Inputs */
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <Label htmlFor="first_name" className="flex items-center gap-2">
                              <User className="h-4 w-4 text-primary" />
                              First Name
                            </Label>
                            <Input
                              id="first_name"
                              value={editForm.first_name}
                              onChange={(e) => handleInputChange('first_name', e.target.value)}
                              className="border-border focus:border-primary focus:ring-primary"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="last_name" className="flex items-center gap-2">
                              <User className="h-4 w-4 text-primary" />
                              Last Name
                            </Label>
                            <Input
                              id="last_name"
                              value={editForm.last_name}
                              onChange={(e) => handleInputChange('last_name', e.target.value)}
                              className="border-border focus:border-primary focus:ring-primary"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="email" className="flex items-center gap-2">
                              <Mail className="h-4 w-4 text-primary" />
                              Email Address
                            </Label>
                            <Input
                              id="users_business_email"
                              type="email"
                              value={editForm.users_business_email}
                              onChange={(e) => handleInputChange('users_business_email', e.target.value)}
                              className="border-border focus:border-primary focus:ring-primary"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="phone" className="flex items-center gap-2">
                              <Phone className="h-4 w-4 text-primary" />
                              Phone Number
                            </Label>
                            <Input
                              id="phone_number"
                              type="tel"
                              value={editForm.phone_number}
                              onChange={(e) => handleInputChange('phone_number', e.target.value)}
                              className="border-border focus:border-primary focus:ring-primary"
                            />
                          </div>
                          <div className="space-y-2 md:col-span-2">
                            <Label htmlFor="location" className="flex items-center gap-2">
                              <MapPin className="h-4 w-4 text-primary" />
                              Location
                            </Label>
                            <Input
                              id="location"
                              value={editForm.location}
                              onChange={(e) => handleInputChange('location', e.target.value)}
                              className="border-border focus:border-primary focus:ring-primary"
                            />
                          </div>
                          
                        </div>
                      ) : (
                        /* View Mode - Information Cards */
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {/* First Name */}
                          <div className="flex items-start gap-3 p-4 rounded-lg border border-border bg-muted/30">
                            <div className="flex-shrink-0 mt-1">
                              <div className="p-2 bg-primary/10 rounded-lg">
                                <User className="h-4 w-4 text-primary" />
                              </div>
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-foreground">First Name</p>
                              <p className="text-sm text-foreground mt-1">{userProfile?.first_name}</p>
                            </div>
                          </div>

                          {/* Last Name */}
                          <div className="flex items-start gap-3 p-4 rounded-lg border border-border bg-muted/30">
                            <div className="flex-shrink-0 mt-1">
                              <div className="p-2 bg-primary/10 rounded-lg">
                                <User className="h-4 w-4 text-primary" />
                              </div>
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-foreground">Last Name</p>
                              <p className="text-sm text-foreground mt-1">{userProfile?.last_name}</p>
                            </div>
                          </div>

                          {/* Email Address */}
                          <div className="flex items-start gap-3 p-4 rounded-lg border border-border bg-muted/30 md:col-span-2">
                            <div className="flex-shrink-0 mt-1">
                              <div className="p-2 bg-primary/10 rounded-lg">
                                <Mail className="h-4 w-4 text-primary" />
                              </div>
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-foreground">Email Address</p>
                              <p className="text-sm text-foreground mt-1">{userProfile?.users_business_email}</p>
                            </div>
                          </div>

                          {/* Phone Number */}
                          <div className="flex items-start gap-3 p-4 rounded-lg border border-border bg-muted/30 md:col-span-2">
                            <div className="flex-shrink-0 mt-1">
                              <div className="p-2 bg-primary/10 rounded-lg">
                                <Phone className="h-4 w-4 text-primary" />
                              </div>
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-foreground">Phone Number</p>
                              <p className="text-sm text-foreground mt-1">{userProfile?.phone_number}</p>
                            </div>
                          </div>

                          {/* Location */}
                          <div className="flex items-start gap-3 p-4 rounded-lg border border-border bg-muted/30 md:col-span-2">
                            <div className="flex-shrink-0 mt-1">
                              <div className="p-2 bg-primary/10 rounded-lg">
                                <MapPin className="h-4 w-4 text-primary" />
                              </div>
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-foreground">Location</p>
                              <p className="text-sm text-foreground mt-1">{userProfile?.location}</p>
                            </div>
                          </div>

            
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  {/* Work Information */}
                  <Card className="shadow-lg border-border">
                    <CardHeader>
                      <CardTitle className="text-foreground">Work Information</CardTitle>
                      <CardDescription>Your role, department, and organizational details</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {isEditing ? (
                        /* Edit Mode - Form Inputs */
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <Label htmlFor="position" className="flex items-center gap-2">
                              <Briefcase className="h-4 w-4 text-primary" />
                              Position
                            </Label>
                            <Input
                              id="position"
                              value={editForm.user_designation?.designation_name}
                              onChange={(e) => handleInputChange('position', e.target.value)}
                              className="border-border focus:border-primary focus:ring-primary"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="department" className="flex items-center gap-2">
                              <Building className="h-4 w-4 text-primary" />
                              Department
                            </Label>
                            <Input
                              id="department"
                              value={editForm.user_department?.departmentName}
                              onChange={(e) => handleInputChange('department', e.target.value)}
                              className="border-border focus:border-primary focus:ring-primary"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="manager" className="flex items-center gap-2">
                              <User className="h-4 w-4 text-primary" />
                              Manager
                            </Label>
                            <Input
                              id="manager"
                              value={editForm.manager}
                              onChange={(e) => handleInputChange('manager', e.target.value)}
                              className="border-border focus:border-primary focus:ring-primary"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="joinDate" className="flex items-center gap-2">
                              <Calendar className="h-4 w-4 text-primary" />
                              Join Date
                            </Label>
                            <Input
                              id="joinDate"
                              value={formatDate(userProfile?.created_at)}
                              readOnly
                              className="border-border bg-muted"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="employeeId" className="flex items-center gap-2">
                              <User className="h-4 w-4 text-primary" />
                              Employee ID
                            </Label>
                            <Input
                              id="employeeId"
                              value={userProfile?.employeeId}
                              readOnly
                              className="border-border bg-muted"
                            />
                          </div>
                        </div>
                      ) : (
                        /* View Mode - Information Cards */
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {/* Position */}
                          <div className="flex items-start gap-3 p-4 rounded-lg border border-border bg-muted/30">
                            <div className="flex-shrink-0 mt-1">
                              <div className="p-2 bg-primary/10 rounded-lg">
                                <Briefcase className="h-4 w-4 text-primary" />
                              </div>
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-foreground">Position</p>
                              <p className="text-sm text-foreground mt-1">{userProfile?.user_designation?.designation_name}</p>
                            </div>
                          </div>

                          {/* Department */}
                          <div className="flex items-start gap-3 p-4 rounded-lg border border-border bg-muted/30">
                            <div className="flex-shrink-0 mt-1">
                              <div className="p-2 bg-primary/10 rounded-lg">
                                <Building className="h-4 w-4 text-primary" />
                              </div>
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-foreground">Department</p>
                              <p className="text-sm text-foreground mt-1">{userProfile?.user_department?.departmentName}</p>
                            </div>
                          </div>

                          {/* Manager */}
                          <div className="flex items-start gap-3 p-4 rounded-lg border border-border bg-muted/30">
                            <div className="flex-shrink-0 mt-1">
                              <div className="p-2 bg-primary/10 rounded-lg">
                                <User className="h-4 w-4 text-primary" />
                              </div>
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-foreground">Manager</p>
                              <p className="text-sm text-foreground mt-1">{userProfile?.manager}</p>
                            </div>
                          </div>

                          {/* Join Date */}
                          <div className="flex items-start gap-3 p-4 rounded-lg border border-border bg-muted/30">
                            <div className="flex-shrink-0 mt-1">
                              <div className="p-2 bg-primary/10 rounded-lg">
                                <Calendar className="h-4 w-4 text-primary" />
                              </div>
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-foreground">Join Date</p>
                              <p className="text-sm text-foreground mt-1">{formatDate(userProfile?.created_at)}</p>
                            </div>
                          </div>

                          {/* Employee ID */}
                          <div className="flex items-start gap-3 p-4 rounded-lg border border-border bg-muted/30 md:col-span-2">
                            <div className="flex-shrink-0 mt-1">
                              <div className="p-2 bg-primary/10 rounded-lg">
                                <User className="h-4 w-4 text-primary" />
                              </div>
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-foreground">Employee ID</p>
                              <p className="text-sm text-foreground mt-1">{userProfile?.employeeId}</p>
                            </div>
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>

              
                {/* Settings Tab */}
                <TabsContent value="settings" className="space-y-6">
                  <Card className="shadow-lg border-border">
                    <CardContent className="p-8">
                      {/* Account Settings Header */}
                      <div className="mb-8">
                        <h2 className="text-xl font-semibold text-foreground">Account Settings</h2>
                        <p className="text-sm text-muted-foreground mt-1">Manage your account preferences and security settings</p>
                      </div>

                      {/* Theme Customization Section */}
                      <div className="mb-8">
                        <div className="flex items-center gap-3 mb-6">
                          <div className="p-2 bg-purple-100 dark:bg-purple-900/20 rounded-lg">
                            <Palette className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-foreground">Theme Customization</h3>
                            <p className="text-sm text-muted-foreground">Personalize your interface appearance</p>
                          </div>
                        </div>

                        {/* Theme Mode */}
                        <div className="mb-6">
                          <Label className="text-sm font-semibold text-foreground mb-3 block">Theme Mode</Label>
                          <div className="grid grid-cols-3 gap-3">
                            <Button
                              variant={themeMode === 'light' ? 'default' : 'outline'}
                              className={`h-16 flex-col gap-2 ${themeMode === 'light' ? 'border-primary bg-primary text-white' : 'border-border hover:bg-muted'}`}
                              onClick={() => handleThemeModeChange('light')}
                            >
                              <Sun className="h-5 w-5" />
                              <span>Light</span>
                            </Button>
                            <Button
                              variant={themeMode === 'dark' ? 'default' : 'outline'}
                              className={`h-16 flex-col gap-2 ${themeMode === 'dark' ? 'border-primary bg-primary text-white' : 'border-border hover:bg-muted'}`}
                              onClick={() => handleThemeModeChange('dark')}
                            >
                              <Moon className="h-5 w-5" />
                              <span>Dark</span>
                            </Button>
                            <Button
                              variant={themeMode === 'system' ? 'default' : 'outline'}
                              className={`h-16 flex-col gap-2 ${themeMode === 'system' ? 'border-primary bg-primary text-white' : 'border-border hover:bg-muted'}`}
                              onClick={() => handleThemeModeChange('system')}
                            >
                              <Monitor className="h-5 w-5" />
                              <span>System</span>
                            </Button>
                          </div>
                        </div>

                        {/* Color Themes */}
                        <div className="mb-6">
                          <Label className="text-sm font-semibold text-foreground mb-3 block">Color Themes</Label>
                          <div className="grid grid-cols-4 gap-3">
                            {themePresets.map((preset) => (
                              <button
                                key={preset.name}
                                onClick={() => handlePresetChange(preset.name)}
                                className={`flex items-center gap-2 p-3 rounded-lg border-2 transition-all duration-200 ${
                                  selectedPreset === preset.name
                                    ? 'border-primary bg-primary text-white shadow-md'
                                    : 'border-border bg-muted/30 text-foreground hover:border-primary/50 hover:bg-muted/50'
                                }`}
                              >
                                <div
                                  className="w-3 h-3 rounded-full flex-shrink-0"
                                  style={{ backgroundColor: preset.primaryColor }}
                                />
                                <span className="text-sm font-medium truncate">{preset.name}</span>
                              </button>
                            ))}
                          </div>
                          <p className="text-xs text-muted-foreground mt-1">Choose your preferred color theme</p>
                        </div>

                        {/* Custom Primary Color */}
                        <div className="mb-6">
                          <Label className="text-sm font-semibold text-foreground mb-3 block">Custom Primary Color</Label>
                          <div className="flex items-center gap-3">
                            <Dialog open={showColorPicker} onOpenChange={setShowColorPicker}>
                              <DialogTrigger asChild>
                                <div 
                                  className="w-10 h-10 rounded border border-border flex-shrink-0 cursor-pointer hover:border-primary transition-colors"
                                  style={{ backgroundColor: customColor }}
                                />
                              </DialogTrigger>
                              <DialogContent className="sm:max-w-md">
                                <DialogHeader>
                                  <DialogTitle>Custom Primary Color</DialogTitle>
                                  <DialogDescription>
                                    Choose a custom color for your theme
                                  </DialogDescription>
                                </DialogHeader>
                                <div className="space-y-4">
                                  {/* Color Preview */}
                                  <div className="flex items-center gap-3">
                                    <div 
                                      className="w-12 h-8 rounded border border-border"
                                      style={{ backgroundColor: customColor }}
                                    />
                                    <Input
                                      value={customColor}
                                      onChange={(e) => handleColorChange(e.target.value)}
                                      className="flex-1"
                                      placeholder="#0068FF"
                                    />
                                  </div>
                                  
                                  {/* Color Gradient Picker Area */}
                                  <div className="relative">
                                    <div 
                                      className="w-full h-48 rounded-lg border border-border cursor-crosshair"
                                      style={{
                                        background: `linear-gradient(to right, 
                                          hsl(0, 100%, 50%), 
                                          hsl(60, 100%, 50%), 
                                          hsl(120, 100%, 50%), 
                                          hsl(180, 100%, 50%), 
                                          hsl(240, 100%, 50%), 
                                          hsl(300, 100%, 50%), 
                                          hsl(360, 100%, 50%)),
                                        linear-gradient(to bottom, 
                                          transparent, 
                                          rgba(0,0,0,0.5))`
                                      }}
                                      onClick={(e) => {
                                        const rect = e.currentTarget.getBoundingClientRect();
                                        const x = e.clientX - rect.left;
                                        const y = e.clientY - rect.top;
                                        const hue = (x / rect.width) * 360;
                                        const saturation = 100;
                                        const lightness = 50 - (y / rect.height) * 25;
                                        
                                        // Convert HSL to RGB
                                        const h = hue / 360;
                                        const s = saturation / 100;
                                        const l = lightness / 100;
                                        
                                        const c = (1 - Math.abs(2 * l - 1)) * s;
                                        const x1 = c * (1 - Math.abs((h * 6) % 2 - 1));
                                        const m = l - c / 2;
                                        let r = 0, g = 0, b = 0;
                                        
                                        if (0 <= h && h < 1/6) { r = c; g = x1; b = 0; }
                                        else if (1/6 <= h && h < 2/6) { r = x1; g = c; b = 0; }
                                        else if (2/6 <= h && h < 3/6) { r = 0; g = c; b = x1; }
                                        else if (3/6 <= h && h < 4/6) { r = 0; g = x1; b = c; }
                                        else if (4/6 <= h && h < 5/6) { r = x1; g = 0; b = c; }
                                        else if (5/6 <= h && h < 1) { r = c; g = 0; b = x1; }
                                        
                                        r = Math.round((r + m) * 255);
                                        g = Math.round((g + m) * 255);
                                        b = Math.round((b + m) * 255);
                                        
                                        const hex = rgbToHex(r, g, b);
                                        handleColorChange(hex);
                                      }}
                                    />
                                    
                                    {/* Color Rainbow Spectrum */}
                                    <div className="flex items-center gap-1 mt-3">
                                      <Paintbrush className="h-4 w-4 text-muted-foreground" />
                                      <div className="flex-1 h-6 rounded-full border border-border overflow-hidden">
                                        <div 
                                          className="w-full h-full"
                                          style={{
                                            background: 'linear-gradient(to right, #ff0000, #ff8000, #ffff00, #80ff00, #00ff00, #00ff80, #00ffff, #0080ff, #0000ff, #8000ff, #ff00ff, #ff0080, #ff0000)'
                                          }}
                                        />
                                      </div>
                                    </div>
                                  </div>
                                  
                                  {/* RGB Controls */}
                                  <div className="grid grid-cols-3 gap-3">
                                    <div className="text-center">
                                      <Label className="text-xs text-muted-foreground">R</Label>
                                      <Input
                                        type="number"
                                        min="0"
                                        max="255"
                                        value={colorPickerValues.r}
                                        onChange={(e) => handleRgbChange('r', parseInt(e.target.value) || 0)}
                                        className="text-center mt-1"
                                      />
                                    </div>
                                    <div className="text-center">
                                      <Label className="text-xs text-muted-foreground">G</Label>
                                      <Input
                                        type="number"
                                        min="0"
                                        max="255"
                                        value={colorPickerValues.g}
                                        onChange={(e) => handleRgbChange('g', parseInt(e.target.value) || 0)}
                                        className="text-center mt-1"
                                      />
                                    </div>
                                    <div className="text-center">
                                      <Label className="text-xs text-muted-foreground">B</Label>
                                      <Input
                                        type="number"
                                        min="0"
                                        max="255"
                                        value={colorPickerValues.b}
                                        onChange={(e) => handleRgbChange('b', parseInt(e.target.value) || 0)}
                                        className="text-center mt-1"
                                      />
                                    </div>
                                  </div>
                                </div>
                                <div className="flex justify-end gap-2 mt-6">
                                  <Button variant="outline" onClick={() => setShowColorPicker(false)}>
                                    Cancel
                                  </Button>
                                  <Button onClick={() => setShowColorPicker(false)}>
                                    Apply Color
                                  </Button>
                                </div>
                              </DialogContent>
                            </Dialog>
                            <Input
                              value={customColor}
                              onChange={(e) => handleColorChange(e.target.value)}
                              className="flex-1"
                              placeholder="#0068FF"
                            />
                            <Button variant="outline" size="sm" onClick={resetToDefault}>
                              Reset
                            </Button>
                          </div>
                          <p className="text-xs text-muted-foreground mt-1">Enter a hex color code or use the color picker to customize your theme</p>
                        </div>

                        {/* Theme Preview */}
                        <div className="mb-8">
                          <Label className="text-sm font-semibold text-foreground mb-3 block">Theme Preview</Label>
                          <div className="flex items-center gap-2">
                            <div 
                              className="w-8 h-6 rounded border border-border"
                              style={{ backgroundColor: customColor }}
                            ></div>
                            <div className="w-8 h-6 bg-gray-200 dark:bg-gray-700 rounded border border-border"></div>
                            <div className="w-8 h-6 bg-gray-100 dark:bg-gray-800 rounded border border-border"></div>
                          </div>
                        </div>
                      </div>

                      <Separator className="my-8" />

                      {/* Security Settings */}
                      <div className="space-y-4">
                        {/* Password */}
                        <Dialog open={showPasswordDialog} onOpenChange={setShowPasswordDialog}>
                          <div className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-muted/30 transition-colors">
                            <div className="flex items-center gap-3">
                              <div className="p-2 bg-yellow-100 dark:bg-yellow-900/20 rounded-lg">
                                <Key className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
                              </div>
                              <div>
                                <div className="font-medium text-foreground">Password</div>
                                <div className="text-sm text-muted-foreground">Last changed 30 days ago</div>
                              </div>
                            </div>
                            <DialogTrigger asChild>
                              <Button variant="outline" size="sm">
                                Change Password
                              </Button>
                            </DialogTrigger>
                          </div>
                          <DialogContent className="sm:max-w-md">
                            <DialogHeader>
                              <DialogTitle>Change Password</DialogTitle>
                              <DialogDescription>
                                Enter your current password and choose a new one.
                              </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4">
                              <div className="space-y-2">
                                <Label htmlFor="current-password">Current Password</Label>
                                <Input
                                  id="current-password"
                                  type="password"
                                  value={passwordForm.currentPassword}
                                  onChange={(e) => handlePasswordChange('currentPassword', e.target.value)}
                                  className="border-input-grey"
                                />
                                {passwordErrors.currentPassword && (
                                  <p className="text-sm text-destructive">{passwordErrors.currentPassword}</p>
                                )}
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="new-password">New Password</Label>
                                <Input
                                  id="new-password"
                                  type="password"
                                  value={passwordForm.newPassword}
                                  onChange={(e) => handlePasswordChange('newPassword', e.target.value)}
                                  className="border-input-grey"
                                />
                                {passwordErrors.newPassword && (
                                  <p className="text-sm text-destructive">{passwordErrors.newPassword}</p>
                                )}
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="confirm-password">Confirm New Password</Label>
                                <Input
                                  id="confirm-password"
                                  type="password"
                                  value={passwordForm.confirmPassword}
                                  onChange={(e) => handlePasswordChange('confirmPassword', e.target.value)}
                                  className="border-input-grey"
                                />
                                {passwordErrors.confirmPassword && (
                                  <p className="text-sm text-destructive">{passwordErrors.confirmPassword}</p>
                                )}
                              </div>
                            </div>
                            <div className="flex justify-end gap-2 mt-6">
                              <Button variant="outline" onClick={handleCancelPasswordChange}>
                                Cancel
                              </Button>
                              <Button onClick={handlePasswordSubmit}>
                                Change Password
                              </Button>
                            </div>
                          </DialogContent>
                        </Dialog>

                        {/* Email Notifications */}
                        <div className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-muted/30 transition-colors">
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
                              <Bell className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                            </div>
                            <div>
                              <div className="font-medium text-foreground">Email Notifications</div>
                              <div className="text-sm text-muted-foreground">Receive updates about asset changes</div>
                            </div>
                          </div>
                          <Button variant="outline" size="sm">
                            Configure
                          </Button>
                        </div>

                        {/* Language & Region */}
                        <div className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-muted/30 transition-colors">
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-green-100 dark:bg-green-900/20 rounded-lg">
                              <Globe className="h-5 w-5 text-green-600 dark:text-green-400" />
                            </div>
                            <div>
                              <div className="font-medium text-foreground">Language & Region</div>
                              <div className="text-sm text-muted-foreground">English (United States)</div>
                            </div>
                          </div>
                          <Button variant="outline" size="sm">
                            Change
                          </Button>
                        </div>

                        {/* Disable Account Section */}
                        <div className="mt-8 p-6 rounded-lg bg-orange-50 dark:bg-orange-900/10 border border-orange-200 dark:border-orange-800">
                          <div className="flex items-start gap-3">
                            <div className="p-2 bg-orange-100 dark:bg-orange-900/20 rounded-lg flex-shrink-0">
                              <AlertTriangle className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                            </div>
                            <div className="flex-1">
                              <h4 className="font-semibold text-orange-900 dark:text-orange-100 mb-2">Disable Account</h4>
                              <p className="text-sm text-orange-700 dark:text-orange-300 mb-4">
                                These actions cannot be undone. Please proceed with caution.
                              </p>
                              <Dialog open={showDeactivateDialog} onOpenChange={setShowDeactivateDialog}>
                                <DialogTrigger asChild>
                                  <Button 
                                    variant="outline" 
                                    size="sm"
                                    className="border-orange-300 dark:border-orange-700 text-orange-700 dark:text-orange-300 hover:bg-orange-100 dark:hover:bg-orange-900/20 hover:text-orange-800 dark:hover:text-orange-200"
                                  >
                                    Deactivate Account
                                  </Button>
                                </DialogTrigger>
                                <DialogContent className="sm:max-w-md">
                                  <DialogHeader>
                                    <DialogTitle className="flex items-center gap-2 text-orange-700 dark:text-orange-300">
                                      <AlertTriangle className="h-5 w-5" />
                                      Confirm Account Deactivation
                                    </DialogTitle>
                                    <DialogDescription className="text-muted-foreground">
                                      This action cannot be undone. Your account will be deactivated and you will be logged out.
                                    </DialogDescription>
                                  </DialogHeader>
                                  <div className="space-y-4">
                                    <div className="p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg border border-orange-200 dark:border-orange-800">
                                      <h4 className="font-medium text-orange-900 dark:text-orange-100 mb-2">What happens when you deactivate your account?</h4>
                                      <ul className="text-sm text-orange-700 dark:text-orange-300 space-y-1">
                                        <li>• Your account will be immediately deactivated</li>
                                        <li>• You will be logged out of all devices</li>
                                        <li>• Your data will be preserved but inaccessible</li>
                                        <li>• You can contact support to reactivate your account</li>
                                      </ul>
                                    </div>
                                    <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800">
                                      <p className="text-sm font-medium text-red-900 dark:text-red-100">
                                        ⚠️ This action cannot be undone without contacting support.
                                      </p>
                                    </div>
                                  </div>
                                  <div className="flex justify-end gap-3 mt-6">
                                    <Button variant="outline" onClick={handleCancelDeactivation}>
                                      Cancel
                                    </Button>
                                    <Button 
                                      onClick={handleDeactivateAccount}
                                      className="bg-orange-600 hover:bg-orange-700 text-white border-orange-600 hover:border-orange-700"
                                    >
                                      Yes, Deactivate Account
                                    </Button>
                                  </div>
                                </DialogContent>
                              </Dialog>
                            </div>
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
    
    

  );
}


export default UserProfilePage