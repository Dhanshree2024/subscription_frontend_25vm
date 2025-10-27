"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation"; // ✅ correct import
import { Button } from "../(components)/(models)/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../(components)/(models)/collapsible";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, } from "../(components)/(models)/alert-dialog";
import { Building2, Armchair, Users, ShoppingBag, MapPin, Laptop, Server, Smartphone, HardDrive, Settings, BarChart3, Package, Search, Trash2, ChevronDown, ChevronRight, Monitor, Printer, Cable, Mouse, RectangleHorizontal, ArrowUpDown, Activity, TrendingDown, Shield, Tags, FileText, UserCheck, Building, Layers, Grid, List, CheckCircle, Camera, Projector, Lightbulb, Zap, PenTool, BookOpen, AlertTriangle, PackagePlus, Archive, ChevronRight as ChevronRightIcon, Phone, MapPin as LocationIcon, Globe, Key, ClipboardCheck, BarChart, Star, Heart, Banknote, FolderKanban, Truck, FileChartColumn } from "lucide-react";
import { Logo } from "./Logo";
import { toast } from "sonner";
import { handleLogout} from "@/app/(auth)/api/signIn";
import { decrypt } from "@/app/(auth)/encryption";
import Cookies from "js-cookie";
import axios from "axios";
import { Avatar, AvatarFallback, AvatarImage } from "./(models)/avatar";


interface SidebarProps {
  onLogout?: () => void;
  // onOpenUserProfile?: () => void;
}

