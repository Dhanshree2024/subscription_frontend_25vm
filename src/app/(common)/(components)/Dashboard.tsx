import { useState, useMemo, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./(models)/card";
import { Badge } from "./(models)/badge";
import { Button } from "./(models)/button";
import { Input } from "./(models)/input";
import { Checkbox } from "./(models)/checkbox";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,

} from "./(models)/table";


import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,

} from "./(models)/pagination";

 

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,

} from "./(models)/dropdown-menu";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,

} from "./(models)/alert-dialog";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,

} from "./(models)/dialog";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "./(models)/avatar";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "./(models)/tabs";
import { Label } from "./(models)/label";
import { Switch } from "./(models)/switch";

import {
  Building2,
  Users,
  ShoppingBag,
  MapPin,
  Laptop,
  Server,
  Smartphone,
  HardDrive,
  Settings,
  BarChart3,
  PieChart,
  Package,
  Search,
  Filter,
  Plus,
  Edit,
  Trash2,
  Eye,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Monitor,
  Printer,
  Cable,
  Mouse,
  Keyboard,
  Armchair,
  RectangleHorizontal,
  Car,
  ArrowUpDown,
  SortAsc,
  SortDesc,
  Activity,
  TrendingUp,
  TrendingDown,
  Shield,
  Tags,
  FileText,
  UserCheck,
  Building,
  Layers,
  Grid,
  List,
  CheckCircle,
  Camera,
  Projector,
  Lightbulb,
  Zap,
  PenTool,
  BookOpen,
  Palette,
  AlertTriangle,
  Upload,
  UserPlus,
  PackagePlus,
  Download,
  X,
  Archive,
  ChevronLeft,
  ChevronRight as ChevronRightIcon,
  User,
  LogOut,
  Mail,
  Phone,
  Calendar,
  MapPin as LocationIcon,
  Globe,
  Save,
  Check,
  MoreVertical,
  Key,
  ClipboardCheck,
  BarChart,
  Star,
  Heart,
} from "lucide-react";
import {
  PieChart as RechartsPieChart,
  Cell,
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import { Logo } from "./Logo";
import { OrganizationProfile } from "./OrganizationProfile";
import { AssetStatusWidget } from "./AssetStatusWidget";
import { PieChartWidget } from "./PieChartWidget";
import { PhoneNumberInput } from "./PhoneNumberInput";
import { RolesPermissionsPage } from "./RolesPermissionsPage";
// import { AddLocationForm } from "./AddLocationForm";
import { VendorForm } from "./VendorForm";
import { toast } from "sonner";

import { SelectTrigger } from "./(models)/select";
// import { AssetSetupPage } from "./AssetSetupPage";
// import { ItemMasterPage } from "./ItemMasterPage";
// import { toast } from "sonner@2.0.3";



interface DashboardProps {
  onLogout: () => void;
  onOpenUserProfile?: () => void;
}

type AssetType = "IT" | "Non-IT";
type AssetStatus =
  | "In Use"
  | "Available"
  | "Maintenance"
  | "Retired"
  | "Lost"
  | "Damaged";
type WorkingStatus = "Working" | "Not Working" | "Under Repair" | "Unknown";
type OwnershipStatus = "Company Owned" | "Leased" | "Rented" | "Personal";
type SortField =
  | "id"
  | "name"
  | "type"
  | "category"
  | "status"
  | "assignedTo"
  | "location"
  | "purchaseDate";
type SortOrder = "asc" | "desc";

interface Asset {
  id: string;
  name: string;
  type: AssetType;
  category: string;
  subcategory: string;
  status: AssetStatus;
  workingStatus: WorkingStatus;
  ownershipStatus: OwnershipStatus;
  assignedTo: string;
  location: string;
  purchaseDate: string;
  purchasePrice: number;
  serialNumber: string;
  model: string;
  manufacturer: string;
}

// Generate 50 mock assets
const generateMockAssets = (): Asset[] => {
  const itCategories = [
    "Access Point",
    "Application Software",
    "Business Application",
  ];
  const itSubcategories: Record<string, string[]> = {
    "Access Point": ["video camera", "door camera", "Conference Camera"],
    "Application Software": ["Projector", "Led Light"],
    "Business Application": ["Adobe Software", "Coral Draw"],
  };

  const nonItCategories = [
    "Electrical Equipment",
    "Furniture",
    "Office Equipment",
  ];
  const nonItSubcategories: Record<string, string[]> = {
    "Electrical Equipment": ["Wire", "Plug", "bulb"],
    Furniture: ["table", "chair"],
    "Office Equipment": ["Pen", "Dairy", "marker"],
  };

  const statuses: AssetStatus[] = [
    "In Use",
    "Available",
    "Maintenance",
    "Retired",
    "Lost",
    "Damaged",
  ];
  const workingStatuses: WorkingStatus[] = [
    "Working",
    "Not Working",
    "Under Repair",
    "Unknown",
  ];
  const ownershipStatuses: OwnershipStatus[] = [
    "Company Owned",
    "Leased",
    "Rented",
    "Personal",
  ];
  const employees = [
    "John Doe",
    "Sarah Wilson",
    "Mike Johnson",
    "Emily Brown",
    "David Chen",
    "Lisa Garcia",
    "Tom Wilson",
    "Maria Rodriguez",
    "James Smith",
    "-",
  ];
  const locations = [
    "Office A",
    "Office B",
    "Office C",
    "Data Center",
    "Warehouse",
    "Branch 1",
    "Branch 2",
    "Remote",
    "Storage Room",
  ];
  const manufacturers = [
    "Dell",
    "HP",
    "Apple",
    "Lenovo",
    "Microsoft",
    "Canon",
    "Epson",
    "Cisco",
    "IKEA",
    "Steelcase",
    "Toyota",
    "Ford",
  ];

  return Array.from({ length: 50 }, (_, index) => {
    const isIT = Math.random() > 0.3; // 70% IT assets
    const type: AssetType = isIT ? "IT" : "Non-IT";
    const categories = isIT ? itCategories : nonItCategories;
    const category = categories[Math.floor(Math.random() * categories.length)];
    const subcategoryOptions = isIT
      ? itSubcategories[category]
      : nonItSubcategories[category];
    const subcategory =
      subcategoryOptions[Math.floor(Math.random() * subcategoryOptions.length)];

    const id = `${type === "IT" ? "IT" : "NIT"}-${String(index + 1).padStart(
      3,
      "0"
    )}`;

    return {
      id,
      name: `${
        manufacturers[Math.floor(Math.random() * manufacturers.length)]
      } ${subcategory}`,
      type,
      category,
      subcategory,
      status: statuses[Math.floor(Math.random() * statuses.length)],
      workingStatus:
        workingStatuses[Math.floor(Math.random() * workingStatuses.length)],
      ownershipStatus:
        ownershipStatuses[Math.floor(Math.random() * ownershipStatuses.length)],
      assignedTo: employees[Math.floor(Math.random() * employees.length)],
      location: locations[Math.floor(Math.random() * locations.length)],
      purchaseDate: new Date(
        2020 + Math.floor(Math.random() * 4),
        Math.floor(Math.random() * 12),
        Math.floor(Math.random() * 28) + 1
      )
        .toISOString()
        .split("T")[0],
      purchasePrice: Math.floor(Math.random() * 5000) + 100,
      serialNumber: `SN${Math.random()
        .toString(36)
        .substring(2, 15)
        .toUpperCase()}`,
      model: `Model-${Math.random()
        .toString(36)
        .substring(2, 8)
        .toUpperCase()}`,
      manufacturer:
        manufacturers[Math.floor(Math.random() * manufacturers.length)],
    };
  });
};

const mockAssets = generateMockAssets();

// Mock user data for organizational settings
const mockUsers = [
  {
    id: "1",
    name: "John Doe",
    email: "john.doe@norbik.com",
    role: "Admin",
    department: "IT",
    status: "Active",
    avatar: "/api/placeholder/40/40",
    phone: "+1 (555) 123-4567",
    joinDate: "2023-01-15",
    lastLogin: "2024-01-10",
    location: "New York",
  },
  {
    id: "2",
    name: "Sarah Wilson",
    email: "sarah.wilson@norbik.com",
    role: "Manager",
    department: "HR",
    status: "Active",
    avatar: "/api/placeholder/40/40",
    phone: "+1 (555) 234-5678",
    joinDate: "2023-02-20",
    lastLogin: "2024-01-09",
    location: "Los Angeles",
  },
  {
    id: "3",
    name: "Mike Johnson",
    email: "mike.johnson@norbik.com",
    role: "User",
    department: "Finance",
    status: "Active",
    avatar: "/api/placeholder/40/40",
    phone: "+1 (555) 345-6789",
    joinDate: "2023-03-10",
    lastLogin: "2024-01-08",
    location: "Chicago",
  },
  {
    id: "4",
    name: "Emily Brown",
    email: "emily.brown@norbik.com",
    role: "User",
    department: "Marketing",
    status: "Inactive",
    avatar: "/api/placeholder/40/40",
    phone: "+1 (555) 456-7890",
    joinDate: "2023-04-05",
    lastLogin: "2023-12-20",
    location: "Miami",
  },
  {
    id: "5",
    name: "David Chen",
    email: "david.chen@norbik.com",
    role: "Manager",
    department: "Operations",
    status: "Active",
    avatar: "/api/placeholder/40/40",
    phone: "+1 (555) 567-8901",
    joinDate: "2023-05-12",
    lastLogin: "2024-01-07",
    location: "Seattle",
  },
  {
    id: "6",
    name: "Lisa Garcia",
    email: "lisa.garcia@norbik.com",
    role: "User",
    department: "IT",
    status: "Active",
    avatar: "/api/placeholder/40/40",
    phone: "+1 (555) 678-9012",
    joinDate: "2023-06-18",
    lastLogin: "2024-01-06",
    location: "Austin",
  },
];

// Branch interface
interface Branch {
  id: string;
  branchName: string;
  contactNumber: string;
  email: string;
  alternativeContactNumber?: string;
  gstinNumber: string;
  address: {
    street: string;
    landmark?: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  primaryContactMode: "existing" | "new";
  primaryContact?: {
    userId?: string;
    name?: string;
    email?: string;
    phone?: string;
  };
  status: "Active" | "Inactive";
  floorRoom?: string;
  totalAssetsAssigned: number;
  createdAt: string;
  updatedAt: string;
}

// Mock branch data
const mockBranches: Branch[] = [
  {
    id: "BR-001",
    branchName: "Downtown Office",
    contactNumber: "+1 (555) 123-4567",
    email: "downtown@norbik.com",
    alternativeContactNumber: "+1 (555) 123-4568",
    gstinNumber: "GST123456789",
    address: {
      street: "123 Main Street",
      landmark: "Near City Center",
      city: "New York",
      state: "New York",
      postalCode: "10001",
      country: "United States",
    },
    primaryContactMode: "existing",
    primaryContact: {
      userId: "1",
      name: "John Doe",
      email: "john.doe@norbik.com",
      phone: "+1 (555) 123-4567",
    },
    status: "Active",
    floorRoom: "Floor 3, Room 301",
    totalAssetsAssigned: 25,
    createdAt: "2023-01-15",
    updatedAt: "2024-01-10",
  },
  {
    id: "BR-002",
    branchName: "West Coast Branch",
    contactNumber: "+1 (555) 234-5678",
    email: "westcoast@norbik.com",
    gstinNumber: "GST987654321",
    address: {
      street: "456 Ocean Drive",
      city: "Los Angeles",
      state: "California",
      postalCode: "90210",
      country: "United States",
    },
    primaryContactMode: "new",
    primaryContact: {
      name: "Regional Manager",
      email: "region@norbik.com",
      phone: "+1 (555) 234-5678",
    },
    status: "Active",
    floorRoom: "Floor 2, Room 205",
    totalAssetsAssigned: 18,
    createdAt: "2023-02-20",
    updatedAt: "2024-01-09",
  },
  {
    id: "BR-003",
    branchName: "Tech Hub",
    contactNumber: "+1 (555) 345-6789",
    email: "techhub@norbik.com",
    alternativeContactNumber: "+1 (555) 345-6790",
    gstinNumber: "GST456789123",
    address: {
      street: "789 Innovation Ave",
      landmark: "Tech District",
      city: "San Francisco",
      state: "California",
      postalCode: "94105",
      country: "United States",
    },
    primaryContactMode: "existing",
    primaryContact: {
      userId: "3",
      name: "Mike Johnson",
      email: "mike.johnson@norbik.com",
      phone: "+1 (555) 345-6789",
    },
    status: "Active",
    floorRoom: "Floor 1, Room 101-105",
    totalAssetsAssigned: 42,
    createdAt: "2023-03-10",
    updatedAt: "2024-01-08",
  },
  {
    id: "BR-004",
    branchName: "South Region Office",
    contactNumber: "+1 (555) 456-7890",
    email: "south@norbik.com",
    gstinNumber: "GST789123456",
    address: {
      street: "321 Commerce Blvd",
      city: "Miami",
      state: "Florida",
      postalCode: "33101",
      country: "United States",
    },
    primaryContactMode: "existing",
    primaryContact: {
      userId: "4",
      name: "Emily Brown",
      email: "emily.brown@norbik.com",
      phone: "+1 (555) 456-7890",
    },
    status: "Inactive",
    floorRoom: "Floor 4, Room 402",
    totalAssetsAssigned: 12,
    createdAt: "2023-04-05",
    updatedAt: "2023-12-20",
  },
  {
    id: "BR-005",
    branchName: "Northern Operations",
    contactNumber: "+1 (555) 567-8901",
    email: "north@norbik.com",
    gstinNumber: "GST321654987",
    address: {
      street: "654 Industrial Way",
      landmark: "Business Park",
      city: "Seattle",
      state: "Washington",
      postalCode: "98101",
      country: "United States",
    },
    primaryContactMode: "existing",
    primaryContact: {
      userId: "5",
      name: "David Chen",
      email: "david.chen@norbik.com",
      phone: "+1 (555) 567-8901",
    },
    status: "Active",
    floorRoom: "Floor 2, Room 201-210",
    totalAssetsAssigned: 35,
    createdAt: "2023-05-12",
    updatedAt: "2024-01-07",
  },
];

// US States list
const US_STATES = [
  "Alabama",
  "Alaska",
  "Arizona",
  "Arkansas",
  "California",
  "Colorado",
  "Connecticut",
  "Delaware",
  "Florida",
  "Georgia",
  "Hawaii",
  "Idaho",
  "Illinois",
  "Indiana",
  "Iowa",
  "Kansas",
  "Kentucky",
  "Louisiana",
  "Maine",
  "Maryland",
  "Massachusetts",
  "Michigan",
  "Minnesota",
  "Mississippi",
  "Missouri",
  "Montana",
  "Nebraska",
  "Nevada",
  "New Hampshire",
  "New Jersey",
  "New Mexico",
  "New York",
  "North Carolina",
  "North Dakota",
  "Ohio",
  "Oklahoma",
  "Oregon",
  "Pennsylvania",
  "Rhode Island",
  "South Carolina",
  "South Dakota",
  "Tennessee",
  "Texas",
  "Utah",
  "Vermont",
  "Virginia",
  "Washington",
  "West Virginia",
  "Wisconsin",
  "Wyoming",
];

// Mock vendor data
interface Vendor {
  id: string;
  organizationName: string;
  primaryContact: string;
  email: string;
  phone: string;
  alternativePhone?: string;
  gstNo: string;
  address: {
    street: string;
    landmark?: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  status: "Active" | "Inactive";
  contractValue?: number;
  lastOrderDate?: string;
  createdAt: string;
}

const mockVendors: Vendor[] = [
  {
    id: "VEN-001",
    organizationName: "TechSupply Solutions",
    primaryContact: "Robert Johnson",
    email: "robert@techsupply.com",
    phone: "+1 (555) 987-6543",
    alternativePhone: "+1 (555) 987-6544",
    gstNo: "GST123456789",
    address: {
      street: "456 Technology Drive",
      landmark: "Near Tech Park",
      city: "San Francisco",
      state: "California",
      postalCode: "94105",
      country: "United States",
    },
    status: "Active",
    contractValue: 250000,
    lastOrderDate: "2024-01-05",
    createdAt: "2023-06-15",
  },
  {
    id: "VEN-002",
    organizationName: "Office Furniture Co.",
    primaryContact: "Maria Garcia",
    email: "maria@officefurniture.com",
    phone: "+1 (555) 876-5432",
    gstNo: "GST987654321",
    address: {
      street: "789 Business Avenue",
      city: "Chicago",
      state: "Illinois",
      postalCode: "60601",
      country: "United States",
    },
    status: "Active",
    contractValue: 180000,
    lastOrderDate: "2023-12-20",
    createdAt: "2023-03-10",
  },
  {
    id: "VEN-003",
    organizationName: "Industrial Equipment Ltd.",
    primaryContact: "David Wilson",
    email: "david@industrial-eq.com",
    phone: "+1 (555) 765-4321",
    alternativePhone: "+1 (555) 765-4322",
    gstNo: "GST456789123",
    address: {
      street: "321 Industrial Road",
      landmark: "Industrial Zone B",
      city: "Houston",
      state: "Texas",
      postalCode: "77001",
      country: "United States",
    },
    status: "Inactive",
    contractValue: 500000,
    lastOrderDate: "2023-08-15",
    createdAt: "2022-11-20",
  },
  {
    id: "VEN-004",
    organizationName: "Software Licensing Corp",
    primaryContact: "Jennifer Lee",
    email: "jennifer@softwarelicensing.com",
    phone: "+1 (555) 654-3210",
    gstNo: "GST789123456",
    address: {
      street: "654 Software Boulevard",
      city: "Seattle",
      state: "Washington",
      postalCode: "98101",
      country: "United States",
    },
    status: "Active",
    contractValue: 320000,
    lastOrderDate: "2024-01-02",
    createdAt: "2023-01-05",
  },
  {
    id: "VEN-005",
    organizationName: "Security Systems Inc.",
    primaryContact: "Michael Brown",
    email: "michael@securitysystems.com",
    phone: "+1 (555) 543-2109",
    gstNo: "GST321654987",
    address: {
      street: "987 Security Street",
      landmark: "Security Plaza",
      city: "New York",
      state: "New York",
      postalCode: "10001",
      country: "United States",
    },
    status: "Active",
    contractValue: 150000,
    lastOrderDate: "2023-11-30",
    createdAt: "2023-08-12",
  },
];

// Dashboard overview data
const overviewData = {
  totalAssets: mockAssets.length,
  itAssets: mockAssets.filter((a) => a.type === "IT").length,
  nonItAssets: mockAssets.filter((a) => a.type === "Non-IT").length,
  inUseAssets: mockAssets.filter((a) => a.status === "In Use").length,
  availableAssets: mockAssets.filter((a) => a.status === "Available").length,
  maintenanceAssets: mockAssets.filter((a) => a.status === "Maintenance")
    .length,
  retiredAssets: mockAssets.filter((a) => a.status === "Retired").length,
  totalUsers: 24, // Mock data for total users
  totalBranches: 8, // Mock data for total branches
};

// Software distribution data
const softwareData = [
  {
    name: "Operating System",
    value: 145,
    color: "#0068FF",
  },
  {
    name: "Application Software",
    value: 89,
    color: "#00DAFB",
  },
  {
    name: "Contracts",
    value: 76,
    color: "#00C18E",
  },
];

// Department distribution data for doughnut chart
const departmentData = [
  {
    name: "IT Department",
    value: 156,
    color: "#0068FF",
  },
  {
    name: "HR Department",
    value: 98,
    color: "#00DAFB",
  },
  {
    name: "Finance",
    value: 67,
    color: "#00C18E",
  },
  {
    name: "Operations",
    value: 123,
    color: "#FFC107",
  },
  {
    name: "Marketing",
    value: 45,
    color: "#FF4D4F",
  },
];

export function Dashboard({ onLogout, onOpenUserProfile }: DashboardProps) {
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

  const [showEditUserDialog, setShowEditUserDialog] = useState(false);
  const [showDeleteUserDialog, setShowDeleteUserDialog] = useState(false);
  const [selectedUser, setSelectedUser] = useState<any>(null);

  // Import User states
  const [showImportUserDialog, setShowImportUserDialog] = useState(false);
  const [importFile, setImportFile] = useState<File | null>(null);
  const [importPreviewData, setImportPreviewData] = useState<any[]>([]);
  const [importErrors, setImportErrors] = useState<string[]>([]);
  const [isProcessingImport, setIsProcessingImport] = useState(false);
  const [importStep, setImportStep] = useState<
    "upload" | "preview" | "processing" | "complete"
  >("upload");

  // Branch management states
  const [showAddBranchDialog, setShowAddBranchDialog] = useState(false);
  const [showEditBranchDialog, setShowEditBranchDialog] = useState(false);
  const [showDeleteBranchDialog, setShowDeleteBranchDialog] = useState(false);
  const [showBranchDetailsDialog, setShowBranchDetailsDialog] = useState(false);
  const [showUserSelectionDialog, setShowUserSelectionDialog] = useState(false);
  const [selectedBranch, setSelectedBranch] = useState<Branch | null>(null);
  const [branchSearchTerm, setBranchSearchTerm] = useState("");
  const [branchFilterStatus, setBranchFilterStatus] = useState<
    "All" | "Active" | "Inactive"
  >("All");
  const [branchFormData, setBranchFormData] = useState<Partial<Branch>>({
    branchName: "",
    contactNumber: "",
    email: "",
    alternativeContactNumber: "",
    gstinNumber: "",
    address: {
      street: "",
      landmark: "",
      city: "",
      state: "",
      postalCode: "",
      country: "United States",
    },
    primaryContactMode: "existing",
    primaryContact: {},
    status: "Active",
  });

  // Organization form states
  const [isSavingOrg, setIsSavingOrg] = useState(false);
  const [orgFormData, setOrgFormData] = useState({
    organizationName: "NorbiK Asset Management",
    domain: "norbik.com",
    address: "123 Business Street, City, State 12345",
    phone: "+1 (555) 123-4567",
    email: "contact@norbik.com",
    website: "https://norbik.com",
  });

  // Add User form states
  const [userFormData, setUserFormData] = useState({
    firstName: "",
    middleName: "",
    lastName: "",
    phoneNumber: "",
    emailAddress: "",
    branch: "",
    department: "",
    designation: "",
    role: "",
    address: {
      street: "",
      landmark: "",
      city: "",
      state: "",
      postalCode: "",
      country: "United States",
    },
  });
  const [isSavingUser, setIsSavingUser] = useState(false);

  // Vendor management states
  const [showAddVendorDialog, setShowAddVendorDialog] = useState(false);
  const [showEditVendorDialog, setShowEditVendorDialog] = useState(false);
  const [showDeleteVendorDialog, setShowDeleteVendorDialog] = useState(false);
  const [showVendorDetailsDialog, setShowVendorDetailsDialog] = useState(false);
  const [selectedVendor, setSelectedVendor] = useState<Vendor | null>(null);
  const [vendorSearchTerm, setVendorSearchTerm] = useState("");
  const [vendorFilterStatus, setVendorFilterStatus] = useState<
    "All" | "Active" | "Inactive"
  >("All");
  const [vendorFormData, setVendorFormData] = useState({
    organizationName: "",
    primaryContact: "",
    email: "",
    phone: "",
    alternativePhone: "",
    gstNo: "",
    address: {
      street: "",
      landmark: "",
      city: "",
      state: "",
      postalCode: "",
      country: "United States",
    },
  });
  const [isSavingVendor, setIsSavingVendor] = useState(false);

  // Vendor selection states
  const [selectedVendors, setSelectedVendors] = useState<Set<string>>(
    new Set()
  );

  // Location management states
  const [showAddLocationDialog, setShowAddLocationDialog] = useState(false);

  // User sorting states
  const [userSortField, setUserSortField] = useState<string>("name");
  const [userSortOrder, setUserSortOrder] = useState<"asc" | "desc">("asc");


  // Location/Branch sorting states for asset location table
  const [locationSortField, setLocationSortField] =
    useState<string>("branchName");
  const [locationSortOrder, setLocationSortOrder] = useState<"asc" | "desc">(
    "asc"
  );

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

  const getFavoriteMenuItems = () => {
    const menuItems = [
      { id: "dashboard", name: "Dashboard", icon: BarChart3 },
      { id: "all-assets", name: "All Asset", icon: Package },
      { id: "it-assets", name: "IT Asset", icon: Monitor },
      { id: "hardware-computer", name: "Computer", icon: Laptop },
      { id: "hardware-server", name: "Server", icon: Server },
      { id: "hardware-mobile", name: "Mobile Devices", icon: Smartphone },
      { id: "hardware-router", name: "Router", icon: Globe },
      { id: "hardware-switch", name: "Switch", icon: Cable },
      { id: "hardware-peripherals", name: "Peripherals", icon: Mouse },
      { id: "hardware-printers", name: "Printer and Scanners", icon: Printer },
      { id: "hardware-ipcamera", name: "IP Camera", icon: Camera },
      { id: "hardware-firewall", name: "Firewall", icon: Shield },
      { id: "hardware-accesspoint", name: "Access Point", icon: Globe },
      { id: "hardware-monitors", name: "Monitors", icon: Monitor },
      { id: "hardware-headset", name: "Headset", icon: Phone },
      { id: "hardware-projector", name: "Projector", icon: Projector },
      { id: "hardware-tablet", name: "Tablet", icon: RectangleHorizontal },
      { id: "hardware-videocam", name: "Videoconference Camera", icon: Camera },
      { id: "hardware-storage", name: "Storage Device", icon: HardDrive },
      { id: "software-os", name: "Operating Systems", icon: Monitor },
      { id: "software-app", name: "Application Software", icon: Package },
      { id: "software-programs", name: "Programs", icon: Package },
      { id: "software-licenses", name: "Licenses", icon: Key },
      { id: "software-cloud", name: "Cloud Based Application", icon: Globe },
      { id: "cloud-vm", name: "Virtual Machine", icon: Server },
      { id: "cloud-storage", name: "Storage resources", icon: HardDrive },
      { id: "cloud-resources", name: "Storage resources", icon: Globe },
      { id: "data-contract", name: "Contract", icon: FileText },
      { id: "data-warranty", name: "Warranty", icon: Shield },
      { id: "data-business", name: "Business Application", icon: BookOpen },
      { id: "consumable-pendrive", name: "Pen Drive", icon: HardDrive },
      { id: "consumable-cartridge", name: "Cartridge", icon: Printer },
      { id: "consumable-toner", name: "Toner", icon: Printer },
      { id: "consumable-cd", name: "CD / DVD", icon: Package },
      { id: "non-it-assets", name: "Non IT Asset", icon: Building2 },
      { id: "subcategory-wire", name: "Wire", icon: Cable },
      { id: "subcategory-plug", name: "Plug", icon: Zap },
      { id: "subcategory-bulb", name: "bulb", icon: Lightbulb },
      { id: "subcategory-table", name: "table", icon: RectangleHorizontal },
      { id: "subcategory-chair", name: "chair", icon: Armchair },
      { id: "subcategory-pen", name: "Pen", icon: PenTool },
      { id: "subcategory-dairy", name: "Dairy", icon: BookOpen },
      { id: "subcategory-marker", name: "marker", icon: PenTool },
      { id: "audit", name: "Audit", icon: ClipboardCheck },
      { id: "audit-depreciation", name: "Depreciation", icon: TrendingDown },
      { id: "audit-drill", name: "Audit Drill", icon: Search },
      { id: "audit-setting", name: "Audit Setting", icon: Settings },
      { id: "audit-reports", name: "Audit Reports", icon: FileText },
      { id: "reports", name: "Reports", icon: BarChart },
      { id: "reports-tracking", name: "Tracking Report", icon: Activity },
      {
        id: "reports-exceptional",
        name: "Exceptional Report",
        icon: AlertTriangle,
      },
      {
        id: "reports-transfer-disposal",
        name: "Transfer and Disposal",
        icon: Archive,
      },
      { id: "reports-consumable", name: "Consumable", icon: Package },
      {
        id: "reports-administration",
        name: "Administration Reports",
        icon: UserCheck,
      },
      { id: "manage-asset", name: "Manage Asset", icon: Package },
      { id: "manage-asset-add-stock", name: "Add Stock", icon: PackagePlus },
      {
        id: "manage-asset-live-stock",
        name: "Live stock- widget",
        icon: Activity,
      },
      { id: "manage-asset-allocation", name: "Allocation", icon: UserCheck },
      { id: "manage-asset-transfer", name: "Transfer", icon: ArrowUpDown },
      { id: "manage-asset-scrap", name: "Scrap", icon: Trash2 },
      { id: "organization", name: "Organization", icon: Building2 },
      { id: "roles-permissions", name: "Role & Permission", icon: Shield },
      { id: "users", name: "User", icon: Users },
      { id: "branch", name: "Location", icon: MapPin },
      { id: "vendors", name: "Vendor", icon: ShoppingBag },
      { id: "categories", name: "Categories", icon: Layers },
      { id: "subcategories", name: "Sub Categories", icon: Grid },
      { id: "items", name: "Items", icon: List },
      { id: "fields", name: "Fields", icon: FileText },
      { id: "status", name: "Status", icon: Tags },
      { id: "working-status", name: "Working Status", icon: Activity },
      { id: "ownership-status", name: "Ownership Status", icon: CheckCircle },
    ];

    return menuItems.filter((item) => favorites.includes(item.id));
  };

  // User sorting handler
  const handleUserSort = (field: string) => {
    if (userSortField === field) {
      setUserSortOrder(userSortOrder === "asc" ? "desc" : "asc");
    } else {
      setUserSortField(field);
      setUserSortOrder("asc");
    }
  };

 
  // Location sorting handler
  const handleLocationSort = (field: string) => {
    if (locationSortField === field) {
      setLocationSortOrder(locationSortOrder === "asc" ? "desc" : "asc");
    } else {
      setLocationSortField(field);
      setLocationSortOrder("asc");
    }
  };

  // Sort users based on current sort field and order
  const sortedUsers = useMemo(() => {
    return [...mockUsers].sort((a, b) => {
      let aValue = a[userSortField as keyof typeof a];
      let bValue = b[userSortField as keyof typeof b];

      // Handle date sorting for lastLogin
      if (userSortField === "lastLogin") {
        aValue = new Date(aValue).getTime();
        bValue = new Date(bValue).getTime();
      }

      // Handle string sorting
      if (typeof aValue === "string" && typeof bValue === "string") {
        aValue = aValue.toLowerCase();
        bValue = bValue.toLowerCase();
      }

      if (aValue < bValue) return userSortOrder === "asc" ? -1 : 1;
      if (aValue > bValue) return userSortOrder === "asc" ? 1 : -1;
      return 0;
    });
  }, [userSortField, userSortOrder]);


  // Get sort icon for table headers
  const getSortIcon = (field: string) => {
    if (userSortField !== field) return <ArrowUpDown className="h-4 w-4" />;
    return userSortOrder === "asc" ? (
      <SortAsc className="h-4 w-4" />
    ) : (
      <SortDesc className="h-4 w-4" />
    );
  };

  // Asset filtering and sorting states
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState<AssetType | "All">("All");
  const [filterStatus, setFilterStatus] = useState<AssetStatus | "All">("All");
  const [filterCategory, setFilterCategory] = useState("All");
  const [sortField, setSortField] = useState<SortField>("id");
  const [sortOrder, setSortOrder] = useState<SortOrder>("asc");

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // Selection states
  const [selectedAssets, setSelectedAssets] = useState<Set<string>>(new Set());

  // Filter and sort assets
  const filteredAndSortedAssets = useMemo(() => {
    let filtered = mockAssets;

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(
        (asset) =>
          asset.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          asset.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
          asset.assignedTo.toLowerCase().includes(searchTerm.toLowerCase()) ||
          asset.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
          asset.subcategory.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply type filter
    if (filterType !== "All") {
      filtered = filtered.filter((asset) => asset.type === filterType);
    }

    // Apply status filter
    if (filterStatus !== "All") {
      filtered = filtered.filter((asset) => asset.status === filterStatus);
    }

    // Apply category filter
    if (filterCategory !== "All") {
      filtered = filtered.filter(
        (asset) =>
          asset.category === filterCategory ||
          asset.subcategory === filterCategory
      );
    }

    // Apply sorting
    filtered.sort((a, b) => {
      let aValue = a[sortField];
      let bValue = b[sortField];

      if (sortField === "purchaseDate") {
        aValue = new Date(aValue as string).getTime();
        bValue = new Date(bValue as string).getTime();
      }

      if (typeof aValue === "string") {
        aValue = aValue.toLowerCase();
        bValue = (bValue as string).toLowerCase();
      }

      if (sortOrder === "asc") {
        return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
      } else {
        return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
      }
    });

    return filtered;
  }, [
    searchTerm,
    filterType,
    filterStatus,
    filterCategory,
    sortField,
    sortOrder,
  ]);

  // Get filtered assets based on current section
  const getSectionAssets = () => {
    if (activeSection === "all-assets") return filteredAndSortedAssets;
    if (activeSection === "it-assets")
      return filteredAndSortedAssets.filter((a) => a.type === "IT");
    if (activeSection === "non-it-assets")
      return filteredAndSortedAssets.filter((a) => a.type === "Non-IT");

    // Category specific filtering
    if (activeSection.includes("category-")) {
      const categoryName = activeSection
        .replace("category-", "")
        .replace("-", " ");
      return filteredAndSortedAssets.filter(
        (a) => a.category.toLowerCase() === categoryName.toLowerCase()
      );
    }

    // Subcategory specific filtering
    if (activeSection.includes("subcategory-")) {
      const subcategoryName = activeSection
        .replace("subcategory-", "")
        .replace("-", " ");
      return filteredAndSortedAssets.filter(
        (a) => a.subcategory.toLowerCase() === subcategoryName.toLowerCase()
      );
    }

    return [];
  };

  // Pagination calculations
  const allAssets = getSectionAssets();
  const totalPages = Math.ceil(allAssets.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentAssets = allAssets.slice(startIndex, endIndex);

  // Reset to page 1 when filters change
  useMemo(() => {
    setCurrentPage(1);
  }, [searchTerm, filterType, filterStatus, filterCategory, activeSection]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortOrder("asc");
    }
  };

  // Selection handlers
  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedAssets(new Set(currentAssets.map((asset) => asset.id)));
    } else {
      setSelectedAssets(new Set());
    }
  };

  const handleSelectAsset = (assetId: string, checked: boolean) => {
    const newSelected = new Set(selectedAssets);
    if (checked) {
      newSelected.add(assetId);
    } else {
      newSelected.delete(assetId);
    }
    setSelectedAssets(newSelected);
  };

  const getSelectionState = () => {
    const selectedCount = currentAssets.filter((asset) =>
      selectedAssets.has(asset.id)
    ).length;

    if (selectedCount === 0) return "none";
    if (selectedCount === currentAssets.length) return "all";
    return "some";
  };

  // Pagination handlers
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    setSelectedAssets(new Set()); // Clear selections when changing pages
  };

  const handleItemsPerPageChange = (value: string) => {
    setItemsPerPage(parseInt(value));
    setCurrentPage(1);
    setSelectedAssets(new Set());
  };

  // Action handlers for new buttons
  const handleImport = () => {
    console.log("Import assets clicked");
    // TODO: Implement import functionality
  };

  const handleAllotAsset = () => {
    console.log("Allot asset clicked");
    // TODO: Implement allot asset functionality
  };

  const handleAddStock = () => {
    console.log("Add stock clicked");
    // TODO: Implement add stock functionality
  };

  // Bulk action handlers
  const handleBulkDelete = () => {
    console.log("Delete selected assets:", Array.from(selectedAssets));
    // TODO: Implement bulk delete functionality
    // For now, just clear the selection
    setSelectedAssets(new Set());
  };

  const handleBulkExport = () => {
    console.log("Export selected assets:", Array.from(selectedAssets));
    // TODO: Implement bulk export functionality
    // Generate CSV or Excel file with selected assets data
    const selectedAssetData = allAssets.filter((asset) =>
      selectedAssets.has(asset.id)
    );
    console.log("Assets to export:", selectedAssetData);
  };

  const handleBulkArchive = () => {
    console.log("Archive selected assets:", Array.from(selectedAssets));
    // TODO: Implement bulk archive functionality
    // For now, just clear the selection
    setSelectedAssets(new Set());
  };

  const handleClearSelection = () => {
    setSelectedAssets(new Set());
  };

  // Logout confirmation handlers
  const handleLogoutClick = () => {
    setShowLogoutConfirm(true);
  };

  const handleLogoutConfirm = () => {
    setShowLogoutConfirm(false);
    onLogout();
  };

  const handleLogoutCancel = () => {
    setShowLogoutConfirm(false);
  };

  // Filter and sort branches based on search, status, and location sorting
  const filteredBranches = useMemo(() => {
    let filtered = mockBranches;

    // Apply search filter
    if (branchSearchTerm) {
      filtered = filtered.filter(
        (branch) =>
          branch.branchName
            .toLowerCase()
            .includes(branchSearchTerm.toLowerCase()) ||
          branch.id.toLowerCase().includes(branchSearchTerm.toLowerCase()) ||
          branch.email.toLowerCase().includes(branchSearchTerm.toLowerCase()) ||
          branch.address.city
            .toLowerCase()
            .includes(branchSearchTerm.toLowerCase()) ||
          branch.address.state
            .toLowerCase()
            .includes(branchSearchTerm.toLowerCase())
      );
    }

    // Apply status filter
    if (branchFilterStatus !== "All") {
      filtered = filtered.filter(
        (branch) => branch.status === branchFilterStatus
      );
    }

    // Apply sorting for location table
    if (locationSortField) {
      filtered.sort((a, b) => {
        let aValue: any = a[locationSortField as keyof Branch];
        let bValue: any = b[locationSortField as keyof Branch];

        // Handle special sorting cases
        if (locationSortField === "id") {
          // Extract numeric part for proper sorting
          aValue = parseInt(aValue.split("-")[1]) || 0;
          bValue = parseInt(bValue.split("-")[1]) || 0;
        } else if (locationSortField === "branchName") {
          aValue = aValue.toLowerCase();
          bValue = bValue.toLowerCase();
        } else if (locationSortField === "status") {
          aValue = aValue.toLowerCase();
          bValue = bValue.toLowerCase();
        } else if (locationSortField === "totalAssetsAssigned") {
          // These are numbers, keep as is
          aValue = aValue || 0;
          bValue = bValue || 0;
        } else if (locationSortField === "floorRoom") {
          aValue = (aValue || "").toLowerCase();
          bValue = (bValue || "").toLowerCase();
        }

        if (aValue < bValue) {
          return locationSortOrder === "asc" ? -1 : 1;
        }
        if (aValue > bValue) {
          return locationSortOrder === "asc" ? 1 : -1;
        }
        return 0;
      });
    }

    return filtered;
  }, [
    branchSearchTerm,
    branchFilterStatus,
    locationSortField,
    locationSortOrder,
  ]);

  // Import User handlers
  const handleImportUsers = () => {
    setShowImportUserDialog(true);
    setImportStep("upload");
    resetImportState();
  };

  const resetImportState = () => {
    setImportFile(null);
    setImportPreviewData([]);
    setImportErrors([]);
    setIsProcessingImport(false);
  };

  const downloadTemplate = () => {
    const templateData = [
      {
        firstName: "John",
        middleName: "Michael",
        lastName: "Doe",
        emailAddress: "john.doe@company.com",
        phoneNumber: "+1 (555) 123-4567",
        branch: "BR-001",
        department: "IT",
        designation: "Software Engineer",
        role: "User",
        street: "123 Main Street",
        landmark: "Near City Center",
        city: "New York",
        state: "New York",
        postalCode: "10001",
        country: "United States",
      },
    ];

    const csvContent = [
      // Headers
      "firstName,middleName,lastName,emailAddress,phoneNumber,branch,department,designation,role,street,landmark,city,state,postalCode,country",
      // Sample data
      templateData
        .map((row) =>
          Object.values(row)
            .map((value) => `"${value}"`)
            .join(",")
        )
        .join("\n"),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", "user_import_template.csv");
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    toast.success("Template Downloaded", {
      description: "CSV template has been downloaded to your device.",
      duration: 3000,
      style: {
        backgroundColor: "#0068FF",
        border: "1px solid #0080FF",
        color: "#FFFFFF",
      },
    });
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.name.toLowerCase().endsWith(".csv")) {
      toast.error("Invalid File Type", {
        description: "Please upload a CSV file only.",
        duration: 3000,
        style: {
          backgroundColor: "#FF4D4F",
          border: "1px solid #FF6B6D",
          color: "#FFFFFF",
        },
      });
      return;
    }

    setImportFile(file);

    // Parse CSV file
    const reader = new FileReader();
    reader.onload = (e) => {
      const csvData = e.target?.result as string;
      parseCSVData(csvData);
    };
    reader.readAsText(file);
  };

  const parseCSVData = (csvData: string) => {
    try {
      const lines = csvData.split("\n").filter((line) => line.trim());
      if (lines.length < 2) {
        setImportErrors([
          "CSV file must contain at least a header row and one data row.",
        ]);
        return;
      }

      const headers = lines[0]
        .split(",")
        .map((h) => h.replace(/"/g, "").trim());
      const expectedHeaders = [
        "firstName",
        "lastName",
        "emailAddress",
        "phoneNumber",
        "department",
        "role",
      ];

      // Check for required headers
      const missingHeaders = expectedHeaders.filter(
        (header) => !headers.includes(header)
      );
      if (missingHeaders.length > 0) {
        setImportErrors([
          `Missing required columns: ${missingHeaders.join(", ")}`,
        ]);
        return;
      }

      const dataRows = lines.slice(1);
      const parsedData = dataRows.map((line, index) => {
        const values = line.split(",").map((v) => v.replace(/"/g, "").trim());
        const rowData: any = {};

        headers.forEach((header, i) => {
          rowData[header] = values[i] || "";
        });

        // Add validation
        const errors: string[] = [];
        if (!rowData.firstName) errors.push("First Name is required");
        if (!rowData.lastName) errors.push("Last Name is required");
        if (!rowData.emailAddress) errors.push("Email Address is required");
        if (!rowData.department) errors.push("Department is required");
        if (!rowData.role) errors.push("Role is required");

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (rowData.emailAddress && !emailRegex.test(rowData.emailAddress)) {
          errors.push("Invalid email format");
        }

        return {
          ...rowData,
          rowIndex: index + 2, // +2 because of header and 0-based index
          errors: errors,
        };
      });

      setImportPreviewData(parsedData);

      // Check for any errors
      const allErrors = parsedData.flatMap((row) =>
        row.errors.map((error: string) => `Row ${row.rowIndex}: ${error}`)
      );
      setImportErrors(allErrors);

      if (allErrors.length === 0) {
        setImportStep("preview");
      } else {
        toast.error("Validation Errors Found", {
          description: `Found ${allErrors.length} validation errors. Please fix them before proceeding.`,
          duration: 4000,
          style: {
            backgroundColor: "#FF4D4F",
            border: "1px solid #FF6B6D",
            color: "#FFFFFF",
          },
        });
      }
    } catch (error) {
      setImportErrors([
        "Failed to parse CSV file. Please check the file format.",
      ]);
    }
  };

  const processImport = async () => {
    setIsProcessingImport(true);
    setImportStep("processing");

    try {
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Process each user
      let successCount = 0;
      const newUsers = importPreviewData.map((userData, index) => {
        const newUser = {
          id: `U-${String(mockUsers.length + index + 1).padStart(3, "0")}`,
          name: `${userData.firstName} ${
            userData.middleName ? userData.middleName + " " : ""
          }${userData.lastName}`.trim(),
          email: userData.emailAddress,
          role: userData.role,
          department: userData.department,
          status: "Active",
          avatar: "/api/placeholder/40/40",
          phone: userData.phoneNumber || "",
          joinDate: new Date().toISOString().split("T")[0],
          lastLogin: "-",
          location:
            userData.city && userData.state
              ? `${userData.city}, ${userData.state}`
              : "",
        };

        mockUsers.push(newUser);
        successCount++;
        return newUser;
      });

      setImportStep("complete");

      toast.success("Import Completed Successfully!", {
        description: `Successfully imported ${successCount} users into the system.`,
        duration: 4000,
        style: {
          backgroundColor: "#0068FF",
          border: "1px solid #0080FF",
          color: "#FFFFFF",
        },
      });
    } catch (error) {
      toast.error("Import Failed", {
        description:
          "There was an error importing the users. Please try again.",
        duration: 4000,
        style: {
          backgroundColor: "#FF4D4F",
          border: "1px solid #FF6B6D",
          color: "#FFFFFF",
        },
      });
      setImportStep("preview");
    } finally {
      setIsProcessingImport(false);
    }
  };

  const handleImportComplete = () => {
    setShowImportUserDialog(false);
    resetImportState();
  };

  // User management handlers
  const handleManualEntry = () => {
    setUserFormData({
      firstName: "",
      middleName: "",
      lastName: "",
      phoneNumber: "",
      emailAddress: "",
      branch: "",
      department: "",
      designation: "",
      role: "",
      address: {
        street: "",
        landmark: "",
        city: "",
        state: "",
        postalCode: "",
        country: "United States",
      },
    });
    setShowAddUserDialog(true);
  };

  const handleSaveUser = async () => {
    setIsSavingUser(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Create new user object
    const newUser = {
      id: `U-${String(mockUsers.length + 1).padStart(3, "0")}`,
      name: `${userFormData.firstName} ${
        userFormData.middleName ? userFormData.middleName + " " : ""
      }${userFormData.lastName}`.trim(),
      email: userFormData.emailAddress,
      role: userFormData.role,
      department: userFormData.department,
      status: "Active",
      avatar: "/api/placeholder/40/40",
      phone: userFormData.phoneNumber,
      joinDate: new Date().toISOString().split("T")[0],
      lastLogin: "-",
      location: `${userFormData.address.city}, ${userFormData.address.state}`,
    };

    // Add to mock users array (in real app, this would be an API call)
    mockUsers.push(newUser);

    setIsSavingUser(false);
    setShowAddUserDialog(false);

    toast("✅ User added successfully!", {
      style: {
        background: "#0068FF",
        color: "white",
        border: "none",
      },
    });
  };

  const handleEditUser = (user: any) => {
    setSelectedUser(user);
    setShowEditUserDialog(true);
  };

  const handleDeleteUser = (user: any) => {
    setSelectedUser(user);
    setShowDeleteUserDialog(true);
  };

  const handleConfirmDeleteUser = () => {
    console.log("Deleting user:", selectedUser);
    setShowDeleteUserDialog(false);
    setSelectedUser(null);
  };

  const handleToggleUserStatus = (userId: string) => {
    console.log("Toggling user status for:", userId);
    // TODO: Implement user status toggle
  };

  const handleSignOutAllSessions = (user: any) => {
    console.log("Signing out all sessions for user:", user.name);
    toast("All Sessions Signed Out", {
      description: (
        <div className="text-white">
          All active sessions for{" "}
          <span className="font-bold text-gray-100 bg-white/20 px-1 rounded">
            {user.name}
          </span>{" "}
          have been terminated.
        </div>
      ),
      duration: 4000,
      style: {
        backgroundColor: "#0068FF",
        border: "1px solid #0080FF",
        color: "#FFFFFF",
      },
    });
  };

  const handleBlockSignIn = (user: any) => {
    console.log("Blocking sign in for user:", user.name);
    toast("Sign In Blocked", {
      description: (
        <div className="text-white">
          Sign in has been blocked for{" "}
          <span className="font-bold text-gray-100 bg-white/20 px-1 rounded">
            {user.name}
          </span>
          . They will not be able to access the system.
        </div>
      ),
      duration: 4000,
      style: {
        backgroundColor: "#FF4D4F",
        border: "1px solid #FF6B6D",
        color: "#FFFFFF",
      },
    });
  };

  const handleResetPassword = (user: any) => {
    console.log("Resetting password for user:", user.name);
    toast("Password Reset Link Sent", {
      description: (
        <div className="text-white">
          A password reset link has been sent to{" "}
          <span className="font-bold text-gray-100 bg-white/20 px-1 rounded">
            {user.email}
          </span>
          .
        </div>
      ),
      duration: 4000,
      style: {
        backgroundColor: "#0068FF",
        border: "1px solid #0080FF",
        color: "#FFFFFF",
      },
    });
  };

  // Organization form handlers
  const handleSaveOrganization = async () => {
    setIsSavingOrg(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      console.log("Saving organization:", orgFormData);

      toast.success("Organization Updated Successfully", {
        description: (
          <div className="text-white">
            Your organization details have been updated successfully.
          </div>
        ),
        duration: 4000,
        style: {
          backgroundColor: "#0068FF",
          border: "1px solid #0080FF",
          color: "#FFFFFF",
        },
      });
    } catch (error) {
      toast.error("Failed to Update Organization", {
        description: (
          <div className="text-white">
            There was an error updating your organization details. Please try
            again.
          </div>
        ),
        duration: 4000,
        style: {
          backgroundColor: "#FF4D4F",
          border: "1px solid #FF6B6D",
          color: "#FFFFFF",
        },
      });
    } finally {
      setIsSavingOrg(false);
    }
  };

  // Branch management handlers
  const handleAddBranch = () => {
    setBranchFormData({
      branchName: "",
      contactNumber: "",
      email: "",
      alternativeContactNumber: "",
      gstinNumber: "",
      address: {
        street: "",
        landmark: "",
        city: "",
        state: "",
        postalCode: "",
        country: "United States",
      },
      primaryContactMode: "existing",
      primaryContact: {},
      status: "Active",
    });
    setShowAddBranchDialog(true);
  };

  const handleEditBranch = (branch: Branch) => {
    setSelectedBranch(branch);
    setBranchFormData(branch);
    setShowEditBranchDialog(true);
  };

  const handleDeleteBranch = (branch: Branch) => {
    setSelectedBranch(branch);
    setShowDeleteBranchDialog(true);
  };

  const handleConfirmDeleteBranch = () => {
    if (selectedBranch) {
      console.log("Deleting branch:", selectedBranch);

      toast.success("Branch Deleted Successfully", {
        description: (
          <div className="text-white">
            Branch{" "}
            <span className="font-bold text-gray-100 bg-white/20 px-1 rounded">
              {selectedBranch.id}
            </span>{" "}
            -{" "}
            <span className="font-bold text-gray-100 bg-white/20 px-1 rounded">
              {selectedBranch.branchName}
            </span>{" "}
            has been deleted.
          </div>
        ),
        duration: 4000,
        style: {
          backgroundColor: "#FF4D4F",
          border: "1px solid #FF6B6D",
          color: "#FFFFFF",
        },
      });
    }

    setShowDeleteBranchDialog(false);
    setSelectedBranch(null);
  };

  const handleViewBranch = (branch: Branch) => {
    setSelectedBranch(branch);
    setShowBranchDetailsDialog(true);
  };

  const handleImportBranches = () => {
    console.log("Import branches clicked");
    // TODO: Implement branch import functionality
  };

  const handleExportBranches = () => {
    console.log("Export branches clicked");
    // TODO: Implement branch export functionality
  };

  const handleToggleBranchStatus = (branchId: string) => {
    console.log("Toggling branch status for:", branchId);
    // TODO: Implement branch status toggle
  };

  const handleSelectUser = (user: any) => {
    setBranchFormData((prev) => ({
      ...prev,
      primaryContact: {
        userId: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
      },
    }));
    setShowUserSelectionDialog(false);
  };

  const handleSaveBranch = async () => {
    try {
      if (selectedBranch) {
        // Update existing branch
        console.log("Updating branch:", branchFormData);

        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000));

        toast.success("Branch Updated Successfully", {
          description: (
            <div className="text-white">
              Branch{" "}
              <span className="font-bold text-gray-100 bg-white/20 px-1 rounded">
                {selectedBranch.id}
              </span>{" "}
              -{" "}
              <span className="font-bold text-gray-100 bg-white/20 px-1 rounded">
                {branchFormData.branchName}
              </span>{" "}
              has been updated.
            </div>
          ),
          duration: 4000,
          style: {
            backgroundColor: "#0068FF",
            border: "1px solid #0080FF",
            color: "#FFFFFF",
          },
        });
        setShowEditBranchDialog(false);
      } else {
        // Create new branch
        console.log("Creating branch:", branchFormData);

        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000));

        // Generate new branch ID
        const newBranchId = `BR-${String(mockBranches.length + 1).padStart(
          3,
          "0"
        )}`;

        // Create new branch object
        const newBranch: Branch = {
          id: newBranchId,
          branchName: branchFormData.branchName || "",
          contactNumber: branchFormData.contactNumber || "",
          email: branchFormData.email || "",
          alternativeContactNumber: branchFormData.alternativeContactNumber,
          gstinNumber: branchFormData.gstinNumber || "",
          address: {
            street: branchFormData.address?.street || "",
            landmark: branchFormData.address?.landmark,
            city: branchFormData.address?.city || "",
            state: branchFormData.address?.state || "",
            postalCode: branchFormData.address?.postalCode || "",
            country: branchFormData.address?.country || "United States",
          },
          primaryContactMode: branchFormData.primaryContactMode || "existing",
          primaryContact: branchFormData.primaryContact,
          status: "Active",
          createdAt: new Date().toISOString().split("T")[0],
          updatedAt: new Date().toISOString().split("T")[0],
        };

        // Add to mock branches array (in real app, this would be an API call)
        mockBranches.push(newBranch);

        toast.success("Branch Created Successfully", {
          description: (
            <div className="text-white">
              Branch{" "}
              <span className="font-bold text-gray-100 bg-white/20 px-1 rounded">
                {newBranchId}
              </span>{" "}
              -{" "}
              <span className="font-bold text-gray-100 bg-white/20 px-1 rounded">
                {branchFormData.branchName}
              </span>{" "}
              has been created successfully.
            </div>
          ),
          duration: 4000,
          style: {
            backgroundColor: "#0068FF",
            border: "1px solid #0080FF",
            color: "#FFFFFF",
          },
        });
        setShowAddBranchDialog(false);
      }

      // Reset form and state
      setSelectedBranch(null);
      setBranchFormData({
        branchName: "",
        contactNumber: "",
        email: "",
        alternativeContactNumber: "",
        gstinNumber: "",
        address: {
          street: "",
          landmark: "",
          city: "",
          state: "",
          postalCode: "",
          country: "United States",
        },
        primaryContactMode: "existing",
        primaryContact: {},
        status: "Active",
      });
    } catch (error) {
      toast.error("Failed to Save Branch", {
        description: (
          <div className="text-white">
            There was an error saving the branch. Please try again.
          </div>
        ),
        duration: 4000,
        style: {
          backgroundColor: "#FF4D4F",
          border: "1px solid #FF6B6D",
          color: "#FFFFFF",
        },
      });
    }
  };

  // Vendor management handlers
 

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return <ArrowUpDown className="h-4 w-4" />;
    return sortOrder === "asc" ? (
      <SortAsc className="h-4 w-4" />
    ) : (
      <SortDesc className="h-4 w-4" />
    );
  };

  const KPIWidget = ({
    title,
    value,
    icon: Icon,
    description,
    trend,
    trendValue,
    color = "text-brand-primary",
    bgColor = "bg-blue-50",
    iconBg = "bg-brand-primary",
    onClick,
  }: {
    title: string;
    value: number | string;
    icon: any;
    description?: string;
    trend?: "up" | "down" | "neutral";
    trendValue?: string;
    color?: string;
    bgColor?: string;
    iconBg?: string;
    onClick?: () => void;
  }) => (
    <Card
      className={`${bgColor} border-0 shadow-sm hover:shadow-md transition-all duration-200 group ${
        onClick ? "cursor-pointer hover:scale-[1.02]" : ""
      }`}
      onClick={onClick}
    >
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div
            className={`${iconBg} p-3 rounded-xl group-hover:scale-105 transition-transform duration-200`}
          >
            <Icon className="h-6 w-6 text-white" />
          </div>
          {trend && trendValue && (
            <div
              className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                trend === "up"
                  ? "bg-green-100 text-green-700"
                  : trend === "down"
                  ? "bg-red-100 text-red-700"
                  : "bg-gray-100 text-gray-700"
              }`}
            >
              {trend === "up" ? (
                <TrendingUp className="h-3 w-3" />
              ) : trend === "down" ? (
                <TrendingDown className="h-3 w-3" />
              ) : null}
              {trendValue}
            </div>
          )}
        </div>

        <div className="space-y-1">
          <h3 className="text-2xl font-bold text-gray-900 group-hover:text-brand-primary transition-colors duration-200">
            {value}
          </h3>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          {description && (
            <p className="text-xs text-gray-500">{description}</p>
          )}
        </div>
      </CardContent>
    </Card>
  );

  const renderTotalStockChart = (title: string) => {
    const statusData = [
      {
        name: "In Use",
        percentage: 12,
        color: "#0068FF",
        icon: Activity,
        bgColor: "bg-blue-50",
      },
      {
        name: "Available",
        percentage: 14,
        color: "#00C18E",
        icon: CheckCircle,
        bgColor: "bg-green-50",
      },
      {
        name: "Maintenance",
        percentage: 6,
        color: "#FFC107",
        icon: Settings,
        bgColor: "bg-yellow-50",
      },
      {
        name: "Retired",
        percentage: 26,
        color: "#FF4D4F",
        icon: AlertTriangle,
        bgColor: "bg-red-50",
      },
    ];

    return (
      <Card className="gap-3">
        <CardHeader>
          <CardTitle className="text-text-primary">{title}</CardTitle>
        </CardHeader>
        <CardContent className="pb-0 px-0">
          <AssetStatusWidget data={statusData} />
        </CardContent>
      </Card>
    );
  };

  const renderSettings = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-text-primary">
          User Settings
        </h2>
        <p className="text-text-secondary">
          Manage your user settings and preferences
        </p>
      </div>

      <Tabs defaultValue="organizational" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="organizational">User Details</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="integrations">Integrations</TabsTrigger>
        </TabsList>

        <TabsContent value="organizational" className="space-y-6">
          {/* Enhanced Organization Details Card */}

          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>User Management</CardTitle>
                <CardDescription>
                  Manage users and their permissions
                </CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  onClick={() => setShowImportUserDialog(true)}
                  variant="outline"
                  className="flex items-center gap-2"
                >
                  <Upload className="h-4 w-4" />
                  Import Users
                </Button>
                <Button
                  onClick={handleManualEntry}
                  className="flex items-center gap-2"
                >
                  <UserPlus className="h-4 w-4" />
                  Add User
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>
                        <Button
                          variant="ghost"
                          className="h-auto p-0 font-medium hover:bg-transparent"
                          onClick={() => handleUserSort("name")}
                        >
                          User
                          {getSortIcon("name")}
                        </Button>
                      </TableHead>
                      <TableHead>
                        <Button
                          variant="ghost"
                          className="h-auto p-0 font-medium hover:bg-transparent"
                          onClick={() => handleUserSort("email")}
                        >
                          Email
                          {getSortIcon("email")}
                        </Button>
                      </TableHead>
                      <TableHead>
                        <Button
                          variant="ghost"
                          className="h-auto p-0 font-medium hover:bg-transparent"
                          onClick={() => handleUserSort("role")}
                        >
                          Role
                          {getSortIcon("role")}
                        </Button>
                      </TableHead>
                      <TableHead>
                        <Button
                          variant="ghost"
                          className="h-auto p-0 font-medium hover:bg-transparent"
                          onClick={() => handleUserSort("department")}
                        >
                          Department
                          {getSortIcon("department")}
                        </Button>
                      </TableHead>
                      <TableHead>
                        <Button
                          variant="ghost"
                          className="h-auto p-0 font-medium hover:bg-transparent"
                          onClick={() => handleUserSort("status")}
                        >
                          Status
                          {getSortIcon("status")}
                        </Button>
                      </TableHead>
                      <TableHead>
                        <Button
                          variant="ghost"
                          className="h-auto p-0 font-medium hover:bg-transparent"
                          onClick={() => handleUserSort("lastLogin")}
                        >
                          Last Login
                          {getSortIcon("lastLogin")}
                        </Button>
                      </TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {sortedUsers.map((user) => (
                      <TableRow key={user.id}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <Avatar>
                              <AvatarImage src={user.avatar} alt={user.name} />
                              <AvatarFallback>
                                {user.name
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="font-medium">{user.name}</div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm text-gray-700">
                            {user.email}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              user.role === "Admin"
                                ? "default"
                                : user.role === "Manager"
                                ? "secondary"
                                : "outline"
                            }
                          >
                            {user.role}
                          </Badge>
                        </TableCell>
                        <TableCell>{user.department}</TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              user.status === "Active" ? "default" : "secondary"
                            }
                            className={
                              user.status === "Active"
                                ? "bg-green-100 text-green-800 hover:bg-green-200"
                                : "bg-red-100 text-red-800 hover:bg-red-200"
                            }
                          >
                            {user.status}
                          </Badge>
                        </TableCell>
                        <TableCell>{user.lastLogin}</TableCell>
                        <TableCell className="text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm">
                                <MoreVertical className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuLabel>Actions</DropdownMenuLabel>
                              <DropdownMenuItem
                                onClick={() => handleEditUser(user)}
                              >
                                <Edit className="h-4 w-4 mr-2" />
                                Edit User
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                onClick={() => handleResetPassword(user)}
                              >
                                <Key className="h-4 w-4 mr-2" />
                                Reset Password
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                onClick={() => handleToggleUserStatus(user.id)}
                              >
                                <Shield className="h-4 w-4 mr-2" />
                                {user.status === "Active"
                                  ? "Disable"
                                  : "Activate"}
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem
                                onClick={() => handleSignOutAllSessions(user)}
                              >
                                <LogOut className="h-4 w-4 mr-2" />
                                Sign out all session
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                onClick={() => handleBlockSignIn(user)}
                                className="text-orange-600"
                              >
                                <X className="h-4 w-4 mr-2" />
                                Block sign in
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem
                                onClick={() => handleDeleteUser(user)}
                                className="text-red-600"
                              >
                                <Trash2 className="h-4 w-4 mr-2" />
                                Delete User
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Security Settings</CardTitle>
              <CardDescription>
                Configure security policies and authentication
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Two-Factor Authentication</Label>
                  <p className="text-sm text-gray-500">
                    Require 2FA for all users
                  </p>
                </div>
                <Switch />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Password Policy</Label>
                  <p className="text-sm text-gray-500">
                    Enforce strong password requirements
                  </p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Session Timeout</Label>
                  <p className="text-sm text-gray-500">
                    Auto-logout after inactivity
                  </p>
                </div>
                <Select defaultValue="30">
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="15">15 minutes</SelectItem>
                    <SelectItem value="30">30 minutes</SelectItem>
                    <SelectItem value="60">1 hour</SelectItem>
                    <SelectItem value="120">2 hours</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
              <CardDescription>
                Configure how and when you receive notifications
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Email Notifications</Label>
                  <p className="text-sm text-gray-500">
                    Receive notifications via email
                  </p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Asset Alerts</Label>
                  <p className="text-sm text-gray-500">
                    Alerts for asset status changes
                  </p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Maintenance Reminders</Label>
                  <p className="text-sm text-gray-500">
                    Reminders for scheduled maintenance
                  </p>
                </div>
                <Switch defaultChecked />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="integrations" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>System Integrations</CardTitle>
              <CardDescription>
                Connect with external systems and services
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">Slack</h4>
                      <p className="text-sm text-gray-500">
                        Team notifications
                      </p>
                    </div>
                    <Button variant="outline" size="sm">
                      Connect
                    </Button>
                  </div>
                </div>
                <div className="border rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">Microsoft Teams</h4>
                      <p className="text-sm text-gray-500">Collaboration</p>
                    </div>
                    <Button variant="outline" size="sm">
                      Connect
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );

  const renderDashboard = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-text-primary">
          Dashboard Overview
        </h2>
        <p className="text-text-secondary">
          Complete overview of your asset management system
        </p>
      </div>

      {/* Enhanced KPI Widgets */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPIWidget
          title="Total Assets"
          value={overviewData.totalAssets}
          icon={Package}
          description="All registered assets"
          trend="up"
          trendValue="+12%"
          color="text-brand-primary"
          bgColor="bg-blue-50"
          iconBg="bg-brand-primary"
          onClick={() => setActiveSection("all-assets")}
        />
        <KPIWidget
          title="IT Assets"
          value={overviewData.itAssets}
          icon={Monitor}
          description="Technology equipment"
          trend="up"
          trendValue="+8%"
          color="text-brand-accent"
          bgColor="bg-cyan-50"
          iconBg="bg-brand-accent"
          onClick={() => setActiveSection("it-assets")}
        />
        <KPIWidget
          title="Non-IT Assets"
          value={overviewData.nonItAssets}
          icon={Building2}
          description="Physical infrastructure"
          trend="up"
          trendValue="+5%"
          color="text-brand-success"
          bgColor="bg-green-50"
          iconBg="bg-brand-success"
          onClick={() => setActiveSection("non-it-assets")}
        />
        <KPIWidget
          title="In Use"
          value={overviewData.inUseAssets}
          icon={Activity}
          description="Currently deployed"
          trend="neutral"
          trendValue="85%"
          color="text-purple-600"
          bgColor="bg-purple-50"
          iconBg="bg-purple-600"
          onClick={() => {
            setActiveSection("all-assets");
            setFilterStatus("In Use");
          }}
        />
      </div>

      {/* Additional Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card
          className="bg-gradient-to-r from-orange-50 to-orange-100 border-0 cursor-pointer hover:scale-[1.02] transition-transform duration-200"
          onClick={() => {
            setActiveSection("all-assets");
            setFilterStatus("Available");
          }}
        >
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-orange-700">
                  Available Assets
                </p>
                <p className="text-2xl font-bold text-orange-900">
                  {overviewData.availableAssets}
                </p>
                <p className="text-xs text-orange-600">Ready for deployment</p>
              </div>
              <div className="bg-orange-500 p-3 rounded-xl">
                <CheckCircle className="h-6 w-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card
          className="bg-gradient-to-r from-yellow-50 to-yellow-100 border-0 cursor-pointer hover:scale-[1.02] transition-transform duration-200"
          onClick={() => {
            setActiveSection("all-assets");
            setFilterStatus("Maintenance");
          }}
        >
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-yellow-700">
                  Under Maintenance
                </p>
                <p className="text-2xl font-bold text-yellow-900">
                  {overviewData.maintenanceAssets}
                </p>
                <p className="text-xs text-yellow-600">Requiring attention</p>
              </div>
              <div className="bg-yellow-500 p-3 rounded-xl">
                <Settings className="h-6 w-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card
          className="bg-gradient-to-r from-emerald-50 to-emerald-100 border-0 cursor-pointer hover:scale-[1.02] transition-transform duration-200"
          onClick={() => setActiveSection("users")}
        >
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-emerald-700">
                  Total Users
                </p>
                <p className="text-2xl font-bold text-emerald-900">
                  {overviewData.totalUsers}
                </p>
                <p className="text-xs text-emerald-600">Active system users</p>
              </div>
              <div className="bg-emerald-500 p-3 rounded-xl">
                <Users className="h-6 w-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card
          className="bg-gradient-to-r from-gray-100 to-gray-200 border-0 cursor-pointer hover:scale-[1.02] transition-transform duration-200"
          onClick={() => setActiveSection("branch")}
        >
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-700">
                  Total Branches
                </p>
                <p className="text-2xl font-bold text-gray-900">
                  {overviewData.totalBranches}
                </p>
                <p className="text-xs text-gray-600">Office locations</p>
              </div>
              <div className="bg-gray-600 p-3 rounded-xl">
                <Building className="h-6 w-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts - First Row: Total Stock + Software Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {renderTotalStockChart("Total stock")}
        <PieChartWidget
          data={softwareData}
          title="Software Overview"
          variant="doughnut"
          showCenterLabel={true}
          centerLabel="Total Software"
          tooltipFormatter={(value: any) => [`${value} licenses`, "Count"]}
          showOptions={true}
          options={[
            {
              name: "Active Licenses",
              value: "245",
              color: "#0068FF",
              icon: <CheckCircle className="h-4 w-4 text-white" />,
            },
            {
              name: "Expired Soon",
              value: "12",
              color: "#FFC107",
              icon: <AlertTriangle className="h-4 w-4 text-white" />,
            },
            {
              name: "Renewal Required",
              value: "8",
              color: "#FF4D4F",
              icon: <Settings className="h-4 w-4 text-white" />,
            },
          ]}
        />
      </div>

      {/* Charts - Second Row: Department Assets */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <PieChartWidget
          data={departmentData}
          title="Department Assets"
          variant="doughnut"
          showCenterLabel={true}
          centerLabel="Total Assets"
          tooltipFormatter={(value: any) => [`${value} assets`, "Count"]}
        />
        <div></div>
      </div>
    </div>
  );

  const renderAssetTable = () => {
    const categories = Array.from(new Set(mockAssets.map((a) => a.category)));

    const getSectionTitle = () => {
      if (activeSection === "all-assets") return "All Assets";
      if (activeSection === "it-assets") return "IT Assets";
      if (activeSection === "non-it-assets") return "Non-IT Assets";
      if (activeSection.includes("category-")) {
        const categoryName = activeSection
          .replace("category-", "")
          .replace("-", " ");
        return categoryName
          .split(" ")
          .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
          .join(" ");
      }
      if (activeSection.includes("subcategory-")) {
        const subcategoryName = activeSection
          .replace("subcategory-", "")
          .replace("-", " ");
        return subcategoryName
          .split(" ")
          .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
          .join(" ");
      }
      return "Assets";
    };

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-text-primary">
              {getSectionTitle()}
            </h2>
            <p className="text-text-secondary">
              Showing {startIndex + 1}-{Math.min(endIndex, allAssets.length)} of{" "}
              {allAssets.length} assets
              {selectedAssets.size > 0 && (
                <span className="ml-2 text-brand-primary">
                  ({selectedAssets.size} selected)
                </span>
              )}
            </p>
          </div>
          <div className="flex items-center gap-3">
            {selectedAssets.size > 0 && (
              <>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleBulkExport}
                  className="gap-2"
                >
                  <Download className="h-4 w-4" />
                  Export ({selectedAssets.size})
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleBulkArchive}
                  className="gap-2"
                >
                  <Archive className="h-4 w-4" />
                  Archive ({selectedAssets.size})
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleBulkDelete}
                  className="gap-2 text-destructive border-destructive hover:bg-destructive hover:text-destructive-foreground"
                >
                  <Trash2 className="h-4 w-4" />
                  Delete ({selectedAssets.size})
                </Button>
              </>
            )}
            <Button variant="outline" className="gap-2">
              <Upload className="h-4 w-4" />
              Import
            </Button>
            <Button variant="outline" className="gap-2">
              <UserPlus className="h-4 w-4" />
              Allot Asset
            </Button>
            <Button variant="outline" className="gap-2">
              <PackagePlus className="h-4 w-4" />
              Add Stock
            </Button>
            <Button className="bg-brand-primary hover:bg-brand-primary-hover gap-2">
              <Plus className="h-4 w-4" />
              Add Asset
            </Button>
          </div>
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="pt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-text-muted" />
                <Input
                  placeholder="Search assets..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 border border-border"
                />
              </div>

              {activeSection === "all-assets" && (
                <Select
                  value={filterType}
                  onValueChange={(value: AssetType | "All") =>
                    setFilterType(value)
                  }
                >
                  <SelectTrigger className="border border-border">
                    <SelectValue placeholder="Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="All">All Types</SelectItem>
                    <SelectItem value="IT">IT Assets</SelectItem>
                    <SelectItem value="Non-IT">Non-IT Assets</SelectItem>
                  </SelectContent>
                </Select>
              )}

              <Select
                value={filterStatus}
                onValueChange={(value: AssetStatus | "All") =>
                  setFilterStatus(value)
                }
              >
                <SelectTrigger className="border border-border">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All">All Status</SelectItem>
                  <SelectItem value="In Use">In Use</SelectItem>
                  <SelectItem value="Available">Available</SelectItem>
                  <SelectItem value="Maintenance">Maintenance</SelectItem>
                  <SelectItem value="Retired">Retired</SelectItem>
                  <SelectItem value="Lost">Lost</SelectItem>
                  <SelectItem value="Damaged">Damaged</SelectItem>
                </SelectContent>
              </Select>

              <Select value={filterCategory} onValueChange={setFilterCategory}>
                <SelectTrigger className="border border-border">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All">All Categories</SelectItem>
                  {categories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Button
                variant="outline"
                onClick={() => {
                  setSearchTerm("");
                  setFilterType("All");
                  setFilterStatus("All");
                  setFilterCategory("All");
                  setSelectedAssets(new Set());
                  setCurrentPage(1);
                }}
              >
                Clear Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Assets Table */}
        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-12">
                      <Checkbox
                        checked={getSelectionState() === "all"}
                        indeterminate={getSelectionState() === "some"}
                        onCheckedChange={handleSelectAll}
                        aria-label="Select all assets"
                      />
                    </TableHead>
                    <TableHead>
                      <Button
                        variant="ghost"
                        onClick={() => handleSort("id")}
                        className="h-auto p-0 font-semibold"
                      >
                        Asset ID <SortIcon field="id" />
                      </Button>
                    </TableHead>
                    <TableHead>
                      <Button
                        variant="ghost"
                        onClick={() => handleSort("name")}
                        className="h-auto p-0 font-semibold"
                      >
                        Name <SortIcon field="name" />
                      </Button>
                    </TableHead>
                    {activeSection === "all-assets" && (
                      <TableHead>
                        <Button
                          variant="ghost"
                          onClick={() => handleSort("type")}
                          className="h-auto p-0 font-semibold"
                        >
                          Type <SortIcon field="type" />
                        </Button>
                      </TableHead>
                    )}
                    <TableHead>
                      <Button
                        variant="ghost"
                        onClick={() => handleSort("category")}
                        className="h-auto p-0 font-semibold"
                      >
                        Category <SortIcon field="category" />
                      </Button>
                    </TableHead>
                    <TableHead>Subcategory</TableHead>
                    <TableHead>
                      <Button
                        variant="ghost"
                        onClick={() => handleSort("status")}
                        className="h-auto p-0 font-semibold"
                      >
                        Status <SortIcon field="status" />
                      </Button>
                    </TableHead>
                    <TableHead>
                      <Button
                        variant="ghost"
                        onClick={() => handleSort("assignedTo")}
                        className="h-auto p-0 font-semibold"
                      >
                        Assigned To <SortIcon field="assignedTo" />
                      </Button>
                    </TableHead>
                    <TableHead>
                      <Button
                        variant="ghost"
                        onClick={() => handleSort("location")}
                        className="h-auto p-0 font-semibold"
                      >
                        Location <SortIcon field="location" />
                      </Button>
                    </TableHead>
                    <TableHead>
                      <Button
                        variant="ghost"
                        onClick={() => handleSort("purchaseDate")}
                        className="h-auto p-0 font-semibold"
                      >
                        Purchase Date <SortIcon field="purchaseDate" />
                      </Button>
                    </TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {currentAssets.map((asset) => (
                    <TableRow key={asset.id} className="hover:bg-brand-hover">
                      <TableCell>
                        <Checkbox
                          checked={selectedAssets.has(asset.id)}
                          onCheckedChange={(checked) =>
                            handleSelectAsset(asset.id, checked as boolean)
                          }
                          aria-label={`Select ${asset.name}`}
                        />
                      </TableCell>
                      <TableCell className="font-medium">{asset.id}</TableCell>
                      <TableCell>{asset.name}</TableCell>
                      {activeSection === "all-assets" && (
                        <TableCell>
                          <Badge
                            variant={
                              asset.type === "IT" ? "default" : "secondary"
                            }
                          >
                            {asset.type}
                          </Badge>
                        </TableCell>
                      )}
                      <TableCell>{asset.category}</TableCell>
                      <TableCell>{asset.subcategory}</TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={
                            asset.status === "In Use"
                              ? "text-brand-primary border-brand-primary"
                              : asset.status === "Available"
                              ? "text-brand-success border-brand-success"
                              : asset.status === "Maintenance"
                              ? "text-brand-warning border-brand-warning"
                              : "text-brand-error border-brand-error"
                          }
                        >
                          {asset.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{asset.assignedTo}</TableCell>
                      <TableCell>{asset.location}</TableCell>
                      <TableCell>{asset.purchaseDate}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between py-4">
            {/* Left side - Show entries info */}
            <div className="text-sm text-gray-600">
              Showing {startIndex + 1} to {Math.min(endIndex, allAssets.length)}{" "}
              of {allAssets.length} entries
              {selectedAssets.size > 0 && (
                <span className="text-blue-600 ml-1">
                  ({selectedAssets.size} selected)
                </span>
              )}
            </div>

            {/* Right side - Controls */}
            <div className="flex items-center gap-6">
              {/* Rows per page selector */}
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">Rows per page:</span>
                <Select
                  value={itemsPerPage.toString()}
                  onValueChange={handleItemsPerPageChange}
                >
                  <SelectTrigger className="w-[70px] h-8 border border-gray-300">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="5">5</SelectItem>
                    <SelectItem value="10">10</SelectItem>
                    <SelectItem value="20">20</SelectItem>
                    <SelectItem value="50">50</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Pagination controls */}
              <div className="flex items-center gap-1">
                {/* Previous button */}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="h-8 w-8 p-0 text-gray-600 hover:bg-gray-100 disabled:opacity-50"
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>

                {/* Page numbers */}
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  const pageNum = Math.max(1, currentPage - 2) + i;
                  if (pageNum > totalPages) return null;

                  const isActive = pageNum === currentPage;

                  return (
                    <Button
                      key={pageNum}
                      variant={isActive ? "default" : "ghost"}
                      size="sm"
                      onClick={() => handlePageChange(pageNum)}
                      className={`h-8 w-8 p-0 ${
                        isActive
                          ? "bg-blue-600 text-white hover:bg-blue-700"
                          : "text-gray-600 hover:bg-gray-100"
                      }`}
                    >
                      {pageNum}
                    </Button>
                  );
                })}

                {/* Show ellipsis and last page if needed */}
                {currentPage < totalPages - 2 && (
                  <>
                    {currentPage < totalPages - 3 && (
                      <span className="px-2 text-gray-400">...</span>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handlePageChange(totalPages)}
                      className="h-8 w-8 p-0 text-gray-600 hover:bg-gray-100"
                    >
                      {totalPages}
                    </Button>
                  </>
                )}

                {/* Next button */}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() =>
                    handlePageChange(Math.min(totalPages, currentPage + 1))
                  }
                  disabled={currentPage === totalPages}
                  className="h-8 w-8 p-0 text-gray-600 hover:bg-gray-100 disabled:opacity-50"
                >
                  <ChevronRightIcon className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderVendorManagement = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-text-primary">
            Vendor Management
          </h2>
          <p className="text-text-secondary">
            Manage vendor information and contracts
          </p>
        </div>
        <div className="flex items-center gap-3">
          {selectedVendors.size > 0 && (
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleBulkExportVendors}
                className="gap-2"
              >
                <Download className="h-4 w-4" />
                Export ({selectedVendors.size})
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handleBulkActivateVendors}
                className="gap-2"
              >
                <CheckCircle className="h-4 w-4" />
                Activate ({selectedVendors.size})
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handleBulkDeactivateVendors}
                className="gap-2"
              >
                <X className="h-4 w-4" />
                Deactivate ({selectedVendors.size})
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handleBulkDeleteVendors}
                className="gap-2 text-destructive border-destructive hover:bg-destructive hover:text-destructive-foreground"
              >
                <Trash2 className="h-4 w-4" />
                Delete ({selectedVendors.size})
              </Button>
            </div>
          )}
          <Button
            onClick={handleImportVendors}
            variant="outline"
            className="flex items-center gap-2"
          >
            <Upload className="h-4 w-4" />
            Import List
          </Button>
          <Button
            onClick={handleExportVendors}
            variant="outline"
            className="flex items-center gap-2"
          >
            <Download className="h-4 w-4" />
            Export List
          </Button>
          <Button onClick={handleAddVendor} className="flex items-center gap-2">
            <Plus className="h-4 w-4" />
            Add Vendor
          </Button>
        </div>
      </div>

      {/* Search and Filter */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search vendors..."
                  value={vendorSearchTerm}
                  onChange={(e) => setVendorSearchTerm(e.target.value)}
                  className="pl-10 border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Select
                value={vendorFilterStatus}
                onValueChange={(value: "All" | "Active" | "Inactive") =>
                  setVendorFilterStatus(value)
                }
              >
                <SelectTrigger className="w-32 border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All">All Status</SelectItem>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Vendors Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12">
                    <Checkbox
                      checked={getVendorSelectionState() === "all"}
                      indeterminate={getVendorSelectionState() === "some"}
                      onCheckedChange={handleSelectAllVendors}
                      aria-label="Select all vendors"
                    />
                  </TableHead>
                  <TableHead>
                    <Button
                      variant="ghost"
                      className="h-auto p-0 font-medium hover:bg-transparent"
                      onClick={() => handleVendorSort("id")}
                    >
                      Vendor ID
                      {vendorSortField === "id" ? (
                        vendorSortOrder === "asc" ? (
                          <SortAsc className="h-3 w-3 ml-1 text-primary" />
                        ) : (
                          <SortDesc className="h-3 w-3 ml-1 text-primary" />
                        )
                      ) : (
                        <ArrowUpDown className="h-3 w-3 ml-1 text-text-muted" />
                      )}
                    </Button>
                  </TableHead>
                  <TableHead>
                    <Button
                      variant="ghost"
                      className="h-auto p-0 font-medium hover:bg-transparent"
                      onClick={() => handleVendorSort("organizationName")}
                    >
                      Organization Name
                      {vendorSortField === "organizationName" ? (
                        vendorSortOrder === "asc" ? (
                          <SortAsc className="h-3 w-3 ml-1 text-primary" />
                        ) : (
                          <SortDesc className="h-3 w-3 ml-1 text-primary" />
                        )
                      ) : (
                        <ArrowUpDown className="h-3 w-3 ml-1 text-text-muted" />
                      )}
                    </Button>
                  </TableHead>
                  <TableHead>
                    <Button
                      variant="ghost"
                      className="h-auto p-0 font-medium hover:bg-transparent"
                      onClick={() => handleVendorSort("primaryContact")}
                    >
                      Primary Contact
                      {vendorSortField === "primaryContact" ? (
                        vendorSortOrder === "asc" ? (
                          <SortAsc className="h-3 w-3 ml-1 text-primary" />
                        ) : (
                          <SortDesc className="h-3 w-3 ml-1 text-primary" />
                        )
                      ) : (
                        <ArrowUpDown className="h-3 w-3 ml-1 text-text-muted" />
                      )}
                    </Button>
                  </TableHead>
                  <TableHead>
                    <Button
                      variant="ghost"
                      className="h-auto p-0 font-medium hover:bg-transparent"
                      onClick={() => handleVendorSort("email")}
                    >
                      Email
                      {vendorSortField === "email" ? (
                        vendorSortOrder === "asc" ? (
                          <SortAsc className="h-3 w-3 ml-1 text-primary" />
                        ) : (
                          <SortDesc className="h-3 w-3 ml-1 text-primary" />
                        )
                      ) : (
                        <ArrowUpDown className="h-3 w-3 ml-1 text-text-muted" />
                      )}
                    </Button>
                  </TableHead>
                  <TableHead>
                    <Button
                      variant="ghost"
                      className="h-auto p-0 font-medium hover:bg-transparent"
                      onClick={() => handleVendorSort("phone")}
                    >
                      Phone
                      {vendorSortField === "phone" ? (
                        vendorSortOrder === "asc" ? (
                          <SortAsc className="h-3 w-3 ml-1 text-primary" />
                        ) : (
                          <SortDesc className="h-3 w-3 ml-1 text-primary" />
                        )
                      ) : (
                        <ArrowUpDown className="h-3 w-3 ml-1 text-text-muted" />
                      )}
                    </Button>
                  </TableHead>
                  <TableHead>
                    <Button
                      variant="ghost"
                      className="h-auto p-0 font-medium hover:bg-transparent"
                      onClick={() => handleVendorSort("gstNo")}
                    >
                      GST No.
                      {vendorSortField === "gstNo" ? (
                        vendorSortOrder === "asc" ? (
                          <SortAsc className="h-3 w-3 ml-1 text-primary" />
                        ) : (
                          <SortDesc className="h-3 w-3 ml-1 text-primary" />
                        )
                      ) : (
                        <ArrowUpDown className="h-3 w-3 ml-1 text-text-muted" />
                      )}
                    </Button>
                  </TableHead>
                  <TableHead>
                    <Button
                      variant="ghost"
                      className="h-auto p-0 font-medium hover:bg-transparent"
                      onClick={() => handleVendorSort("status")}
                    >
                      Status
                      {vendorSortField === "status" ? (
                        vendorSortOrder === "asc" ? (
                          <SortAsc className="h-3 w-3 ml-1 text-primary" />
                        ) : (
                          <SortDesc className="h-3 w-3 ml-1 text-primary" />
                        )
                      ) : (
                        <ArrowUpDown className="h-3 w-3 ml-1 text-text-muted" />
                      )}
                    </Button>
                  </TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredVendors.map((vendor) => (
                  <TableRow key={vendor.id}>
                    <TableCell>
                      <Checkbox
                        checked={selectedVendors.has(vendor.id)}
                        onCheckedChange={(checked) =>
                          handleSelectVendor(vendor.id, checked as boolean)
                        }
                        aria-label={`Select ${vendor.organizationName}`}
                      />
                    </TableCell>
                    <TableCell className="font-medium">{vendor.id}</TableCell>
                    <TableCell>{vendor.organizationName}</TableCell>
                    <TableCell>{vendor.primaryContact}</TableCell>
                    <TableCell>{vendor.email}</TableCell>
                    <TableCell>{vendor.phone}</TableCell>
                    <TableCell>{vendor.gstNo}</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          vendor.status === "Active" ? "default" : "secondary"
                        }
                        className={
                          vendor.status === "Active"
                            ? "bg-green-50 text-green-700 border-green-200"
                            : "bg-red-50 text-red-700 border-red-200"
                        }
                      >
                        {vendor.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuItem
                            onClick={() => handleViewVendor(vendor)}
                          >
                            <Eye className="h-4 w-4 mr-2" />
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => handleEditVendor(vendor)}
                          >
                            <Edit className="h-4 w-4 mr-2" />
                            Edit Vendor
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            onClick={() => handleDeleteVendor(vendor)}
                            className="text-red-600"
                          >
                            <Trash2 className="h-4 w-4 mr-2" />
                            Delete Vendor
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderSettingsPlaceholder = (title: string, description: string) => (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-text-primary">{title}</h2>
        <p className="text-text-secondary">{description}</p>
      </div>
      <Card>
        <CardContent className="flex items-center justify-center h-64">
          <div className="text-center">
            <Settings className="h-12 w-12 text-text-muted mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-text-primary mb-2">
              {title}
            </h3>
            <p className="text-text-secondary">
              Configuration options coming soon!
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderMainContent = () => {
    switch (activeSection) {
      case "dashboard":
        return renderDashboard();
      case "all-assets":
      case "it-assets":
      case "non-it-assets":
        return renderAssetTable();
      // New IT Asset Categories
      // A. Hardware
      case "hardware-computer":
      case "hardware-server":
      case "hardware-mobile":
      case "hardware-router":
      case "hardware-switch":
      case "hardware-peripherals":
      case "hardware-printers":
      case "hardware-ipcamera":
      case "hardware-firewall":
      case "hardware-accesspoint":
      case "hardware-monitors":
      case "hardware-headset":
      case "hardware-projector":
      case "hardware-tablet":
      case "hardware-videocam":
      case "hardware-storage":
      // B. Software
      case "software-os":
      case "software-app":
      case "software-programs":
      case "software-licenses":
      case "software-cloud":
      // C. Cloud
      case "cloud-vm":
      case "cloud-storage":
      case "cloud-resources":
      // D. Data
      case "data-contract":
      case "data-warranty":
      case "data-business":
      // E. Consumable Inventory
      case "consumable-pendrive":
      case "consumable-cartridge":
      case "consumable-toner":
      case "consumable-cd":
      // Legacy category and subcategory sections
      case "category-access-point":
      case "category-application-software":
      case "category-business-application":
      case "category-electrical-equipment":
      case "category-furniture":
      case "category-office-equipment":
      case "subcategory-video-camera":
      case "subcategory-door-camera":
      case "subcategory-conference-camera":
      case "subcategory-projector":
      case "subcategory-led-light":
      case "subcategory-adobe-software":
      case "subcategory-coral-draw":
      case "subcategory-wire":
      case "subcategory-plug":
      case "subcategory-bulb":
      case "subcategory-table":
      case "subcategory-chair":
      case "subcategory-pen":
      case "subcategory-dairy":
      case "subcategory-marker":
        return renderAssetTable();
      case "organization":
        return <OrganizationProfile />;
      case "roles-permissions":
        return <RolesPermissionsPage />;
      case "users":
        return renderSettings();
      case "branch":
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-semibold text-text-primary">
                  Asset Location
                </h2>
                <p className="text-text-secondary">
                  Manage your organization's branch locations
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" onClick={handleImportBranches}>
                  <Upload className="h-4 w-4 mr-2" />
                  Import
                </Button>
                <Button variant="outline" onClick={handleExportBranches}>
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
                <Button onClick={() => setShowAddLocationDialog(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Location
                </Button>
              </div>
            </div>

            {/* Search and Filter */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-4 mb-6">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-muted h-4 w-4" />
                      <Input
                        placeholder="Search locations..."
                        value={branchSearchTerm}
                        onChange={(e) => setBranchSearchTerm(e.target.value)}
                        className="pl-9 border border-input"
                      />
                    </div>
                  </div>
                  <Select
                    value={branchFilterStatus}
                    onValueChange={(value: "All" | "Active" | "Inactive") =>
                      setBranchFilterStatus(value)
                    }
                  >
                    <SelectTrigger className="w-[180px] border border-input">
                      <Filter className="h-4 w-4 mr-2" />
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="All">All Status</SelectItem>
                      <SelectItem value="Active">Active</SelectItem>
                      <SelectItem value="Inactive">Inactive</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Asset Location Table */}
                <div className="border rounded-lg">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>
                          <button
                            onClick={() => handleLocationSort("branchName")}
                            className="flex items-center gap-2 hover:text-indigo-600 transition-colors font-semibold"
                          >
                            Location Name
                            {locationSortField === "branchName" &&
                              (locationSortOrder === "asc" ? (
                                <ChevronUp className="h-4 w-4" />
                              ) : (
                                <ChevronDown className="h-4 w-4" />
                              ))}
                          </button>
                        </TableHead>
                        <TableHead>
                          <button
                            onClick={() => handleLocationSort("id")}
                            className="flex items-center gap-2 hover:text-indigo-600 transition-colors font-semibold"
                          >
                            Branch
                            {locationSortField === "id" &&
                              (locationSortOrder === "asc" ? (
                                <ChevronUp className="h-4 w-4" />
                              ) : (
                                <ChevronDown className="h-4 w-4" />
                              ))}
                          </button>
                        </TableHead>
                        <TableHead>
                          <button
                            onClick={() => handleLocationSort("floorRoom")}
                            className="flex items-center gap-2 hover:text-indigo-600 transition-colors font-semibold"
                          >
                            Floor / Room
                            {locationSortField === "floorRoom" &&
                              (locationSortOrder === "asc" ? (
                                <ChevronUp className="h-4 w-4" />
                              ) : (
                                <ChevronDown className="h-4 w-4" />
                              ))}
                          </button>
                        </TableHead>
                        <TableHead>
                          <button
                            onClick={() =>
                              handleLocationSort("totalAssetsAssigned")
                            }
                            className="flex items-center gap-2 hover:text-indigo-600 transition-colors font-semibold"
                          >
                            Total Assets Assigned
                            {locationSortField === "totalAssetsAssigned" &&
                              (locationSortOrder === "asc" ? (
                                <ChevronUp className="h-4 w-4" />
                              ) : (
                                <ChevronDown className="h-4 w-4" />
                              ))}
                          </button>
                        </TableHead>
                        
                        
                        
                        
                        
                        <TableHead>
                          <button
                            onClick={() => handleLocationSort("status")}
                            className="flex items-center gap-2 hover:text-indigo-600 transition-colors font-semibold"
                          >
                            Status
                            {locationSortField === "status" &&
                              (locationSortOrder === "asc" ? (
                                <ChevronUp className="h-4 w-4" />
                              ) : (
                                <ChevronDown className="h-4 w-4" />
                              ))}
                          </button>
                        </TableHead>

                        
                        <TableHead className="font-semibold text-center">Actions</TableHead>
                        
                        

                      </TableRow>
                        <TableRow key={branch.id}>
                          <TableCell>
                            <div>
                              <div className="font-medium">
                                {branch.branchName}
                              </div>
                              <div className="text-sm text-text-muted">
                                {branch.address.city}, {branch.address.state}
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="font-medium">{branch.id}</div>
                          </TableCell>
                          <TableCell>
                            <div className="text-sm">
                              {branch.floorRoom || "Not specified"}
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <span className="font-medium">
                                {branch.totalAssetsAssigned}
                              </span>
                              <span className="text-sm text-text-muted">
                                assets
                              </span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge
                              variant={
                                branch.status === "Active"
                                  ? "default"
                                  : "secondary"
                              }
                              className={
                                branch.status === "Active"
                                  ? "bg-green-100 text-green-800 hover:bg-green-200"
                                  : "bg-red-100 text-red-800 hover:bg-red-200"
                              }
                            >
                              {branch.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm">
                                  <MoreVertical className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                <DropdownMenuItem
                                  onClick={() => handleEditBranch(branch)}
                                >
                                  <Edit className="h-4 w-4 mr-2" />
                                  Edit
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                  onClick={() => handleDeleteBranch(branch)}
                                  className="text-red-600"
                                >
                                  <Trash2 className="h-4 w-4 mr-2" />
                                  Delete
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>

                  {filteredBranches.length === 0 && (
                    <div className="text-center py-8">
                      <MapPin className="h-12 w-12 text-text-muted mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-text-primary mb-2">
                        No locations found
                      </h3>
                      <p className="text-text-secondary mb-4">
                        {branchSearchTerm || branchFilterStatus !== "All"
                          ? "Try adjusting your search or filter criteria."
                          : "Get started by adding your first asset location."}
                      </p>
                      {!branchSearchTerm && branchFilterStatus === "All" && (
                        <Button onClick={handleAddBranch}>
                          <Plus className="h-4 w-4 mr-2" />
                          Add Location
                        </Button>
                      )}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        );
      case "vendors":
        return renderVendorManagement();
      case "audit":
        return renderSettingsPlaceholder(
          "Audit",
          "Asset audit and compliance management"
        );
      case "audit-depreciation":
        return renderSettingsPlaceholder(
          "Depreciation",
          "Manage asset depreciation calculations and schedules"
        );
      case "audit-drill":
        return renderSettingsPlaceholder(
          "Audit Drill",
          "Perform detailed audit investigations and analysis"
        );
      case "audit-setting":
        return renderSettingsPlaceholder(
          "Audit Settings",
          "Configure audit parameters and compliance rules"
        );
      case "audit-reports":
        return renderSettingsPlaceholder(
          "Audit Reports",
          "Generate comprehensive audit reports and documentation"
        );
      case "reports":
        return renderSettingsPlaceholder(
          "Reports",
          "Generate comprehensive asset reports and analytics"
        );
      case "reports-tracking":
        return renderSettingsPlaceholder(
          "Tracking Report",
          "Track asset movements, assignments, and location changes"
        );
      case "reports-exceptional":
        return renderSettingsPlaceholder(
          "Exceptional Report",
          "Generate reports for assets with issues, exceptions, and anomalies"
        );
      case "reports-transfer-disposal":
        return renderSettingsPlaceholder(
          "Transfer and Disposal",
          "Reports on asset transfers between locations and disposal records"
        );
      case "reports-consumable":
        return renderSettingsPlaceholder(
          "Consumable Reports",
          "Track consumable inventory levels, usage, and restocking needs"
        );
      case "reports-administration":
        return renderSettingsPlaceholder(
          "Administration Reports",
          "Administrative reports for user activities, system usage, and compliance"
        );
      case "manage-asset":
        return renderSettingsPlaceholder(
          "Manage Asset",
          "Comprehensive asset management system for all your assets"
        );
      case "manage-asset-add-stock":
        return renderSettingsPlaceholder(
          "Add Stock",
          "Add new assets to your inventory and stock management system"
        );
      case "manage-asset-live-stock":
        return renderSettingsPlaceholder(
          "Live Stock Widget",
          "Real-time monitoring and tracking of your asset inventory levels"
        );
      case "manage-asset-allocation":
        return renderSettingsPlaceholder(
          "Asset Allocation",
          "Assign and allocate assets to users, departments, and locations"
        );
      case "manage-asset-transfer":
        return renderSettingsPlaceholder(
          "Asset Transfer",
          "Transfer assets between locations, departments, and users"
        );
      case "manage-asset-scrap":
        return renderSettingsPlaceholder(
          "Asset Scrap",
          "Manage end-of-life assets and disposal processes"
        );
      case "categories":
        return renderSettingsPlaceholder(
          "Asset Categories",
          "Configure asset categories and classifications"
        );
      case "subcategories":
        return renderSettingsPlaceholder(
          "Asset Subcategories",
          "Manage asset subcategory definitions"
        );
      case "items":
        return renderSettingsPlaceholder(
          "Asset Items",
          "Configure individual asset item settings"
        );
      case "fields":
        return renderSettingsPlaceholder(
          "Custom Fields",
          "Manage custom asset fields and attributes"
        );
      case "status":
        return renderSettingsPlaceholder(
          "Asset Status",
          "Configure asset status options"
        );
      case "working-status":
        return renderSettingsPlaceholder(
          "Working Status",
          "Manage working condition status options"
        );
      case "ownership-status":
        return renderSettingsPlaceholder(
          "Ownership Status",
          "Configure asset ownership classifications"
        );
      default:
        return renderDashboard();
    }
  };

  return (
    <div className="min-h-screen bg-background-light">
      {/* Sidebar */}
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
                          className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                            activeSection === item.id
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

            {/* Dashboard */}
            <button
              className={`group w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                activeSection === "dashboard"
                  ? "bg-brand-primary text-white"
                  : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
              }`}
              onClick={() => setActiveSection("dashboard")}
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
                  className={`h-3 w-3 ${
                    favorites.includes("dashboard")
                      ? "text-yellow-500 fill-yellow-500"
                      : "text-sidebar-text-inactive"
                  }`}
                />
              </span>
            </button>

            {/* All Assets */}
            <button
              className={`group w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                activeSection === "all-assets"
                  ? "bg-brand-primary text-white"
                  : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
              }`}
              onClick={() => setActiveSection("all-assets")}
            >
              <Package className="h-4 w-4" />
              All Asset
              <span
                onClick={(e) => {
                  e.stopPropagation();
                  toggleFavorite("all-assets", "All Asset");
                }}
                className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded hover:bg-brand-hover cursor-pointer"
              >
                <Star
                  className={`h-3 w-3 ${
                    favorites.includes("all-assets")
                      ? "text-yellow-500 fill-yellow-500"
                      : "text-sidebar-text-inactive"
                  }`}
                />
              </span>
            </button>

            {/* IT Assets */}
            <Collapsible
              open={expandedItAssets}
              onOpenChange={setExpandedItAssets}
            >
              <CollapsibleTrigger asChild>
                <div
                  className={`group w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors cursor-pointer ${
                    activeSection === "it-assets"
                      ? "bg-brand-primary text-white"
                      : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                  }`}
                  onClick={() => setActiveSection("it-assets")}
                >
                  <Monitor className="h-4 w-4" />
                  IT Asset
                  <span
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite("it-assets", "IT Asset");
                    }}
                    className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded hover:bg-brand-hover mr-1 cursor-pointer"
                  >
                    <Star
                      className={`h-3 w-3 ${
                        favorites.includes("it-assets")
                          ? "text-yellow-500 fill-yellow-500"
                          : "text-sidebar-text-inactive"
                      }`}
                    />
                  </span>
                  {expandedItAssets ? (
                    <ChevronDown className="h-4 w-4" />
                  ) : (
                    <ChevronRight className="h-4 w-4" />
                  )}
                </div>
              </CollapsibleTrigger>
              <CollapsibleContent className="space-y-1 ml-4">
                {/* A. Hardware */}
                <Collapsible
                  open={expandedHardware}
                  onOpenChange={setExpandedHardware}
                >
                  <CollapsibleTrigger asChild>
                    <div className="group w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary transition-colors cursor-pointer">
                      <HardDrive className="h-4 w-4" />
                      Hardware
                      <span
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleFavorite("hardware", "Hardware");
                        }}
                        className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded hover:bg-brand-hover mr-1 cursor-pointer"
                      >
                        <Star
                          className={`h-3 w-3 ${
                            favorites.includes("hardware")
                              ? "text-yellow-500 fill-yellow-500"
                              : "text-sidebar-text-inactive"
                          }`}
                        />
                      </span>
                      {expandedHardware ? (
                        <ChevronDown className="h-4 w-4" />
                      ) : (
                        <ChevronRight className="h-4 w-4" />
                      )}
                    </div>
                  </CollapsibleTrigger>
                  <CollapsibleContent className="space-y-1 ml-4">
                    <button
                      className={`group w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                        activeSection === "hardware-computer"
                          ? "bg-brand-primary text-white"
                          : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                      }`}
                      onClick={() => setActiveSection("hardware-computer")}
                    >
                      <Laptop className="h-4 w-4" />
                      Computer
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleFavorite("hardware-computer", "Computer");
                        }}
                        className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded hover:bg-brand-hover"
                      >
                        <Star
                          className={`h-3 w-3 ${
                            favorites.includes("hardware-computer")
                              ? "text-yellow-500 fill-yellow-500"
                              : "text-sidebar-text-inactive"
                          }`}
                        />
                      </button>
                    </button>
                    <button
                      className={`group w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                        activeSection === "hardware-server"
                          ? "bg-brand-primary text-white"
                          : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                      }`}
                      onClick={() => setActiveSection("hardware-server")}
                    >
                      <Server className="h-4 w-4" />
                      Server
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleFavorite("hardware-server", "Server");
                        }}
                        className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded hover:bg-brand-hover"
                      >
                        <Star
                          className={`h-3 w-3 ${
                            favorites.includes("hardware-server")
                              ? "text-yellow-500 fill-yellow-500"
                              : "text-sidebar-text-inactive"
                          }`}
                        />
                      </button>
                    </button>
                    <button
                      className={`group w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                        activeSection === "hardware-mobile"
                          ? "bg-brand-primary text-white"
                          : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                      }`}
                      onClick={() => setActiveSection("hardware-mobile")}
                    >
                      <Smartphone className="h-4 w-4" />
                      Mobile Devices
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleFavorite("hardware-mobile", "Mobile Devices");
                        }}
                        className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded hover:bg-brand-hover"
                      >
                        <Star
                          className={`h-3 w-3 ${
                            favorites.includes("hardware-mobile")
                              ? "text-yellow-500 fill-yellow-500"
                              : "text-sidebar-text-inactive"
                          }`}
                        />
                      </button>
                    </button>
                    <button
                      className={`group w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                        activeSection === "hardware-router"
                          ? "bg-brand-primary text-white"
                          : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                      }`}
                      onClick={() => setActiveSection("hardware-router")}
                    >
                      <Globe className="h-4 w-4" />
                      Router
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleFavorite("hardware-router", "Router");
                        }}
                        className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded hover:bg-brand-hover"
                      >
                        <Star
                          className={`h-3 w-3 ${
                            favorites.includes("hardware-router")
                              ? "text-yellow-500 fill-yellow-500"
                              : "text-sidebar-text-inactive"
                          }`}
                        />
                      </button>
                    </button>
                    <button
                      className={`group w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                        activeSection === "hardware-switch"
                          ? "bg-brand-primary text-white"
                          : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                      }`}
                      onClick={() => setActiveSection("hardware-switch")}
                    >
                      <Cable className="h-4 w-4" />
                      Switch
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleFavorite("hardware-switch", "Switch");
                        }}
                        className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded hover:bg-brand-hover"
                      >
                        <Star
                          className={`h-3 w-3 ${
                            favorites.includes("hardware-switch")
                              ? "text-yellow-500 fill-yellow-500"
                              : "text-sidebar-text-inactive"
                          }`}
                        />
                      </button>
                    </button>
                    <div className="flex items-center gap-1">
                      <button
                        className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                          activeSection === "hardware-peripherals"
                            ? "bg-brand-primary text-white"
                            : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                        }`}
                        onClick={() => setActiveSection("hardware-peripherals")}
                      >
                        <Mouse className="h-4 w-4" />
                        Peripherals
                      </button>
                      <button
                        onClick={() =>
                          toggleFavorite("hardware-peripherals", "Peripherals")
                        }
                        className="p-1 rounded hover:bg-brand-hover transition-colors"
                      >
                        <Star
                          className={`h-3 w-3 ${
                            favorites.includes("hardware-peripherals")
                              ? "text-yellow-500 fill-yellow-500"
                              : "text-sidebar-text-inactive"
                          }`}
                        />
                      </button>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                          activeSection === "hardware-printers"
                            ? "bg-brand-primary text-white"
                            : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                        }`}
                        onClick={() => setActiveSection("hardware-printers")}
                      >
                        <Printer className="h-4 w-4" />
                        Printer and Scanners
                      </button>
                      <button
                        onClick={() =>
                          toggleFavorite(
                            "hardware-printers",
                            "Printer and Scanners"
                          )
                        }
                        className="p-1 rounded hover:bg-brand-hover transition-colors"
                      >
                        <Star
                          className={`h-3 w-3 ${
                            favorites.includes("hardware-printers")
                              ? "text-yellow-500 fill-yellow-500"
                              : "text-sidebar-text-inactive"
                          }`}
                        />
                      </button>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                          activeSection === "hardware-ipcamera"
                            ? "bg-brand-primary text-white"
                            : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                        }`}
                        onClick={() => setActiveSection("hardware-ipcamera")}
                      >
                        <Camera className="h-4 w-4" />
                        IP Camera
                      </button>
                      <button
                        onClick={() =>
                          toggleFavorite("hardware-ipcamera", "IP Camera")
                        }
                        className="p-1 rounded hover:bg-brand-hover transition-colors"
                      >
                        <Star
                          className={`h-3 w-3 ${
                            favorites.includes("hardware-ipcamera")
                              ? "text-yellow-500 fill-yellow-500"
                              : "text-sidebar-text-inactive"
                          }`}
                        />
                      </button>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                          activeSection === "hardware-firewall"
                            ? "bg-brand-primary text-white"
                            : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                        }`}
                        onClick={() => setActiveSection("hardware-firewall")}
                      >
                        <Shield className="h-4 w-4" />
                        Firewall
                      </button>
                      <button
                        onClick={() =>
                          toggleFavorite("hardware-firewall", "Firewall")
                        }
                        className="p-1 rounded hover:bg-brand-hover transition-colors"
                      >
                        <Star
                          className={`h-3 w-3 ${
                            favorites.includes("hardware-firewall")
                              ? "text-yellow-500 fill-yellow-500"
                              : "text-sidebar-text-inactive"
                          }`}
                        />
                      </button>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                          activeSection === "hardware-accesspoint"
                            ? "bg-brand-primary text-white"
                            : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                        }`}
                        onClick={() => setActiveSection("hardware-accesspoint")}
                      >
                        <Globe className="h-4 w-4" />
                        Access Point
                      </button>
                      <button
                        onClick={() =>
                          toggleFavorite("hardware-accesspoint", "Access Point")
                        }
                        className="p-1 rounded hover:bg-brand-hover transition-colors"
                      >
                        <Star
                          className={`h-3 w-3 ${
                            favorites.includes("hardware-accesspoint")
                              ? "text-yellow-500 fill-yellow-500"
                              : "text-sidebar-text-inactive"
                          }`}
                        />
                      </button>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                          activeSection === "hardware-monitors"
                            ? "bg-brand-primary text-white"
                            : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                        }`}
                        onClick={() => setActiveSection("hardware-monitors")}
                      >
                        <Monitor className="h-4 w-4" />
                        Monitors
                      </button>
                      <button
                        onClick={() =>
                          toggleFavorite("hardware-monitors", "Monitors")
                        }
                        className="p-1 rounded hover:bg-brand-hover transition-colors"
                      >
                        <Star
                          className={`h-3 w-3 ${
                            favorites.includes("hardware-monitors")
                              ? "text-yellow-500 fill-yellow-500"
                              : "text-sidebar-text-inactive"
                          }`}
                        />
                      </button>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                          activeSection === "hardware-headset"
                            ? "bg-brand-primary text-white"
                            : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                        }`}
                        onClick={() => setActiveSection("hardware-headset")}
                      >
                        <Phone className="h-4 w-4" />
                        Headset
                      </button>
                      <button
                        onClick={() =>
                          toggleFavorite("hardware-headset", "Headset")
                        }
                        className="p-1 rounded hover:bg-brand-hover transition-colors"
                      >
                        <Star
                          className={`h-3 w-3 ${
                            favorites.includes("hardware-headset")
                              ? "text-yellow-500 fill-yellow-500"
                              : "text-sidebar-text-inactive"
                          }`}
                        />
                      </button>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                          activeSection === "hardware-projector"
                            ? "bg-brand-primary text-white"
                            : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                        }`}
                        onClick={() => setActiveSection("hardware-projector")}
                      >
                        <Projector className="h-4 w-4" />
                        Projector
                      </button>
                      <button
                        onClick={() =>
                          toggleFavorite("hardware-projector", "Projector")
                        }
                        className="p-1 rounded hover:bg-brand-hover transition-colors"
                      >
                        <Star
                          className={`h-3 w-3 ${
                            favorites.includes("hardware-projector")
                              ? "text-yellow-500 fill-yellow-500"
                              : "text-sidebar-text-inactive"
                          }`}
                        />
                      </button>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                          activeSection === "hardware-tablet"
                            ? "bg-brand-primary text-white"
                            : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                        }`}
                        onClick={() => setActiveSection("hardware-tablet")}
                      >
                        <RectangleHorizontal className="h-4 w-4" />
                        Tablet
                      </button>
                      <button
                        onClick={() =>
                          toggleFavorite("hardware-tablet", "Tablet")
                        }
                        className="p-1 rounded hover:bg-brand-hover transition-colors"
                      >
                        <Star
                          className={`h-3 w-3 ${
                            favorites.includes("hardware-tablet")
                              ? "text-yellow-500 fill-yellow-500"
                              : "text-sidebar-text-inactive"
                          }`}
                        />
                      </button>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                          activeSection === "hardware-videocam"
                            ? "bg-brand-primary text-white"
                            : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                        }`}
                        onClick={() => setActiveSection("hardware-videocam")}
                      >
                        <Camera className="h-4 w-4" />
                        Videoconference Camera
                      </button>
                      <button
                        onClick={() =>
                          toggleFavorite(
                            "hardware-videocam",
                            "Videoconference Camera"
                          )
                        }
                        className="p-1 rounded hover:bg-brand-hover transition-colors"
                      >
                        <Star
                          className={`h-3 w-3 ${
                            favorites.includes("hardware-videocam")
                              ? "text-yellow-500 fill-yellow-500"
                              : "text-sidebar-text-inactive"
                          }`}
                        />
                      </button>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                          activeSection === "hardware-storage"
                            ? "bg-brand-primary text-white"
                            : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                        }`}
                        onClick={() => setActiveSection("hardware-storage")}
                      >
                        <HardDrive className="h-4 w-4" />
                        Storage Device
                      </button>
                      <button
                        onClick={() =>
                          toggleFavorite("hardware-storage", "Storage Device")
                        }
                        className="p-1 rounded hover:bg-brand-hover transition-colors"
                      >
                        <Star
                          className={`h-3 w-3 ${
                            favorites.includes("hardware-storage")
                              ? "text-yellow-500 fill-yellow-500"
                              : "text-sidebar-text-inactive"
                          }`}
                        />
                      </button>
                    </div>
                  </CollapsibleContent>
                </Collapsible>

                {/* B. Software */}
                <Collapsible
                  open={expandedSoftware}
                  onOpenChange={setExpandedSoftware}
                >
                  <CollapsibleTrigger asChild>
                    <div className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary transition-colors cursor-pointer">
                      <Package className="h-4 w-4" />
                      Software
                      {expandedSoftware ? (
                        <ChevronDown className="h-4 w-4 ml-auto" />
                      ) : (
                        <ChevronRight className="h-4 w-4 ml-auto" />
                      )}
                    </div>
                  </CollapsibleTrigger>
                  <CollapsibleContent className="space-y-1 ml-4">
                    <div className="flex items-center gap-1">
                      <button
                        className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                          activeSection === "software-os"
                            ? "bg-brand-primary text-white"
                            : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                        }`}
                        onClick={() => setActiveSection("software-os")}
                      >
                        <Monitor className="h-4 w-4" />
                        Operating Systems
                      </button>
                      <button
                        onClick={() =>
                          toggleFavorite("software-os", "Operating Systems")
                        }
                        className="p-1 rounded hover:bg-brand-hover transition-colors"
                      >
                        <Star
                          className={`h-3 w-3 ${
                            favorites.includes("software-os")
                              ? "text-yellow-500 fill-yellow-500"
                              : "text-sidebar-text-inactive"
                          }`}
                        />
                      </button>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                          activeSection === "software-app"
                            ? "bg-brand-primary text-white"
                            : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                        }`}
                        onClick={() => setActiveSection("software-app")}
                      >
                        <Package className="h-4 w-4" />
                        Application Software
                      </button>
                      <button
                        onClick={() =>
                          toggleFavorite("software-app", "Application Software")
                        }
                        className="p-1 rounded hover:bg-brand-hover transition-colors"
                      >
                        <Star
                          className={`h-3 w-3 ${
                            favorites.includes("software-app")
                              ? "text-yellow-500 fill-yellow-500"
                              : "text-sidebar-text-inactive"
                          }`}
                        />
                      </button>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                          activeSection === "software-programs"
                            ? "bg-brand-primary text-white"
                            : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                        }`}
                        onClick={() => setActiveSection("software-programs")}
                      >
                        <Package className="h-4 w-4" />
                        Programs
                      </button>
                      <button
                        onClick={() =>
                          toggleFavorite("software-programs", "Programs")
                        }
                        className="p-1 rounded hover:bg-brand-hover transition-colors"
                      >
                        <Star
                          className={`h-3 w-3 ${
                            favorites.includes("software-programs")
                              ? "text-yellow-500 fill-yellow-500"
                              : "text-sidebar-text-inactive"
                          }`}
                        />
                      </button>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                          activeSection === "software-licenses"
                            ? "bg-brand-primary text-white"
                            : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                        }`}
                        onClick={() => setActiveSection("software-licenses")}
                      >
                        <Key className="h-4 w-4" />
                        Licenses
                      </button>
                      <button
                        onClick={() =>
                          toggleFavorite("software-licenses", "Licenses")
                        }
                        className="p-1 rounded hover:bg-brand-hover transition-colors"
                      >
                        <Star
                          className={`h-3 w-3 ${
                            favorites.includes("software-licenses")
                              ? "text-yellow-500 fill-yellow-500"
                              : "text-sidebar-text-inactive"
                          }`}
                        />
                      </button>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                          activeSection === "software-cloud"
                            ? "bg-brand-primary text-white"
                            : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                        }`}
                        onClick={() => setActiveSection("software-cloud")}
                      >
                        <Globe className="h-4 w-4" />
                        Cloud Based Application
                      </button>
                      <button
                        onClick={() =>
                          toggleFavorite(
                            "software-cloud",
                            "Cloud Based Application"
                          )
                        }
                        className="p-1 rounded hover:bg-brand-hover transition-colors"
                      >
                        <Star
                          className={`h-3 w-3 ${
                            favorites.includes("software-cloud")
                              ? "text-yellow-500 fill-yellow-500"
                              : "text-sidebar-text-inactive"
                          }`}
                        />
                      </button>
                    </div>
                  </CollapsibleContent>
                </Collapsible>

                {/* C. Cloud */}
                <Collapsible
                  open={expandedCloud}
                  onOpenChange={setExpandedCloud}
                >
                  <CollapsibleTrigger asChild>
                    <div className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary transition-colors cursor-pointer">
                      <Globe className="h-4 w-4" />
                      Cloud
                      {expandedCloud ? (
                        <ChevronDown className="h-4 w-4 ml-auto" />
                      ) : (
                        <ChevronRight className="h-4 w-4 ml-auto" />
                      )}
                    </div>
                  </CollapsibleTrigger>
                  <CollapsibleContent className="space-y-1 ml-4">
                    <div className="flex items-center gap-1">
                      <button
                        className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                          activeSection === "cloud-vm"
                            ? "bg-brand-primary text-white"
                            : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                        }`}
                        onClick={() => setActiveSection("cloud-vm")}
                      >
                        <Server className="h-4 w-4" />
                        Virtual Machine
                      </button>
                      <button
                        onClick={() =>
                          toggleFavorite("cloud-vm", "Virtual Machine")
                        }
                        className="p-1 rounded hover:bg-brand-hover transition-colors"
                      >
                        <Star
                          className={`h-3 w-3 ${
                            favorites.includes("cloud-vm")
                              ? "text-yellow-500 fill-yellow-500"
                              : "text-sidebar-text-inactive"
                          }`}
                        />
                      </button>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                          activeSection === "cloud-storage"
                            ? "bg-brand-primary text-white"
                            : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                        }`}
                        onClick={() => setActiveSection("cloud-storage")}
                      >
                        <HardDrive className="h-4 w-4" />
                        Storage resources
                      </button>
                      <button
                        onClick={() =>
                          toggleFavorite("cloud-storage", "Storage resources")
                        }
                        className="p-1 rounded hover:bg-brand-hover transition-colors"
                      >
                        <Star
                          className={`h-3 w-3 ${
                            favorites.includes("cloud-storage")
                              ? "text-yellow-500 fill-yellow-500"
                              : "text-sidebar-text-inactive"
                          }`}
                        />
                      </button>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                          activeSection === "cloud-resources"
                            ? "bg-brand-primary text-white"
                            : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                        }`}
                        onClick={() => setActiveSection("cloud-resources")}
                      >
                        <Globe className="h-4 w-4" />
                        Cloud Resources
                      </button>
                      <button
                        onClick={() =>
                          toggleFavorite("cloud-resources", "Cloud Resources")
                        }
                        className="p-1 rounded hover:bg-brand-hover transition-colors"
                      >
                        <Star
                          className={`h-3 w-3 ${
                            favorites.includes("cloud-resources")
                              ? "text-yellow-500 fill-yellow-500"
                              : "text-sidebar-text-inactive"
                          }`}
                        />
                      </button>
                    </div>
                  </CollapsibleContent>
                </Collapsible>

                {/* D. Data */}
                <Collapsible open={expandedData} onOpenChange={setExpandedData}>
                  <CollapsibleTrigger asChild>
                    <div className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary transition-colors cursor-pointer">
                      <FileText className="h-4 w-4" />
                      Data
                      {expandedData ? (
                        <ChevronDown className="h-4 w-4 ml-auto" />
                      ) : (
                        <ChevronRight className="h-4 w-4 ml-auto" />
                      )}
                    </div>
                  </CollapsibleTrigger>
                  <CollapsibleContent className="space-y-1 ml-4">
                    <div className="flex items-center gap-1">
                      <button
                        className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                          activeSection === "data-contract"
                            ? "bg-brand-primary text-white"
                            : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                        }`}
                        onClick={() => setActiveSection("data-contract")}
                      >
                        <FileText className="h-4 w-4" />
                        Contract
                      </button>
                      <button
                        onClick={() =>
                          toggleFavorite("data-contract", "Contract")
                        }
                        className="p-1 rounded hover:bg-brand-hover transition-colors"
                      >
                        <Star
                          className={`h-3 w-3 ${
                            favorites.includes("data-contract")
                              ? "text-yellow-500 fill-yellow-500"
                              : "text-sidebar-text-inactive"
                          }`}
                        />
                      </button>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                          activeSection === "data-warranty"
                            ? "bg-brand-primary text-white"
                            : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                        }`}
                        onClick={() => setActiveSection("data-warranty")}
                      >
                        <Shield className="h-4 w-4" />
                        Warranty
                      </button>
                      <button
                        onClick={() =>
                          toggleFavorite("data-warranty", "Warranty")
                        }
                        className="p-1 rounded hover:bg-brand-hover transition-colors"
                      >
                        <Star
                          className={`h-3 w-3 ${
                            favorites.includes("data-warranty")
                              ? "text-yellow-500 fill-yellow-500"
                              : "text-sidebar-text-inactive"
                          }`}
                        />
                      </button>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                          activeSection === "data-business"
                            ? "bg-brand-primary text-white"
                            : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                        }`}
                        onClick={() => setActiveSection("data-business")}
                      >
                        <BookOpen className="h-4 w-4" />
                        Business Application
                      </button>
                      <button
                        onClick={() =>
                          toggleFavorite(
                            "data-business",
                            "Business Application"
                          )
                        }
                        className="p-1 rounded hover:bg-brand-hover transition-colors"
                      >
                        <Star
                          className={`h-3 w-3 ${
                            favorites.includes("data-business")
                              ? "text-yellow-500 fill-yellow-500"
                              : "text-sidebar-text-inactive"
                          }`}
                        />
                      </button>
                    </div>
                  </CollapsibleContent>
                </Collapsible>

                {/* E. Consumable Inventory */}
                <Collapsible
                  open={expandedConsumable}
                  onOpenChange={setExpandedConsumable}
                >
                  <CollapsibleTrigger asChild>
                    <div className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary transition-colors cursor-pointer">
                      <Package className="h-4 w-4" />
                      Consumable Inventory
                      {expandedConsumable ? (
                        <ChevronDown className="h-4 w-4 ml-auto" />
                      ) : (
                        <ChevronRight className="h-4 w-4 ml-auto" />
                      )}
                    </div>
                  </CollapsibleTrigger>
                  <CollapsibleContent className="space-y-1 ml-4">
                    <div className="flex items-center gap-1">
                      <button
                        className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                          activeSection === "consumable-pendrive"
                            ? "bg-brand-primary text-white"
                            : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                        }`}
                        onClick={() => setActiveSection("consumable-pendrive")}
                      >
                        <HardDrive className="h-4 w-4" />
                        Pen Drive
                      </button>
                      <button
                        onClick={() =>
                          toggleFavorite("consumable-pendrive", "Pen Drive")
                        }
                        className="p-1 rounded hover:bg-brand-hover transition-colors"
                      >
                        <Star
                          className={`h-3 w-3 ${
                            favorites.includes("consumable-pendrive")
                              ? "text-yellow-500 fill-yellow-500"
                              : "text-sidebar-text-inactive"
                          }`}
                        />
                      </button>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                          activeSection === "consumable-cartridge"
                            ? "bg-brand-primary text-white"
                            : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                        }`}
                        onClick={() => setActiveSection("consumable-cartridge")}
                      >
                        <Printer className="h-4 w-4" />
                        Cartridge
                      </button>
                      <button
                        onClick={() =>
                          toggleFavorite("consumable-cartridge", "Cartridge")
                        }
                        className="p-1 rounded hover:bg-brand-hover transition-colors"
                      >
                        <Star
                          className={`h-3 w-3 ${
                            favorites.includes("consumable-cartridge")
                              ? "text-yellow-500 fill-yellow-500"
                              : "text-sidebar-text-inactive"
                          }`}
                        />
                      </button>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                          activeSection === "consumable-toner"
                            ? "bg-brand-primary text-white"
                            : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                        }`}
                        onClick={() => setActiveSection("consumable-toner")}
                      >
                        <Printer className="h-4 w-4" />
                        Toner
                      </button>
                      <button
                        onClick={() =>
                          toggleFavorite("consumable-toner", "Toner")
                        }
                        className="p-1 rounded hover:bg-brand-hover transition-colors"
                      >
                        <Star
                          className={`h-3 w-3 ${
                            favorites.includes("consumable-toner")
                              ? "text-yellow-500 fill-yellow-500"
                              : "text-sidebar-text-inactive"
                          }`}
                        />
                      </button>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                          activeSection === "consumable-cd"
                            ? "bg-brand-primary text-white"
                            : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                        }`}
                        onClick={() => setActiveSection("consumable-cd")}
                      >
                        <Package className="h-4 w-4" />
                        CD / DVD
                      </button>
                      <button
                        onClick={() =>
                          toggleFavorite("consumable-cd", "CD / DVD")
                        }
                        className="p-1 rounded hover:bg-brand-hover transition-colors"
                      >
                        <Star
                          className={`h-3 w-3 ${
                            favorites.includes("consumable-cd")
                              ? "text-yellow-500 fill-yellow-500"
                              : "text-sidebar-text-inactive"
                          }`}
                        />
                      </button>
                    </div>
                  </CollapsibleContent>
                </Collapsible>
              </CollapsibleContent>
            </Collapsible>

            {/* Non-IT Assets */}
            <Collapsible
              open={expandedNonItAssets}
              onOpenChange={setExpandedNonItAssets}
            >
              <CollapsibleTrigger asChild>
                <div
                  className={`group w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors cursor-pointer ${
                    activeSection === "non-it-assets"
                      ? "bg-brand-primary text-white"
                      : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                  }`}
                  onClick={() => setActiveSection("non-it-assets")}
                >
                  <Building2 className="h-4 w-4" />
                  Non IT Asset
                  <span
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite("non-it-assets", "Non IT Asset");
                    }}
                    className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded hover:bg-brand-hover mr-1 cursor-pointer"
                  >
                    <Star
                      className={`h-3 w-3 ${
                        favorites.includes("non-it-assets")
                          ? "text-yellow-500 fill-yellow-500"
                          : "text-sidebar-text-inactive"
                      }`}
                    />
                  </span>
                  {expandedNonItAssets ? (
                    <ChevronDown className="h-4 w-4" />
                  ) : (
                    <ChevronRight className="h-4 w-4" />
                  )}
                </div>
              </CollapsibleTrigger>
              <CollapsibleContent className="space-y-1 ml-4">
                {/* Electrical Equipment */}
                <Collapsible
                  open={expandedElectrical}
                  onOpenChange={setExpandedElectrical}
                >
                  <CollapsibleTrigger asChild>
                    <div className="flex items-center gap-1">
                      <div className="flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary transition-colors cursor-pointer">
                        <Zap className="h-4 w-4" />
                        Electrical Equipment
                        {expandedElectrical ? (
                          <ChevronDown className="h-4 w-4 ml-auto" />
                        ) : (
                          <ChevronRight className="h-4 w-4 ml-auto" />
                        )}
                      </div>
                      <span
                        onClick={() =>
                          toggleFavorite(
                            "electrical-equipment",
                            "Electrical Equipment"
                          )
                        }
                        className="p-1 rounded hover:bg-brand-hover transition-colors cursor-pointer"
                      >
                        <Star
                          className={`h-3 w-3 ${
                            favorites.includes("electrical-equipment")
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
                        className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                          activeSection === "subcategory-wire"
                            ? "bg-brand-primary text-white"
                            : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                        }`}
                        onClick={() => setActiveSection("subcategory-wire")}
                      >
                        <Cable className="h-4 w-4" />
                        Wire
                      </button>
                      <button
                        onClick={() =>
                          toggleFavorite("subcategory-wire", "Wire")
                        }
                        className="p-1 rounded hover:bg-brand-hover transition-colors"
                      >
                        <Star
                          className={`h-3 w-3 ${
                            favorites.includes("subcategory-wire")
                              ? "text-yellow-500 fill-yellow-500"
                              : "text-sidebar-text-inactive"
                          }`}
                        />
                      </button>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                          activeSection === "subcategory-plug"
                            ? "bg-brand-primary text-white"
                            : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                        }`}
                        onClick={() => setActiveSection("subcategory-plug")}
                      >
                        <Zap className="h-4 w-4" />
                        Plug
                      </button>
                      <button
                        onClick={() =>
                          toggleFavorite("subcategory-plug", "Plug")
                        }
                        className="p-1 rounded hover:bg-brand-hover transition-colors"
                      >
                        <Star
                          className={`h-3 w-3 ${
                            favorites.includes("subcategory-plug")
                              ? "text-yellow-500 fill-yellow-500"
                              : "text-sidebar-text-inactive"
                          }`}
                        />
                      </button>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                          activeSection === "subcategory-bulb"
                            ? "bg-brand-primary text-white"
                            : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                        }`}
                        onClick={() => setActiveSection("subcategory-bulb")}
                      >
                        <Lightbulb className="h-4 w-4" />
                        Bulb
                      </button>
                      <button
                        onClick={() =>
                          toggleFavorite("subcategory-bulb", "Bulb")
                        }
                        className="p-1 rounded hover:bg-brand-hover transition-colors"
                      >
                        <Star
                          className={`h-3 w-3 ${
                            favorites.includes("subcategory-bulb")
                              ? "text-yellow-500 fill-yellow-500"
                              : "text-sidebar-text-inactive"
                          }`}
                        />
                      </button>
                    </div>
                  </CollapsibleContent>
                </Collapsible>

                {/* Furniture */}
                <Collapsible
                  open={expandedFurniture}
                  onOpenChange={setExpandedFurniture}
                >
                  <CollapsibleTrigger asChild>
                    <div className="flex items-center gap-1">
                      <div className="flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary transition-colors cursor-pointer">
                        <Armchair className="h-4 w-4" />
                        Furniture
                        {expandedFurniture ? (
                          <ChevronDown className="h-4 w-4 ml-auto" />
                        ) : (
                          <ChevronRight className="h-4 w-4 ml-auto" />
                        )}
                      </div>
                      <span
                        onClick={() => toggleFavorite("furniture", "Furniture")}
                        className="p-1 rounded hover:bg-brand-hover transition-colors cursor-pointer"
                      >
                        <Star
                          className={`h-3 w-3 ${
                            favorites.includes("furniture")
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
                        className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                          activeSection === "subcategory-table"
                            ? "bg-brand-primary text-white"
                            : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                        }`}
                        onClick={() => setActiveSection("subcategory-table")}
                      >
                        <RectangleHorizontal className="h-4 w-4" />
                        Table
                      </button>
                      <button
                        onClick={() =>
                          toggleFavorite("subcategory-table", "Table")
                        }
                        className="p-1 rounded hover:bg-brand-hover transition-colors"
                      >
                        <Star
                          className={`h-3 w-3 ${
                            favorites.includes("subcategory-table")
                              ? "text-yellow-500 fill-yellow-500"
                              : "text-sidebar-text-inactive"
                          }`}
                        />
                      </button>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                          activeSection === "subcategory-chair"
                            ? "bg-brand-primary text-white"
                            : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                        }`}
                        onClick={() => setActiveSection("subcategory-chair")}
                      >
                        <Armchair className="h-4 w-4" />
                        Chair
                      </button>
                      <button
                        onClick={() =>
                          toggleFavorite("subcategory-chair", "Chair")
                        }
                        className="p-1 rounded hover:bg-brand-hover transition-colors"
                      >
                        <Star
                          className={`h-3 w-3 ${
                            favorites.includes("subcategory-chair")
                              ? "text-yellow-500 fill-yellow-500"
                              : "text-sidebar-text-inactive"
                          }`}
                        />
                      </button>
                    </div>
                  </CollapsibleContent>
                </Collapsible>

                {/* Office Equipment */}
                <Collapsible
                  open={expandedOfficeEquipment}
                  onOpenChange={setExpandedOfficeEquipment}
                >
                  <CollapsibleTrigger asChild>
                    <div className="flex items-center gap-1">
                      <div className="flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary transition-colors cursor-pointer">
                        <Package className="h-4 w-4" />
                        Office Equipment
                        {expandedOfficeEquipment ? (
                          <ChevronDown className="h-4 w-4 ml-auto" />
                        ) : (
                          <ChevronRight className="h-4 w-4 ml-auto" />
                        )}
                      </div>
                      <span
                        onClick={() =>
                          toggleFavorite("office-equipment", "Office Equipment")
                        }
                        className="p-1 rounded hover:bg-brand-hover transition-colors cursor-pointer"
                      >
                        <Star
                          className={`h-3 w-3 ${
                            favorites.includes("office-equipment")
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
                        className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                          activeSection === "subcategory-pen"
                            ? "bg-brand-primary text-white"
                            : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                        }`}
                        onClick={() => setActiveSection("subcategory-pen")}
                      >
                        <PenTool className="h-4 w-4" />
                        Pen
                      </button>
                      <button
                        onClick={() => toggleFavorite("subcategory-pen", "Pen")}
                        className="p-1 rounded hover:bg-brand-hover transition-colors"
                      >
                        <Star
                          className={`h-3 w-3 ${
                            favorites.includes("subcategory-pen")
                              ? "text-yellow-500 fill-yellow-500"
                              : "text-sidebar-text-inactive"
                          }`}
                        />
                      </button>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                          activeSection === "subcategory-dairy"
                            ? "bg-brand-primary text-white"
                            : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                        }`}
                        onClick={() => setActiveSection("subcategory-dairy")}
                      >
                        <BookOpen className="h-4 w-4" />
                        Dairy
                      </button>
                      <button
                        onClick={() =>
                          toggleFavorite("subcategory-dairy", "Dairy")
                        }
                        className="p-1 rounded hover:bg-brand-hover transition-colors"
                      >
                        <Star
                          className={`h-3 w-3 ${
                            favorites.includes("subcategory-dairy")
                              ? "text-yellow-500 fill-yellow-500"
                              : "text-sidebar-text-inactive"
                          }`}
                        />
                      </button>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                          activeSection === "subcategory-marker"
                            ? "bg-brand-primary text-white"
                            : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                        }`}
                        onClick={() => setActiveSection("subcategory-marker")}
                      >
                        <PenTool className="h-4 w-4" />
                        Marker
                      </button>
                      <button
                        onClick={() =>
                          toggleFavorite("subcategory-marker", "Marker")
                        }
                        className="p-1 rounded hover:bg-brand-hover transition-colors"
                      >
                        <Star
                          className={`h-3 w-3 ${
                            favorites.includes("subcategory-marker")
                              ? "text-yellow-500 fill-yellow-500"
                              : "text-sidebar-text-inactive"
                          }`}
                        />
                      </button>
                    </div>
                  </CollapsibleContent>
                </Collapsible>
              </CollapsibleContent>
            </Collapsible>

            {/* Audit */}
            <Collapsible open={expandedAudit} onOpenChange={setExpandedAudit}>
              <CollapsibleTrigger asChild>
                <div
                  className={`group w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors cursor-pointer ${
                    activeSection === "audit"
                      ? "bg-brand-primary text-white"
                      : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                  }`}
                  onClick={() => setActiveSection("audit")}
                >
                  <ClipboardCheck className="h-4 w-4" />
                  Audit
                  <span
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite("audit", "Audit");
                    }}
                    className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded hover:bg-brand-hover mr-1 cursor-pointer"
                  >
                    <Star
                      className={`h-3 w-3 ${
                        favorites.includes("audit")
                          ? "text-yellow-500 fill-yellow-500"
                          : "text-sidebar-text-inactive"
                      }`}
                    />
                  </span>
                  {expandedAudit ? (
                    <ChevronDown className="h-4 w-4" />
                  ) : (
                    <ChevronRight className="h-4 w-4" />
                  )}
                </div>
              </CollapsibleTrigger>
              <CollapsibleContent className="space-y-1 ml-4">
                <div className="flex items-center gap-1">
                  <button
                    className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                      activeSection === "audit-depreciation"
                        ? "bg-brand-primary text-white"
                        : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                    }`}
                    onClick={() => setActiveSection("audit-depreciation")}
                  >
                    <TrendingDown className="h-4 w-4" />
                    Depreciation
                  </button>
                  <button
                    onClick={() =>
                      toggleFavorite("audit-depreciation", "Depreciation")
                    }
                    className="p-1 rounded hover:bg-brand-hover transition-colors"
                  >
                    <Star
                      className={`h-3 w-3 ${
                        favorites.includes("audit-depreciation")
                          ? "text-yellow-500 fill-yellow-500"
                          : "text-sidebar-text-inactive"
                      }`}
                    />
                  </button>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                      activeSection === "audit-drill"
                        ? "bg-brand-primary text-white"
                        : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                    }`}
                    onClick={() => setActiveSection("audit-drill")}
                  >
                    <Search className="h-4 w-4" />
                    Audit Drill
                  </button>
                  <button
                    onClick={() => toggleFavorite("audit-drill", "Audit Drill")}
                    className="p-1 rounded hover:bg-brand-hover transition-colors"
                  >
                    <Star
                      className={`h-3 w-3 ${
                        favorites.includes("audit-drill")
                          ? "text-yellow-500 fill-yellow-500"
                          : "text-sidebar-text-inactive"
                      }`}
                    />
                  </button>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                      activeSection === "audit-setting"
                        ? "bg-brand-primary text-white"
                        : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                    }`}
                    onClick={() => setActiveSection("audit-setting")}
                  >
                    <Settings className="h-4 w-4" />
                    Audit Setting
                  </button>
                  <button
                    onClick={() =>
                      toggleFavorite("audit-setting", "Audit Setting")
                    }
                    className="p-1 rounded hover:bg-brand-hover transition-colors"
                  >
                    <Star
                      className={`h-3 w-3 ${
                        favorites.includes("audit-setting")
                          ? "text-yellow-500 fill-yellow-500"
                          : "text-sidebar-text-inactive"
                      }`}
                    />
                  </button>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                      activeSection === "audit-reports"
                        ? "bg-brand-primary text-white"
                        : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                    }`}
                    onClick={() => setActiveSection("audit-reports")}
                  >
                    <FileText className="h-4 w-4" />
                    Audit Reports
                  </button>
                  <button
                    onClick={() =>
                      toggleFavorite("audit-reports", "Audit Reports")
                    }
                    className="p-1 rounded hover:bg-brand-hover transition-colors"
                  >
                    <Star
                      className={`h-3 w-3 ${
                        favorites.includes("audit-reports")
                          ? "text-yellow-500 fill-yellow-500"
                          : "text-sidebar-text-inactive"
                      }`}
                    />
                  </button>
                </div>
              </CollapsibleContent>
            </Collapsible>

            {/* Reports */}
            <Collapsible
              open={expandedReports}
              onOpenChange={setExpandedReports}
            >
              <CollapsibleTrigger asChild>
                <div
                  className={`group w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors cursor-pointer ${
                    activeSection === "reports" ||
                    activeSection.startsWith("reports-")
                      ? "bg-brand-primary text-white"
                      : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                  }`}
                  onClick={() => setActiveSection("reports")}
                >
                  <BarChart className="h-4 w-4" />
                  Reports
                  <span
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite("reports", "Reports");
                    }}
                    className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded hover:bg-brand-hover mr-1 cursor-pointer"
                  >
                    <Star
                      className={`h-3 w-3 ${
                        favorites.includes("reports")
                          ? "text-yellow-500 fill-yellow-500"
                          : "text-sidebar-text-inactive"
                      }`}
                    />
                  </span>
                  {expandedReports ? (
                    <ChevronDown className="h-4 w-4" />
                  ) : (
                    <ChevronRight className="h-4 w-4" />
                  )}
                </div>
              </CollapsibleTrigger>
              <CollapsibleContent className="space-y-1 ml-4">
                <div className="flex items-center gap-1">
                  <button
                    className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                      activeSection === "reports-tracking"
                        ? "bg-brand-primary text-white"
                        : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                    }`}
                    onClick={() => setActiveSection("reports-tracking")}
                  >
                    <Activity className="h-4 w-4" />
                    Tracking Report
                  </button>
                  <button
                    onClick={() =>
                      toggleFavorite("reports-tracking", "Tracking Report")
                    }
                    className="p-1 rounded hover:bg-brand-hover transition-colors"
                  >
                    <Star
                      className={`h-3 w-3 ${
                        favorites.includes("reports-tracking")
                          ? "text-yellow-500 fill-yellow-500"
                          : "text-sidebar-text-inactive"
                      }`}
                    />
                  </button>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                      activeSection === "reports-exceptional"
                        ? "bg-brand-primary text-white"
                        : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                    }`}
                    onClick={() => setActiveSection("reports-exceptional")}
                  >
                    <AlertTriangle className="h-4 w-4" />
                    Exceptional Report
                  </button>
                  <button
                    onClick={() =>
                      toggleFavorite(
                        "reports-exceptional",
                        "Exceptional Report"
                      )
                    }
                    className="p-1 rounded hover:bg-brand-hover transition-colors"
                  >
                    <Star
                      className={`h-3 w-3 ${
                        favorites.includes("reports-exceptional")
                          ? "text-yellow-500 fill-yellow-500"
                          : "text-sidebar-text-inactive"
                      }`}
                    />
                  </button>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                      activeSection === "reports-transfer-disposal"
                        ? "bg-brand-primary text-white"
                        : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                    }`}
                    onClick={() =>
                      setActiveSection("reports-transfer-disposal")
                    }
                  >
                    <Archive className="h-4 w-4" />
                    Transfer and Disposal
                  </button>
                  <button
                    onClick={() =>
                      toggleFavorite(
                        "reports-transfer-disposal",
                        "Transfer and Disposal"
                      )
                    }
                    className="p-1 rounded hover:bg-brand-hover transition-colors"
                  >
                    <Star
                      className={`h-3 w-3 ${
                        favorites.includes("reports-transfer-disposal")
                          ? "text-yellow-500 fill-yellow-500"
                          : "text-sidebar-text-inactive"
                      }`}
                    />
                  </button>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                      activeSection === "reports-consumable"
                        ? "bg-brand-primary text-white"
                        : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                    }`}
                    onClick={() => setActiveSection("reports-consumable")}
                  >
                    <Package className="h-4 w-4" />
                    Consumable
                  </button>
                  <button
                    onClick={() =>
                      toggleFavorite("reports-consumable", "Consumable")
                    }
                    className="p-1 rounded hover:bg-brand-hover transition-colors"
                  >
                    <Star
                      className={`h-3 w-3 ${
                        favorites.includes("reports-consumable")
                          ? "text-yellow-500 fill-yellow-500"
                          : "text-sidebar-text-inactive"
                      }`}
                    />
                  </button>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                      activeSection === "reports-administration"
                        ? "bg-brand-primary text-white"
                        : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                    }`}
                    onClick={() => setActiveSection("reports-administration")}
                  >
                    <UserCheck className="h-4 w-4" />
                    Administration Reports
                  </button>
                  <button
                    onClick={() =>
                      toggleFavorite(
                        "reports-administration",
                        "Administration Reports"
                      )
                    }
                    className="p-1 rounded hover:bg-brand-hover transition-colors"
                  >
                    <Star
                      className={`h-3 w-3 ${
                        favorites.includes("reports-administration")
                          ? "text-yellow-500 fill-yellow-500"
                          : "text-sidebar-text-inactive"
                      }`}
                    />
                  </button>
                </div>
              </CollapsibleContent>
            </Collapsible>

            {/* Manage Asset */}
            <Collapsible
              open={expandedManageAsset}
              onOpenChange={setExpandedManageAsset}
            >
              <CollapsibleTrigger asChild>
                <div
                  className={`group w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors cursor-pointer ${
                    activeSection === "manage-asset" ||
                    activeSection.startsWith("manage-asset-")
                      ? "bg-brand-primary text-white"
                      : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                  }`}
                  onClick={() => setActiveSection("manage-asset")}
                >
                  <Package className="h-4 w-4" />
                  Manage Asset
                  <span
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite("manage-asset", "Manage Asset");
                    }}
                    className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded hover:bg-brand-hover mr-1 cursor-pointer"
                  >
                    <Star
                      className={`h-3 w-3 ${
                        favorites.includes("manage-asset")
                          ? "text-yellow-500 fill-yellow-500"
                          : "text-sidebar-text-inactive"
                      }`}
                    />
                  </span>
                  {expandedManageAsset ? (
                    <ChevronDown className="h-4 w-4" />
                  ) : (
                    <ChevronRight className="h-4 w-4" />
                  )}
                </div>
              </CollapsibleTrigger>
              <CollapsibleContent className="space-y-1 ml-4">
                <div className="flex items-center gap-1">
                  <button
                    className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                      activeSection === "manage-asset-add-stock"
                        ? "bg-brand-primary text-white"
                        : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                    }`}
                    onClick={() => setActiveSection("manage-asset-add-stock")}
                  >
                    <PackagePlus className="h-4 w-4" />
                    Add Stock
                  </button>
                  <button
                    onClick={() =>
                      toggleFavorite("manage-asset-add-stock", "Add Stock")
                    }
                    className="p-1 rounded hover:bg-brand-hover transition-colors"
                  >
                    <Star
                      className={`h-3 w-3 ${
                        favorites.includes("manage-asset-add-stock")
                          ? "text-yellow-500 fill-yellow-500"
                          : "text-sidebar-text-inactive"
                      }`}
                    />
                  </button>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                      activeSection === "manage-asset-live-stock"
                        ? "bg-brand-primary text-white"
                        : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                    }`}
                    onClick={() => setActiveSection("manage-asset-live-stock")}
                  >
                    <Activity className="h-4 w-4" />
                    Live stock- widget
                  </button>
                  <button
                    onClick={() =>
                      toggleFavorite(
                        "manage-asset-live-stock",
                        "Live stock- widget"
                      )
                    }
                    className="p-1 rounded hover:bg-brand-hover transition-colors"
                  >
                    <Star
                      className={`h-3 w-3 ${
                        favorites.includes("manage-asset-live-stock")
                          ? "text-yellow-500 fill-yellow-500"
                          : "text-sidebar-text-inactive"
                      }`}
                    />
                  </button>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                      activeSection === "manage-asset-allocation"
                        ? "bg-brand-primary text-white"
                        : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                    }`}
                    onClick={() => setActiveSection("manage-asset-allocation")}
                  >
                    <UserCheck className="h-4 w-4" />
                    Allocation
                  </button>
                  <button
                    onClick={() =>
                      toggleFavorite("manage-asset-allocation", "Allocation")
                    }
                    className="p-1 rounded hover:bg-brand-hover transition-colors"
                  >
                    <Star
                      className={`h-3 w-3 ${
                        favorites.includes("manage-asset-allocation")
                          ? "text-yellow-500 fill-yellow-500"
                          : "text-sidebar-text-inactive"
                      }`}
                    />
                  </button>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                      activeSection === "manage-asset-transfer"
                        ? "bg-brand-primary text-white"
                        : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                    }`}
                    onClick={() => setActiveSection("manage-asset-transfer")}
                  >
                    <ArrowUpDown className="h-4 w-4" />
                    Transfer
                  </button>
                  <button
                    onClick={() =>
                      toggleFavorite("manage-asset-transfer", "Transfer")
                    }
                    className="p-1 rounded hover:bg-brand-hover transition-colors"
                  >
                    <Star
                      className={`h-3 w-3 ${
                        favorites.includes("manage-asset-transfer")
                          ? "text-yellow-500 fill-yellow-500"
                          : "text-sidebar-text-inactive"
                      }`}
                    />
                  </button>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                      activeSection === "manage-asset-scrap"
                        ? "bg-brand-primary text-white"
                        : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                    }`}
                    onClick={() => setActiveSection("manage-asset-scrap")}
                  >
                    <Trash2 className="h-4 w-4" />
                    Scrap
                  </button>
                  <button
                    onClick={() =>
                      toggleFavorite("manage-asset-scrap", "Scrap")
                    }
                    className="p-1 rounded hover:bg-brand-hover transition-colors"
                  >
                    <Star
                      className={`h-3 w-3 ${
                        favorites.includes("manage-asset-scrap")
                          ? "text-yellow-500 fill-yellow-500"
                          : "text-sidebar-text-inactive"
                      }`}
                    />
                  </button>
                </div>
              </CollapsibleContent>
            </Collapsible>

            {/* Settings */}
            <Collapsible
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
                {/* Organizational */}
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
                          className={`h-3 w-3 ${
                            favorites.includes("organizational")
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
                        className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                          activeSection === "organization"
                            ? "bg-brand-primary text-white"
                            : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                        }`}
                        onClick={() => setActiveSection("organization")}
                      >
                        <Building2 className="h-4 w-4" />
                        Organization
                      </button>
                      <button
                        onClick={() =>
                          toggleFavorite("organization", "Organization")
                        }
                        className="p-1 rounded hover:bg-brand-hover transition-colors"
                      >
                        <Star
                          className={`h-3 w-3 ${
                            favorites.includes("organization")
                              ? "text-yellow-500 fill-yellow-500"
                              : "text-sidebar-text-inactive"
                          }`}
                        />
                      </button>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                          activeSection === "roles-permissions"
                            ? "bg-brand-primary text-white"
                            : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                        }`}
                        onClick={() => setActiveSection("roles-permissions")}
                      >
                        <Shield className="h-4 w-4" />
                        Role & Permission
                      </button>
                      <button
                        onClick={() =>
                          toggleFavorite(
                            "roles-permissions",
                            "Role & Permission"
                          )
                        }
                        className="p-1 rounded hover:bg-brand-hover transition-colors"
                      >
                        <Star
                          className={`h-3 w-3 ${
                            favorites.includes("roles-permissions")
                              ? "text-yellow-500 fill-yellow-500"
                              : "text-sidebar-text-inactive"
                          }`}
                        />
                      </button>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                          activeSection === "users"
                            ? "bg-brand-primary text-white"
                            : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                        }`}
                        onClick={() => setActiveSection("users")}
                      >
                        <Users className="h-4 w-4" />
                        User
                      </button>
                      <button
                        onClick={() => toggleFavorite("users", "User")}
                        className="p-1 rounded hover:bg-brand-hover transition-colors"
                      >
                        <Star
                          className={`h-3 w-3 ${
                            favorites.includes("users")
                              ? "text-yellow-500 fill-yellow-500"
                              : "text-sidebar-text-inactive"
                          }`}
                        />
                      </button>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                          activeSection === "branch"
                            ? "bg-brand-primary text-white"
                            : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                        }`}
                        onClick={() => setActiveSection("branch")}
                      >
                        <MapPin className="h-4 w-4" />
                        Location
                      </button>
                      <button
                        onClick={() => toggleFavorite("branch", "Location")}
                        className="p-1 rounded hover:bg-brand-hover transition-colors"
                      >
                        <Star
                          className={`h-3 w-3 ${
                            favorites.includes("branch")
                              ? "text-yellow-500 fill-yellow-500"
                              : "text-sidebar-text-inactive"
                          }`}
                        />
                      </button>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                          activeSection === "vendors"
                            ? "bg-brand-primary text-white"
                            : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                        }`}
                        onClick={() => setActiveSection("vendors")}
                      >
                        <ShoppingBag className="h-4 w-4" />
                        Vendor
                      </button>
                      <button
                        onClick={() => toggleFavorite("vendors", "Vendor")}
                        className="p-1 rounded hover:bg-brand-hover transition-colors"
                      >
                        <Star
                          className={`h-3 w-3 ${
                            favorites.includes("vendors")
                              ? "text-yellow-500 fill-yellow-500"
                              : "text-sidebar-text-inactive"
                          }`}
                        />
                      </button>
                    </div>
                  </CollapsibleContent>
                </Collapsible>

                {/* Asset Settings */}
                <Collapsible
                  open={expandedAssetSettings}
                  onOpenChange={setExpandedAssetSettings}
                >
                  <CollapsibleTrigger asChild>
                    <div className="flex items-center gap-1">
                      <div className="flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary transition-colors cursor-pointer">
                        <Package className="h-4 w-4" />
                        Asset
                        {expandedAssetSettings ? (
                          <ChevronDown className="h-4 w-4 ml-auto" />
                        ) : (
                          <ChevronRight className="h-4 w-4 ml-auto" />
                        )}
                      </div>
                      <span
                        onClick={() =>
                          toggleFavorite("asset-settings", "Asset")
                        }
                        className="p-1 rounded hover:bg-brand-hover transition-colors cursor-pointer"
                      >
                        <Star
                          className={`h-3 w-3 ${
                            favorites.includes("asset-settings")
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
                        className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                          activeSection === "categories"
                            ? "bg-brand-primary text-white"
                            : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                        }`}
                        onClick={() => setActiveSection("categories")}
                      >
                        <Layers className="h-4 w-4" />
                        Categories
                      </button>
                      <button
                        onClick={() =>
                          toggleFavorite("categories", "Categories")
                        }
                        className="p-1 rounded hover:bg-brand-hover transition-colors"
                      >
                        <Star
                          className={`h-3 w-3 ${
                            favorites.includes("categories")
                              ? "text-yellow-500 fill-yellow-500"
                              : "text-sidebar-text-inactive"
                          }`}
                        />
                      </button>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                          activeSection === "subcategories"
                            ? "bg-brand-primary text-white"
                            : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                        }`}
                        onClick={() => setActiveSection("subcategories")}
                      >
                        <Grid className="h-4 w-4" />
                        Sub Categories
                      </button>
                      <button
                        onClick={() =>
                          toggleFavorite("subcategories", "Sub Categories")
                        }
                        className="p-1 rounded hover:bg-brand-hover transition-colors"
                      >
                        <Star
                          className={`h-3 w-3 ${
                            favorites.includes("subcategories")
                              ? "text-yellow-500 fill-yellow-500"
                              : "text-sidebar-text-inactive"
                          }`}
                        />
                      </button>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                          activeSection === "items"
                            ? "bg-brand-primary text-white"
                            : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                        }`}
                        onClick={() => setActiveSection("items")}
                      >
                        <List className="h-4 w-4" />
                        Items
                      </button>
                      <button
                        onClick={() => toggleFavorite("items", "Items")}
                        className="p-1 rounded hover:bg-brand-hover transition-colors"
                      >
                        <Star
                          className={`h-3 w-3 ${
                            favorites.includes("items")
                              ? "text-yellow-500 fill-yellow-500"
                              : "text-sidebar-text-inactive"
                          }`}
                        />
                      </button>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                          activeSection === "fields"
                            ? "bg-brand-primary text-white"
                            : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                        }`}
                        onClick={() => setActiveSection("fields")}
                      >
                        <FileText className="h-4 w-4" />
                        Fields
                      </button>
                      <button
                        onClick={() => toggleFavorite("fields", "Fields")}
                        className="p-1 rounded hover:bg-brand-hover transition-colors"
                      >
                        <Star
                          className={`h-3 w-3 ${
                            favorites.includes("fields")
                              ? "text-yellow-500 fill-yellow-500"
                              : "text-sidebar-text-inactive"
                          }`}
                        />
                      </button>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                          activeSection === "status"
                            ? "bg-brand-primary text-white"
                            : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                        }`}
                        onClick={() => setActiveSection("status")}
                      >
                        <Tags className="h-4 w-4" />
                        Status
                      </button>
                      <button
                        onClick={() => toggleFavorite("status", "Status")}
                        className="p-1 rounded hover:bg-brand-hover transition-colors"
                      >
                        <Star
                          className={`h-3 w-3 ${
                            favorites.includes("status")
                              ? "text-yellow-500 fill-yellow-500"
                              : "text-sidebar-text-inactive"
                          }`}
                        />
                      </button>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                          activeSection === "working-status"
                            ? "bg-brand-primary text-white"
                            : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                        }`}
                        onClick={() => setActiveSection("working-status")}
                      >
                        <Activity className="h-4 w-4" />
                        Working Status
                      </button>
                      <button
                        onClick={() =>
                          toggleFavorite("working-status", "Working Status")
                        }
                        className="p-1 rounded hover:bg-brand-hover transition-colors"
                      >
                        <Star
                          className={`h-3 w-3 ${
                            favorites.includes("working-status")
                              ? "text-yellow-500 fill-yellow-500"
                              : "text-sidebar-text-inactive"
                          }`}
                        />
                      </button>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        className={`flex-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                          activeSection === "ownership-status"
                            ? "bg-brand-primary text-white"
                            : "text-sidebar-text-inactive hover:bg-brand-hover hover:text-text-primary"
                        }`}
                        onClick={() => setActiveSection("ownership-status")}
                      >
                        <CheckCircle className="h-4 w-4" />
                        Ownership Status
                      </button>
                      <button
                        onClick={() =>
                          toggleFavorite("ownership-status", "Ownership Status")
                        }
                        className="p-1 rounded hover:bg-brand-hover transition-colors"
                      >
                        <Star
                          className={`h-3 w-3 ${
                            favorites.includes("ownership-status")
                              ? "text-yellow-500 fill-yellow-500"
                              : "text-sidebar-text-inactive"
                          }`}
                        />
                      </button>
                    </div>
                  </CollapsibleContent>
                </Collapsible>
              </CollapsibleContent>
            </Collapsible>
          </nav>

          {/* User section */}
          <div className="p-4 border-t border-border-divider">
            <div
              className="flex items-center gap-3 mb-3 p-2 rounded-lg hover:bg-sidebar-accent/10 cursor-pointer transition-colors duration-200"
              onClick={onOpenUserProfile}
            >
              <div className="w-8 h-8 bg-brand-primary rounded-full flex items-center justify-center">
                <span className="text-xs font-medium text-white">JD</span>
              </div>
              <div>
                <p className="text-sm font-medium text-sidebar-text-active">
                  John Doe
                </p>
                <p className="text-xs text-sidebar-text-inactive">
                  Administrator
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

      {/* Main Content */}
      <div className="ml-64 flex flex-col min-h-screen">
        {/* Dashboard Content */}
        <main className="flex-1 p-6">{renderMainContent()}</main>
      </div>

      {/* All Dialogs */}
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

      {/* Add Vendor Dialog */}
      <VendorForm
        isOpen={showAddVendorDialog}
        onClose={() => setShowAddVendorDialog(false)}
        onSubmit={(vendorData) => {
          console.log("Adding vendor:", vendorData);
          // In a real app, this would make an API call to save the vendor
          setShowAddVendorDialog(false);
        }}
        mode="create"
      />

      {/* Add Branch Dialog */}
      <Dialog open={showAddBranchDialog} onOpenChange={setShowAddBranchDialog}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Building2 className="h-5 w-5" />
              Add New Branch
            </DialogTitle>
            <DialogDescription>
              Create a new branch location with complete contact and address
              information.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6">
            {/* Branch Information Section */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-gray-200">
                <Building2 className="h-4 w-4 text-blue-600" />
                <h3 className="font-medium text-gray-900">
                  Branch Information
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="branchName" className="text-sm font-medium">
                    Branch Name *
                  </Label>
                  <Input
                    id="branchName"
                    value={branchFormData.branchName}
                    onChange={(e) =>
                      setBranchFormData((prev) => ({
                        ...prev,
                        branchName: e.target.value,
                      }))
                    }
                    placeholder="Enter branch name"
                    className="h-10"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="gstinNumber" className="text-sm font-medium">
                    GSTIN Number *
                  </Label>
                  <Input
                    id="gstinNumber"
                    value={branchFormData.gstinNumber}
                    onChange={(e) =>
                      setBranchFormData((prev) => ({
                        ...prev,
                        gstinNumber: e.target.value,
                      }))
                    }
                    placeholder="Enter GSTIN number"
                    className="h-10"
                  />
                </div>
              </div>
            </div>

            {/* Contact Information Section */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-gray-200">
                <Phone className="h-4 w-4 text-green-600" />
                <h3 className="font-medium text-gray-900">
                  Contact Information
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label
                    htmlFor="contactNumber"
                    className="text-sm font-medium"
                  >
                    Contact Number *
                  </Label>
                  <PhoneNumberInput
                    value={branchFormData.contactNumber}
                    onChange={(value) =>
                      setBranchFormData((prev) => ({
                        ...prev,
                        contactNumber: value,
                      }))
                    }
                    placeholder="Enter contact number"
                    className="h-10"
                    defaultCountry="US"
                  />
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="alternativeContactNumber"
                    className="text-sm font-medium"
                  >
                    Alternative Contact Number
                  </Label>
                  <PhoneNumberInput
                    value={branchFormData.alternativeContactNumber || ""}
                    onChange={(value) =>
                      setBranchFormData((prev) => ({
                        ...prev,
                        alternativeContactNumber: value,
                      }))
                    }
                    placeholder="Enter alternative number"
                    className="h-10"
                    defaultCountry="US"
                  />
                </div>

                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="email" className="text-sm font-medium">
                    Email Address *
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={branchFormData.email}
                    onChange={(e) =>
                      setBranchFormData((prev) => ({
                        ...prev,
                        email: e.target.value,
                      }))
                    }
                    placeholder="branch@norbik.com"
                    className="h-10"
                  />
                </div>
              </div>
            </div>

            {/* Primary Contact Mode Section */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-gray-200">
                <User className="h-4 w-4 text-purple-600" />
                <h3 className="font-medium text-gray-900">
                  Primary Contact Mode
                </h3>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-sm font-medium">
                    Select Contact Mode *
                  </Label>
                  <Select
                    value={branchFormData.primaryContactMode}
                    onValueChange={(value: "existing" | "new") =>
                      setBranchFormData((prev) => ({
                        ...prev,
                        primaryContactMode: value,
                        primaryContact: {}, // Reset primary contact when mode changes
                      }))
                    }
                  >
                    <SelectTrigger className="h-10">
                      <SelectValue placeholder="Select contact mode" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="existing">Existing User</SelectItem>
                      <SelectItem value="new">Create New User</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {branchFormData.primaryContactMode === "existing" && (
                  <div className="space-y-2">
                    <Label className="text-sm font-medium">
                      Select Existing User *
                    </Label>
                    <Select
                      value={branchFormData.primaryContact?.userId || ""}
                      onValueChange={(value) => {
                        const selectedUser = mockUsers.find(
                          (user) => user.id === value
                        );
                        setBranchFormData((prev) => ({
                          ...prev,
                          primaryContact: {
                            userId: value,
                            name: selectedUser?.name || "",
                            email: selectedUser?.email || "",
                            phone: selectedUser?.phone || "",
                          },
                        }));
                      }}
                    >
                      <SelectTrigger className="h-10">
                        <SelectValue placeholder="Select user" />
                      </SelectTrigger>
                      <SelectContent>
                        {mockUsers
                          .filter((user) => user.status === "Active")
                          .map((user) => (
                            <SelectItem key={user.id} value={user.id}>
                              <div className="flex items-center gap-2">
                                <span>{user.name}</span>
                                <span className="text-xs text-gray-500">
                                  ({user.email})
                                </span>
                              </div>
                            </SelectItem>
                          ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}

                {branchFormData.primaryContactMode === "new" && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label
                        htmlFor="newContactName"
                        className="text-sm font-medium"
                      >
                        Contact Name *
                      </Label>
                      <Input
                        id="newContactName"
                        value={branchFormData.primaryContact?.name || ""}
                        onChange={(e) =>
                          setBranchFormData((prev) => ({
                            ...prev,
                            primaryContact: {
                              ...prev.primaryContact,
                              name: e.target.value,
                            },
                          }))
                        }
                        placeholder="Enter contact name"
                        className="h-10"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label
                        htmlFor="newContactEmail"
                        className="text-sm font-medium"
                      >
                        Contact Email *
                      </Label>
                      <Input
                        id="newContactEmail"
                        type="email"
                        value={branchFormData.primaryContact?.email || ""}
                        onChange={(e) =>
                          setBranchFormData((prev) => ({
                            ...prev,
                            primaryContact: {
                              ...prev.primaryContact,
                              email: e.target.value,
                            },
                          }))
                        }
                        placeholder="contact@norbik.com"
                        className="h-10"
                      />
                    </div>

                    <div className="space-y-2 md:col-span-2">
                      <Label
                        htmlFor="newContactPhone"
                        className="text-sm font-medium"
                      >
                        Contact Phone *
                      </Label>
                      <PhoneNumberInput
                        value={branchFormData.primaryContact?.phone || ""}
                        onChange={(value) =>
                          setBranchFormData((prev) => ({
                            ...prev,
                            primaryContact: {
                              ...prev.primaryContact,
                              phone: value,
                            },
                          }))
                        }
                        placeholder="Enter contact phone"
                        className="h-10"
                        defaultCountry="US"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Address Information Section */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-gray-200">
                <MapPin className="h-4 w-4 text-orange-600" />
                <h3 className="font-medium text-gray-900">
                  Address Information
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="street" className="text-sm font-medium">
                    Street Address *
                  </Label>
                  <Input
                    id="street"
                    value={branchFormData.address?.street || ""}
                    onChange={(e) =>
                      setBranchFormData((prev) => ({
                        ...prev,
                        address: {
                          ...prev.address,
                          street: e.target.value,
                        },
                      }))
                    }
                    placeholder="Enter street address"
                    className="h-10"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="landmark" className="text-sm font-medium">
                    Landmark
                  </Label>
                  <Input
                    id="landmark"
                    value={branchFormData.address?.landmark || ""}
                    onChange={(e) =>
                      setBranchFormData((prev) => ({
                        ...prev,
                        address: {
                          ...prev.address,
                          landmark: e.target.value,
                        },
                      }))
                    }
                    placeholder="Near landmark (optional)"
                    className="h-10"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="city" className="text-sm font-medium">
                    City *
                  </Label>
                  <Input
                    id="city"
                    value={branchFormData.address?.city || ""}
                    onChange={(e) =>
                      setBranchFormData((prev) => ({
                        ...prev,
                        address: {
                          ...prev.address,
                          city: e.target.value,
                        },
                      }))
                    }
                    placeholder="Enter city"
                    className="h-10"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="state" className="text-sm font-medium">
                    State *
                  </Label>
                  <Select
                    value={branchFormData.address?.state || ""}
                    onValueChange={(value) =>
                      setBranchFormData((prev) => ({
                        ...prev,
                        address: {
                          ...prev.address,
                          state: value,
                        },
                      }))
                    }
                  >
                    <SelectTrigger className="h-10">
                      <SelectValue placeholder="Select state" />
                    </SelectTrigger>
                    <SelectContent>
                      {US_STATES.map((state) => (
                        <SelectItem key={state} value={state}>
                          {state}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="postalCode" className="text-sm font-medium">
                    Postal/Zip Code *
                  </Label>
                  <Input
                    id="postalCode"
                    value={branchFormData.address?.postalCode || ""}
                    onChange={(e) =>
                      setBranchFormData((prev) => ({
                        ...prev,
                        address: {
                          ...prev.address,
                          postalCode: e.target.value,
                        },
                      }))
                    }
                    placeholder="Enter postal code"
                    className="h-10"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="country" className="text-sm font-medium">
                    Country *
                  </Label>
                  <Select
                    value={branchFormData.address?.country || ""}
                    onValueChange={(value) =>
                      setBranchFormData((prev) => ({
                        ...prev,
                        address: {
                          ...prev.address,
                          country: value,
                        },
                      }))
                    }
                  >
                    <SelectTrigger className="h-10">
                      <SelectValue placeholder="Select country" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="United States">
                        United States
                      </SelectItem>
                      <SelectItem value="Canada">Canada</SelectItem>
                      <SelectItem value="United Kingdom">
                        United Kingdom
                      </SelectItem>
                      <SelectItem value="Australia">Australia</SelectItem>
                      <SelectItem value="India">India</SelectItem>
                      <SelectItem value="Other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </div>

          <DialogFooter className="mt-6 pt-4 border-t border-gray-200">
            <Button
              variant="outline"
              onClick={() => setShowAddBranchDialog(false)}
            >
              Cancel
            </Button>
            <Button
              onClick={handleSaveBranch}
              disabled={
                !branchFormData.branchName ||
                !branchFormData.contactNumber ||
                !branchFormData.email ||
                !branchFormData.gstinNumber ||
                !branchFormData.primaryContactMode ||
                !branchFormData.address?.street ||
                !branchFormData.address?.city ||
                !branchFormData.address?.state ||
                !branchFormData.address?.postalCode ||
                !branchFormData.address?.country ||
                (branchFormData.primaryContactMode === "existing" &&
                  !branchFormData.primaryContact?.userId) ||
                (branchFormData.primaryContactMode === "new" &&
                  (!branchFormData.primaryContact?.name ||
                    !branchFormData.primaryContact?.email ||
                    !branchFormData.primaryContact?.phone))
              }
              className="bg-blue-600 hover:bg-blue-700"
            >
              <Building2 className="h-4 w-4 mr-2" />
              Add Branch
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

    

      {/* View Vendor Details Dialog */}
      <Dialog
        open={showVendorDetailsDialog}
        onOpenChange={setShowVendorDetailsDialog}
      >
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Eye className="h-5 w-5 text-blue-600" />
              Vendor Details
            </DialogTitle>
            <DialogDescription>
              Complete information about the selected vendor.
            </DialogDescription>
          </DialogHeader>

          {selectedVendor && (
            <div className="space-y-6">
              {/* Organization Information */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-gray-200">
                  <Building2 className="h-4 w-4 text-blue-600" />
                  <h3 className="font-medium text-gray-900">
                    Organization Information
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-gray-700">
                      Vendor ID
                    </Label>
                    <div className="p-2 bg-gray-50 rounded border">
                      <span className="font-mono text-sm">
                        {selectedVendor.id}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-gray-700">
                      Organization Name
                    </Label>
                    <div className="p-2 bg-gray-50 rounded border">
                      <span className="text-sm">
                        {selectedVendor.organizationName}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-gray-700">
                      GST Number
                    </Label>
                    <div className="p-2 bg-gray-50 rounded border">
                      <span className="text-sm">{selectedVendor.gstNo}</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-gray-700">
                      Status
                    </Label>
                    <div className="p-2 bg-gray-50 rounded border">
                      <Badge
                        variant={
                          selectedVendor.status === "Active"
                            ? "default"
                            : "secondary"
                        }
                        className={
                          selectedVendor.status === "Active"
                            ? "bg-green-100 text-green-800"
                            : "bg-gray-100 text-gray-800"
                        }
                      >
                        {selectedVendor.status}
                      </Badge>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Information */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-gray-200">
                  <User className="h-4 w-4 text-green-600" />
                  <h3 className="font-medium text-gray-900">
                    Contact Information
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-gray-700">
                      Primary Contact
                    </Label>
                    <div className="p-2 bg-gray-50 rounded border">
                      <span className="text-sm">
                        {selectedVendor.primaryContact}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-gray-700">
                      Email Address
                    </Label>
                    <div className="p-2 bg-gray-50 rounded border">
                      <span className="text-sm">{selectedVendor.email}</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-gray-700">
                      Phone Number
                    </Label>
                    <div className="p-2 bg-gray-50 rounded border">
                      <span className="text-sm">{selectedVendor.phone}</span>
                    </div>
                  </div>

                  {selectedVendor.alternativePhone && (
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        Alternative Phone
                      </Label>
                      <div className="p-2 bg-gray-50 rounded border">
                        <span className="text-sm">
                          {selectedVendor.alternativePhone}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Address Information */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-gray-200">
                  <MapPin className="h-4 w-4 text-purple-600" />
                  <h3 className="font-medium text-gray-900">
                    Address Information
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2 md:col-span-2">
                    <Label className="text-sm font-medium text-gray-700">
                      Street Address
                    </Label>
                    <div className="p-2 bg-gray-50 rounded border">
                      <span className="text-sm">
                        {selectedVendor.address.street}
                      </span>
                    </div>
                  </div>

                  {selectedVendor.address.landmark && (
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        Landmark
                      </Label>
                      <div className="p-2 bg-gray-50 rounded border">
                        <span className="text-sm">
                          {selectedVendor.address.landmark}
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-gray-700">
                      City
                    </Label>
                    <div className="p-2 bg-gray-50 rounded border">
                      <span className="text-sm">
                        {selectedVendor.address.city}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-gray-700">
                      State
                    </Label>
                    <div className="p-2 bg-gray-50 rounded border">
                      <span className="text-sm">
                        {selectedVendor.address.state}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-gray-700">
                      Postal Code
                    </Label>
                    <div className="p-2 bg-gray-50 rounded border">
                      <span className="text-sm">
                        {selectedVendor.address.postalCode}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-gray-700">
                      Country
                    </Label>
                    <div className="p-2 bg-gray-50 rounded border">
                      <span className="text-sm">
                        {selectedVendor.address.country}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Additional Information */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-gray-200">
                  <Calendar className="h-4 w-4 text-orange-600" />
                  <h3 className="font-medium text-gray-900">
                    Additional Information
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-gray-700">
                      Created Date
                    </Label>
                    <div className="p-2 bg-gray-50 rounded border">
                      <span className="text-sm">
                        {selectedVendor.createdAt}
                      </span>
                    </div>
                  </div>

                  {selectedVendor.contractValue && (
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        Contract Value
                      </Label>
                      <div className="p-2 bg-gray-50 rounded border">
                        <span className="text-sm">
                          ${selectedVendor.contractValue.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  )}

                  {selectedVendor.lastOrderDate && (
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        Last Order Date
                      </Label>
                      <div className="p-2 bg-gray-50 rounded border">
                        <span className="text-sm">
                          {selectedVendor.lastOrderDate}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          <DialogFooter className="mt-6 pt-4 border-t border-gray-200">
            <Button
              variant="outline"
              onClick={() => setShowVendorDetailsDialog(false)}
            >
              Close
            </Button>
            <Button
              onClick={() => {
                setShowVendorDetailsDialog(false);
                if (selectedVendor) {
                  handleEditVendor(selectedVendor);
                }
              }}
              className="bg-blue-600 hover:bg-blue-700"
            >
              <Edit className="h-4 w-4 mr-2" />
              Edit Vendor
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Vendor Dialog */}
      <Dialog
        open={showEditVendorDialog}
        onOpenChange={setShowEditVendorDialog}
      >
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Edit className="h-5 w-5 text-blue-600" />
              Edit Vendor
            </DialogTitle>
            <DialogDescription>
              Update vendor information and contact details.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6">
            {/* Organization Information Section */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-gray-200">
                <Building2 className="h-4 w-4 text-blue-600" />
                <h3 className="font-medium text-gray-900">
                  Organization Information
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2 md:col-span-2">
                  <Label
                    htmlFor="editOrganizationName"
                    className="text-sm font-medium"
                  >
                    Vendor Organization Name *
                  </Label>
                  <Input
                    id="editOrganizationName"
                    value={vendorFormData.organizationName}
                    onChange={(e) =>
                      setVendorFormData((prev) => ({
                        ...prev,
                        organizationName: e.target.value,
                      }))
                    }
                    placeholder="Enter vendor organization name"
                    className="h-10 border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="editGstNo" className="text-sm font-medium">
                    GST Number *
                  </Label>
                  <Input
                    id="editGstNo"
                    value={vendorFormData.gstNo}
                    onChange={(e) =>
                      setVendorFormData((prev) => ({
                        ...prev,
                        gstNo: e.target.value,
                      }))
                    }
                    placeholder="Enter GST number"
                    className="h-10 border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                </div>
              </div>
            </div>

            {/* Primary Contact Person Section */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-gray-200">
                <User className="h-4 w-4 text-green-600" />
                <h3 className="font-medium text-gray-900">
                  Primary Contact Person
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label
                    htmlFor="editPrimaryContact"
                    className="text-sm font-medium"
                  >
                    Contact Person Name *
                  </Label>
                  <Input
                    id="editPrimaryContact"
                    value={vendorFormData.primaryContact}
                    onChange={(e) =>
                      setVendorFormData((prev) => ({
                        ...prev,
                        primaryContact: e.target.value,
                      }))
                    }
                    placeholder="Enter contact person name"
                    className="h-10 border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="editEmail" className="text-sm font-medium">
                    Email Address *
                  </Label>
                  <Input
                    id="editEmail"
                    type="email"
                    value={vendorFormData.email}
                    onChange={(e) =>
                      setVendorFormData((prev) => ({
                        ...prev,
                        email: e.target.value,
                      }))
                    }
                    placeholder="contact@vendor.com"
                    className="h-10 border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="editPhone" className="text-sm font-medium">
                    Phone Number *
                  </Label>
                  <PhoneNumberInput
                    value={vendorFormData.phone}
                    onChange={(value) =>
                      setVendorFormData((prev) => ({
                        ...prev,
                        phone: value,
                      }))
                    }
                    placeholder="Enter phone number"
                    className="h-10 border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    defaultCountry="US"
                  />
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="editAlternativePhone"
                    className="text-sm font-medium"
                  >
                    Alternative Contact Number
                  </Label>
                  <PhoneNumberInput
                    value={vendorFormData.alternativePhone}
                    onChange={(value) =>
                      setVendorFormData((prev) => ({
                        ...prev,
                        alternativePhone: value,
                      }))
                    }
                    placeholder="Enter alternative number"
                    className="h-10 border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    defaultCountry="US"
                  />
                </div>
              </div>
            </div>

            {/* Address Information Section */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-gray-200">
                <MapPin className="h-4 w-4 text-purple-600" />
                <h3 className="font-medium text-gray-900">
                  Address Information
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="editStreet" className="text-sm font-medium">
                    Street Address *
                  </Label>
                  <Input
                    id="editStreet"
                    value={vendorFormData.address.street}
                    onChange={(e) =>
                      setVendorFormData((prev) => ({
                        ...prev,
                        address: {
                          ...prev.address,
                          street: e.target.value,
                        },
                      }))
                    }
                    placeholder="Enter street address"
                    className="h-10 border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="editLandmark" className="text-sm font-medium">
                    Landmark
                  </Label>
                  <Input
                    id="editLandmark"
                    value={vendorFormData.address.landmark}
                    onChange={(e) =>
                      setVendorFormData((prev) => ({
                        ...prev,
                        address: {
                          ...prev.address,
                          landmark: e.target.value,
                        },
                      }))
                    }
                    placeholder="Near landmark (optional)"
                    className="h-10 border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="editCity" className="text-sm font-medium">
                    City *
                  </Label>
                  <Input
                    id="editCity"
                    value={vendorFormData.address.city}
                    onChange={(e) =>
                      setVendorFormData((prev) => ({
                        ...prev,
                        address: {
                          ...prev.address,
                          city: e.target.value,
                        },
                      }))
                    }
                    placeholder="Enter city"
                    className="h-10 border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="editState" className="text-sm font-medium">
                    State *
                  </Label>
                  <Select
                    value={vendorFormData.address.state}
                    onValueChange={(value) =>
                      setVendorFormData((prev) => ({
                        ...prev,
                        address: {
                          ...prev.address,
                          state: value,
                        },
                      }))
                    }
                  >
                    <SelectTrigger className="h-10 border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500">
                      <SelectValue placeholder="Select state" />
                    </SelectTrigger>
                    <SelectContent>
                      {US_STATES.map((state) => (
                        <SelectItem key={state} value={state}>
                          {state}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="editPostalCode"
                    className="text-sm font-medium"
                  >
                    Postal/Zip Code *
                  </Label>
                  <Input
                    id="editPostalCode"
                    value={vendorFormData.address.postalCode}
                    onChange={(e) =>
                      setVendorFormData((prev) => ({
                        ...prev,
                        address: {
                          ...prev.address,
                          postalCode: e.target.value,
                        },
                      }))
                    }
                    placeholder="Enter postal code"
                    className="h-10 border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="editCountry" className="text-sm font-medium">
                    Country *
                  </Label>
                  <Select
                    value={vendorFormData.address.country}
                    onValueChange={(value) =>
                      setVendorFormData((prev) => ({
                        ...prev,
                        address: {
                          ...prev.address,
                          country: value,
                        },
                      }))
                    }
                  >
                    <SelectTrigger className="h-10 border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500">
                      <SelectValue placeholder="Select country" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="United States">
                        United States
                      </SelectItem>
                      <SelectItem value="Canada">Canada</SelectItem>
                      <SelectItem value="United Kingdom">
                        United Kingdom
                      </SelectItem>
                      <SelectItem value="Australia">Australia</SelectItem>
                      <SelectItem value="India">India</SelectItem>
                      <SelectItem value="Other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </div>

          <DialogFooter className="mt-6 pt-4 border-t border-gray-200">
            <Button
              variant="outline"
              onClick={() => setShowEditVendorDialog(false)}
              disabled={isSavingVendor}
            >
              Cancel
            </Button>
            <Button
              onClick={handleSaveVendor}
              disabled={
                isSavingVendor ||
                !vendorFormData.organizationName ||
                !vendorFormData.primaryContact ||
                !vendorFormData.email ||
                !vendorFormData.phone ||
                !vendorFormData.gstNo ||
                !vendorFormData.address.street ||
                !vendorFormData.address.city ||
                !vendorFormData.address.state ||
                !vendorFormData.address.postalCode ||
                !vendorFormData.address.country
              }
              className="bg-blue-600 hover:bg-blue-700"
            >
              {isSavingVendor ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                  Updating Vendor...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4 mr-2" />
                  Update Vendor
                </>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Vendor Confirmation Dialog */}
      <AlertDialog
        open={showDeleteVendorDialog}
        onOpenChange={setShowDeleteVendorDialog}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-red-600" />
              Delete Vendor
            </AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this vendor? This action cannot be
              undone.
            </AlertDialogDescription>
          </AlertDialogHeader>

          {selectedVendor && (
            <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-red-900">
                    Vendor ID:
                  </span>
                  <span className="text-sm text-red-800 font-mono">
                    {selectedVendor.id}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-red-900">
                    Organization:
                  </span>
                  <span className="text-sm text-red-800">
                    {selectedVendor.organizationName}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-red-900">
                    Contact:
                  </span>
                  <span className="text-sm text-red-800">
                    {selectedVendor.primaryContact}
                  </span>
                </div>
              </div>
            </div>
          )}

          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setShowDeleteVendorDialog(false)}>
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleConfirmDeleteVendor}
              className="bg-red-600 hover:bg-red-700"
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Delete Vendor
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Add Location Form Dialog */}
      <AddLocationForm
        isOpen={showAddLocationDialog}
        onClose={() => setShowAddLocationDialog(false)}
        onSubmit={handleAddLocation}
      />
    </div>
  );
}