const SideBarComponent = ({ onLogout}: SidebarProps) => {


  const router = useRouter();
   const encryptedUserId = Cookies.get("main_user_id");
  const currentUserId = encryptedUserId ? parseInt(decrypt(encryptedUserId)) : null;
  
  const [userName, setUserName] = useState("Super Admin");
  const [loginUserData,setLoginUserData]=useState([])
 
   useEffect(() => {
    // Function to fetch user data
    const fetchUserData = async () => {
      try {
        const path = `${process.env.NEXT_PUBLIC_API_URL}/auth/fetch-profile`;
 
        const response = await axios.get(
          path,
          {
            withCredentials: true, // Send cookies
            headers: {
              "X-API-KEY": "Asset@2024", // Additional headers if needed
            },
          }
        );
        setLoginUserData(response.data.result)
         if (response.data && response.data.result.first_name) {
          const full_name = response.data.result.first_name + " " + response.data.result.last_name
          setUserName(full_name);
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    };
    fetchUserData();
  }, []);

const getInitials = (first_name: string, last_name: string) => {
    return `${first_name?.charAt(0)}${last_name?.charAt(0)}`.toUpperCase();
  };


  const onOpenUserProfile =() =>{
  window.location.href = "/user-profile";
}

  const [activeSection, setActiveSection] = useState("dashboard");

  const [expandedSettings, setExpandedSettings] = useState(false);
  const [expandedOrganizational, setExpandedOrganizational] = useState(false);
  const [expandedAssetSettings, setExpandedAssetSettings] = useState(false);
  const [expandedItAssets, setExpandedItAssets] = useState(false);
  const [expandedNonItAssets, setExpandedNonItAssets] = useState(false);

  // New IT Asset Category states
  const [expandedHardware, setExpandedHardware] = useState(false);
  const [expandedSoftware, setExpandedSoftware] = useState(false);
  const [expandedCloud, setExpandedCloud] = useState(false);
  const [expandedData, setExpandedData] = useState(false);
  const [expandedConsumable, setExpandedConsumable] = useState(false);

  // Legacy states (keeping for backward compatibility)
  const [expandedAccessPoint, setExpandedAccessPoint] = useState(false);
  const [expandedAppSoftware, setExpandedAppSoftware] = useState(false);
  const [expandedBusinessApp, setExpandedBusinessApp] = useState(false);
  const [expandedElectrical, setExpandedElectrical] = useState(false);
  const [expandedFurniture, setExpandedFurniture] = useState(false);
  const [expandedOfficeEquipment, setExpandedOfficeEquipment] = useState(false);
  const [expandedAudit, setExpandedAudit] = useState(false);
  const [expandedReports, setExpandedReports] = useState(false);
  const [expandedManageAsset, setExpandedManageAsset] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [showAddUserDialog, setShowAddUserDialog] = useState(false);



  // Import User states
  const [showImportUserDialog, setShowImportUserDialog] = useState(false);
  const [importFile, setImportFile] = useState<File | null>(null);
  const [importPreviewData, setImportPreviewData] = useState<any[]>([]);
  const [importErrors, setImportErrors] = useState<string[]>([]);
  const [isProcessingImport, setIsProcessingImport] = useState(false);
  const [importStep, setImportStep] = useState<
    "upload" | "preview" | "processing" | "complete"
  >("upload");

  // Favorites functionality
  const [favorites, setFavorites] = useState<string[]>([]);
  const [expandedFavorites, setExpandedFavorites] = useState(true);

  // Load favorites from localStorage on mount
  useEffect(() => {
    const savedFavorites = localStorage.getItem("norbik-favorites");
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  }, []);

  // Save favorites to localStorage whenever favorites change
  useEffect(() => {
    localStorage.setItem("norbik-favorites", JSON.stringify(favorites));
  }, [favorites]);

  // Handler functions for location management
  const handleAddLocation = (locationData: any) => {
    console.log("Adding location:", locationData);
    // In a real app, this would make an API call to save the location
    // For now, we'll just show a success message
    toast.success("Location added successfully");
  };

  // Favorites management functions
  const toggleFavorite = (itemId: string, itemName: string) => {
    const isFavorite = favorites.includes(itemId);

    if (isFavorite) {
      setFavorites((prev) => prev.filter((id) => id !== itemId));
      toast.success(`Removed "${itemName}" from favorites`);
    } else {
      setFavorites((prev) => [...prev, itemId]);
      toast.success(`Added "${itemName}" to favorites`);
    }
  };

  // Logout confirmation handlers
  const handleLogoutClick = () => {
    setShowLogoutConfirm(true);
  };

  const handleLogoutConfirm = () => {
    setShowLogoutConfirm(false);
    handleLogout();
  };

  const handleLogoutCancel = () => {
    setShowLogoutConfirm(false);
  };


  const getFavoriteMenuItems = () => {
    const menuItems = [
      { id: "pricing", name: "Pricing", icon: MapPin },


      // { id: "audit", name: "Audit", icon: ClipboardCheck },
      // { id: "audit-depreciation", name: "Depreciation", icon: TrendingDown },
      // { id: "audit-drill", name: "Audit Drill", icon: Search },
      // { id: "audit-setting", name: "Audit Setting", icon: Settings },
      // { id: "audit-reports", name: "Audit Reports", icon: FileText },
      // { id: "reports", name: "Reports", icon: BarChart },
      // { id: "reports-tracking", name: "Tracking Report", icon: Activity },
      // {
      //   id: "reports-exceptional",
      //   name: "Exceptional Report",
      //   icon: AlertTriangle,
      // },
      // {
      //   id: "reports-transfer-disposal",
      //   name: "Transfer and Disposal",
      //   icon: Archive,
      // },
      // { id: "reports-consumable", name: "Consumable", icon: Package },
      // {
      //   id: "reports-administration",
      //   name: "Administration Reports",
      //   icon: UserCheck,
      // },
      // { id: "manage-asset", name: "Manage Asset", icon: Package },
      // { id: "manage-asset-add-stock", name: "Add Stock", icon: PackagePlus },
      // {
      //   id: "manage-asset-live-stock",
      //   name: "Live stock- widget",
      //   icon: Activity,
      // },
      // { id: "manage-asset-allocation", name: "Allocation", icon: UserCheck },
      // { id: "manage-asset-transfer", name: "Transfer", icon: ArrowUpDown },
      // { id: "manage-asset-scrap", name: "Scrap", icon: Trash2 },
      // { id: "organization", name: "Organization", icon: Building2 },
      // { id: "roles-permissions", name: "Role & Permission", icon: Shield },
      // { id: "users", name: "User", icon: Users },
      // { id: "branch", name: "Location", icon: MapPin },
      // { id: "vendors", name: "Vendor", icon: ShoppingBag },
      // { id: "categories", name: "Categories", icon: Layers },
      // { id: "subcategories", name: "Sub Categories", icon: Grid },
      // { id: "items", name: "Items", icon: List },
      // { id: "fields", name: "Fields", icon: FileText },
      // { id: "status", name: "Status", icon: Tags },
      // { id: "working-status", name: "Working Status", icon: Activity },
      // { id: "ownership-status", name: "Ownership Status", icon: CheckCircle },
    ];

    return menuItems.filter((item) => favorites.includes(item.id));
  };

  return (

    <>

      <div className="fixed inset-y-0 left-0 z-50 w-64 bg-sidebar-bg border-r border-border-divider">
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center h-16 px-6 border-b border-border-divider">
            <Logo size="xl" className="text-white" />
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
            {/* Favorites Section */}
            {favorites.length > 0 && (
              <div className="mb-4">
                <Collapsible
                  open={expandedFavorites}
                  onOpenChange={setExpandedFavorites}
                >
                  <CollapsibleTrigger asChild>
                    <div className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary transition-colors cursor-pointer">
                      <Heart className="h-4 w-4" />
                      Favorites ({favorites.length})
                      {expandedFavorites ? (
                        <ChevronDown className="h-4 w-4 ml-auto" />
                      ) : (
                        <ChevronRight className="h-4 w-4 ml-auto" />
                      )}
                    </div>
                  </CollapsibleTrigger>
                  <CollapsibleContent className="space-y-1 ml-4">
                    {getFavoriteMenuItems().map((item) => (
                      <div key={item.id} className="flex items-center gap-1">
                        <button
                          className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${activeSection === item.id
                            ? "bg-brand-primary text-white"
                            : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                            }`}
                          onClick={() => setActiveSection(item.id)}
                        >
                          <item.icon className="h-4 w-4" />
                          {item.name}
                        </button>
                        <button
                          onClick={() => toggleFavorite(item.id, item.name)}
                          className="p-1 rounded hover:bg-brand-hover transition-colors"
                        >
                          <Star className="h-3 w-3 text-yellow-500 fill-yellow-500" />
                        </button>
                      </div>
                    ))}
                  </CollapsibleContent>
                </Collapsible>
                <div className="h-px bg-border my-4 mx-3" />
              </div>
            )}

            {/* Dashboard  // onClick={() => setActiveSection("dashboard")}*/}
            
            <button
              className={`group w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${activeSection === "dashboard"
                ? "bg-brand-primary text-white"
                : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                }`}
              onClick={() => {
                setActiveSection("dashboard");
                router.push("/dashboard");
              }}
            >
              <BarChart3 className="h-4 w-4" />
              Dashboard
              <span
                onClick={(e) => {
                  e.stopPropagation();
                  toggleFavorite("dashboard", "Dashboard");
                }}
                className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded hover:bg-brand-hover cursor-pointer"
              >
                <Star
                  className={`h-3 w-3 ${favorites.includes("dashboard")
                    ? "text-yellow-500 fill-yellow-500"
                    : "text-sidebar-text-inactive"
                    }`}
                />
              </span>
            </button>


            {/* Subscriptions */}

            <button
              className={`group w-full  flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${activeSection === "subscription"
                ? "bg-brand-primary text-white"
                : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                }`}
              onClick={() => {
                setActiveSection("subscription");
                router.push("/organizations-subscriptions");
              }}
            >
              <ClipboardCheck className="h-4 w-4" />
              Subscriptions
              <span
                onClick={(e) => {
                  e.stopPropagation();
                  toggleFavorite("subscription", "Subscriptions");
                }}
                className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded hover:bg-brand-hover cursor-pointer"
              >
                <Star
                  className={`h-3 w-3 ${favorites.includes("subscription")
                    ? "text-yellow-500 fill-yellow-500"
                    : "text-sidebar-text-inactive"
                    }`}
                />
              </span>
            </button>

                        {/* Pricing */}

            <button
              className={`group w-full  flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${activeSection === "request"
                ? "bg-brand-primary text-white"
                : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                }`}
              onClick={() => {
                setActiveSection("request");
                router.push("/offline-request");
              }}
            >
              <FileText className="h-4 w-4" />
              Order Management
              <span
                onClick={(e) => {
                  e.stopPropagation();
                  toggleFavorite("request", "Request");
                }}
                className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded hover:bg-brand-hover cursor-pointer"
              >
                <Star
                  className={`h-3 w-3 ${favorites.includes("request")
                    ? "text-yellow-500 fill-yellow-500"
                    : "text-sidebar-text-inactive"
                    }`}
                />
              </span>
            </button>

            {/* Customers*/}

            <button
              className={`group w-full  flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${activeSection === "customer"
                ? "bg-brand-primary text-white"
                : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                }`}
              onClick={() => {
                setActiveSection("customer");
                router.push("/subscription-customers");
              }}
            >
              <Users className="h-4 w-4" />
              Customers
              <span
                onClick={(e) => {
                  e.stopPropagation();
                  toggleFavorite("customer", "Customer");
                }}
                className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded hover:bg-brand-hover cursor-pointer"
              >
                <Star
                  className={`h-3 w-3 ${favorites.includes("customer")
                    ? "text-yellow-500 fill-yellow-500"
                    : "text-sidebar-text-inactive"
                    }`}
                />
              </span>
            </button>




            {/* Pricing */}

            <button
              className={`group w-full  flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${activeSection === "renewals"
                ? "bg-brand-primary text-white"
                : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                }`}
              onClick={() => {
                setActiveSection("renewals");
                router.push("/renewals");
              }}
            >
              <FileText className="h-4 w-4" />
              Renewals
              <span
                onClick={(e) => {
                  e.stopPropagation();
                  toggleFavorite("renewals", "Renewals");
                }}
                className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded hover:bg-brand-hover cursor-pointer"
              >
                <Star
                  className={`h-3 w-3 ${favorites.includes("renewals")
                    ? "text-yellow-500 fill-yellow-500"
                    : "text-sidebar-text-inactive"
                    }`}
                />
              </span>
            </button>
            {/*  */}
                        {/* Pricing */}

            <button
              className={`group w-full  flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${activeSection === "pricing"
                ? "bg-brand-primary text-white"
                : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                }`}
              onClick={() => {
                setActiveSection("pricing");
                router.push("/pricing");
              }}
            >
              <Tags className="h-4 w-4" />
              Plans-Features Setting
              <span
                onClick={(e) => {
                  e.stopPropagation();
                  toggleFavorite("pricing", "Pricing");
                }}
                className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded hover:bg-brand-hover cursor-pointer"
              >
                <Star
                  className={`h-3 w-3 ${favorites.includes("pricing")
                    ? "text-yellow-500 fill-yellow-500"
                    : "text-sidebar-text-inactive"
                    }`}
                />
              </span>
            </button>
            {/* Settings */}
            <Collapsible open={expandedSettings} onOpenChange={setExpandedSettings}>
              <CollapsibleTrigger asChild>
                <div className="group w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary transition-colors cursor-pointer">
                  <Settings className="h-4 w-4" />
                  Setting
                  <span
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite("settings", "Setting");
                    }}
                    className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded hover:bg-brand-hover mr-1 cursor-pointer"
                  >
                    <Star
                      className={`h-3 w-3 ${
                        favorites.includes("settings")
                          ? "text-yellow-500 fill-yellow-500"
                          : "text-sidebar-text-inactive"
                      }`}
                    />
                  </span>
                  {expandedSettings ? (
                    <ChevronDown className="h-4 w-4" />
                  ) : (
                    <ChevronRight className="h-4 w-4" />
                  )}
                </div>
              </CollapsibleTrigger>

              <CollapsibleContent className="space-y-1 ml-4">
                {[
                  { key: "users", label: "User", icon: <Users className="h-4 w-4" />, route: "/users" },
                  // { key: "organization", label: "Organization", icon: <Building2 className="h-4 w-4" />, route: "/organization-profile" },
                  { key: "roles-permissions", label: "Role & Permission", icon: <Shield className="h-4 w-4" />, route: "/roles-permissions/role-view" },
                  { key: "products", label: "Products", icon: <MapPin className="h-4 w-4" />, route: "/products" },
                  // { key: "location", label: "Location", icon: <MapPin className="h-4 w-4" />, route: "/location" },
                  // { key: "vendors", label: "Vendor", icon: <ShoppingBag className="h-4 w-4" />, route: "/vendor" },
                  // { key: "Project", label: "Project", icon: <FolderKanban className="h-4 w-4" />, route: "/project" },
                  // { key: "Cost-Center", label: "Cost Center", icon: <Banknote className="h-4 w-4" />, route: "/cost-center" },
                ].map(({ key, label, icon, route }) => (
                  <div key={key} className="flex items-center gap-1">
                    <button
                      className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                        activeSection === key
                          ? "bg-brand-primary text-white"
                          : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                      }`}
                      onClick={() => {
                        setActiveSection(key);
                        router.push(route);
                      }}
                    >
                      {icon}
                      {label}
                    </button>
                    <button
                      onClick={() => toggleFavorite(key, label)}
                      className="p-1 rounded hover:bg-brand-hover transition-colors"
                    >
                      <Star
                        className={`h-3 w-3 ${
                          favorites.includes(key)
                            ? "text-yellow-500 fill-yellow-500"
                            : "text-sidebar-text-inactive"
                        }`}
                      />
                    </button>
                  </div>
                ))}
              </CollapsibleContent>
            </Collapsible>

            {/* Settings */}
            {/* <Collapsible
              open={expandedSettings}
              onOpenChange={setExpandedSettings}
            >
              <CollapsibleTrigger asChild>
                <div className="group w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary transition-colors cursor-pointer">
                  <Settings className="h-4 w-4" />
                  Setting
                  <span
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite("settings", "Setting");
                    }}
                    className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded hover:bg-brand-hover mr-1 cursor-pointer"
                  >
                    <Star
                      className={`h-3 w-3 ${favorites.includes("settings")
                        ? "text-yellow-500 fill-yellow-500"
                        : "text-sidebar-text-inactive"
                        }`}
                    />
                  </span>
                  {expandedSettings ? (
                    <ChevronDown className="h-4 w-4" />
                  ) : (
                    <ChevronRight className="h-4 w-4" />
                  )}
                </div>
              </CollapsibleTrigger>
              <CollapsibleContent className="space-y-1 ml-4">
                <Collapsible
                  open={expandedOrganizational}
                  onOpenChange={setExpandedOrganizational}
                >
                  <CollapsibleTrigger asChild>
                    <div className="flex items-center gap-1">
                      <div className="flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary transition-colors cursor-pointer">
                        <Building className="h-4 w-4" />
                        Organizational
                        {expandedOrganizational ? (
                          <ChevronDown className="h-4 w-4 ml-auto" />
                        ) : (
                          <ChevronRight className="h-4 w-4 ml-auto" />
                        )}
                      </div>
                      <span
                        onClick={() =>
                          toggleFavorite("organizational", "Organizational")
                        }
                        className="p-1 rounded hover:bg-brand-hover transition-colors cursor-pointer"
                      >
                        <Star
                          className={`h-3 w-3 ${favorites.includes("organizational")
                            ? "text-yellow-500 fill-yellow-500"
                            : "text-sidebar-text-inactive"
                            }`}
                        />
                      </span>
                    </div>
                  </CollapsibleTrigger>
                  <CollapsibleContent className="space-y-1 ml-4">
                    <div className="flex items-center gap-1">
                      <button
                        className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${activeSection === "organization"
                          ? "bg-brand-primary text-white"
                          : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                          }`}
                        onClick={() => {
                          setActiveSection("organization");
                          router.push("/organization-profile");
                        }}
                      >
                        <Building2 className="h-4 w-4" />
                        Organization
                      </button>
                      <button
                        onClick={() => toggleFavorite("organization", "Organization")}
                        className="p-1 rounded hover:bg-brand-hover transition-colors"
                      >
                        <Star
                          className={`h-3 w-3 ${favorites.includes("organization")
                            ? "text-yellow-500 fill-yellow-500"
                            : "text-sidebar-text-inactive"
                            }`}
                        />
                      </button>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${activeSection === "roles-permissions"
                          ? "bg-brand-primary text-white"
                          : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                          }`}

                        onClick={() => {
                          setActiveSection("roles-permissions");
                          router.push("/roles-permissions/role-view");
                        }}
                      >
                        <Shield className="h-4 w-4" />
                        Role & Permission
                      </button>
                      <button
                        onClick={() => toggleFavorite("roles-permissions", "Role & Permission")}
                        className="p-1 rounded hover:bg-brand-hover transition-colors"
                      >
                        <Star
                          className={`h-3 w-3 ${favorites.includes("roles-permissions")
                            ? "text-yellow-500 fill-yellow-500"
                            : "text-sidebar-text-inactive"
                            }`}
                        />
                      </button>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${activeSection === "users"
                          ? "bg-brand-primary text-white"
                          : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                          }`}
                        onClick={() => {
                          setActiveSection("users");
                          router.push("/users"); // ✅ fixed
                        }}
                      >
                        <Users className="h-4 w-4" />
                        User
                      </button>
                      <button
                        onClick={() => toggleFavorite("users", "User")}
                        className="p-1 rounded hover:bg-brand-hover transition-colors"
                      >
                        <Star
                          className={`h-3 w-3 ${favorites.includes("users")
                            ? "text-yellow-500 fill-yellow-500"
                            : "text-sidebar-text-inactive"
                            }`}
                        />
                      </button>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${activeSection === "location"
                          ? "bg-brand-primary text-white"
                          : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                          }`}
                        onClick={() => {
                          setActiveSection("location");
                          router.push("/location"); // ✅ fixed
                        }}
                      >
                        <MapPin className="h-4 w-4" />
                        Location
                      </button>
                      <button
                        onClick={() => toggleFavorite("branch", "Location")}
                        className="p-1 rounded hover:bg-brand-hover transition-colors"
                      >
                        <Star
                          className={`h-3 w-3 ${favorites.includes("branch")
                            ? "text-yellow-500 fill-yellow-500"
                            : "text-sidebar-text-inactive"
                            }`}
                        />
                      </button>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${activeSection === "vendors"
                          ? "bg-brand-primary text-white"
                          : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                          }`}
                        onClick={() => {
                          setActiveSection("vendors");
                          router.push("/vendor"); // ✅ fixed
                        }}
                      >
                        <ShoppingBag className="h-4 w-4" />
                        Vendor
                      </button>
                      <button
                        onClick={() => toggleFavorite("vendors", "Vendor")}
                        className="p-1 rounded hover:bg-brand-hover transition-colors"
                      >
                        <Star
                          className={`h-3 w-3 ${favorites.includes("vendors")
                            ? "text-yellow-500 fill-yellow-500"
                            : "text-sidebar-text-inactive"
                            }`}
                        />
                      </button>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${activeSection === "Project"
                          ? "bg-brand-primary text-white"
                          : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                          }`}

                        onClick={() => {
                          setActiveSection("Project");
                          router.push("/project"); // ✅ fixed
                        }}

                      >
                        <FolderKanban className="h-4 w-4" />
                        Project
                      </button>
                      <button
                        onClick={() => toggleFavorite("Project", "Project")}
                        className="p-1 rounded hover:bg-brand-hover transition-colors"
                      >
                        <Star
                          className={`h-3 w-3 ${favorites.includes("Project")
                            ? "text-yellow-500 fill-yellow-500"
                            : "text-sidebar-text-inactive"
                            }`}
                        />
                      </button>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${activeSection === "Cost-Center"
                          ? "bg-brand-primary text-white"
                          : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                          }`}
                        onClick={() => {
                          setActiveSection("Cost-Center")
                          router.push("/cost-center");
                        }}
                      >
                        <Banknote className="h-4 w-4" />
                        Cost Center
                      </button>
                      <button
                        onClick={() => toggleFavorite("Cost-Center", "Cost Center")}
                        className="p-1 rounded hover:bg-brand-hover transition-colors"
                      >
                        <Star
                          className={`h-3 w-3 ${favorites.includes("Cost-Center")
                            ? "text-yellow-500 fill-yellow-500"
                            : "text-sidebar-text-inactive"
                            }`}
                        />
                      </button>
                    </div>

                  </CollapsibleContent>
                </Collapsible>

              </CollapsibleContent>
            </Collapsible> */}
          </nav>

            {/* User section */}
          <div className="p-4 border-t border-border-divider">
            <div
              className="flex items-center gap-3 mb-3 p-2 rounded-lg hover:bg-sidebar-accent/10 cursor-pointer transition-colors duration-200"
              onClick={onOpenUserProfile}
            >
              <div className="w-8 h-8 bg-brand-primary rounded-full flex items-center justify-center">
                <span className="text-xs font-medium text-white">
                  <Avatar >
                        {/* <AvatarImage src={userProfile?.avatar?.avatar} alt={`${userProfile?.first_name} ${userProfile?.last_name}`} /> */}
                        <AvatarFallback className="text-xl bg-primary text-white font-semibold">
                          {getInitials(loginUserData?.first_name, loginUserData?.last_name)}
                        </AvatarFallback>
                      </Avatar>
                </span>
              </div>
              <div>
                <p className="text-sm font-medium text-sidebar-text-active">
                   {userName}
                </p>
                <p className="text-xs text-sidebar-text-inactive">
                   {loginUserData?.matchedUser?.user_role?.role_name}
                </p>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="w-full text-sidebar-text-inactive border-border-divider hover:bg-brand-hover"
              onClick={handleLogoutClick}
            >
              Logout
            </Button>
          </div>
        </div>
      </div>



      <AlertDialog open={showLogoutConfirm} onOpenChange={setShowLogoutConfirm}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirm Logout</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to logout? You will be redirected to the
              login page.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={handleLogoutCancel}>
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction onClick={handleLogoutConfirm}>
              Logout
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>

  )
}

export default SideBarComponent;