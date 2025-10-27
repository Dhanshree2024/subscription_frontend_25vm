"use client";
import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/app/(common)/(components)/(models)/card";
import { Badge } from "@/app/(common)/(components)/(models)/badge";
import { Button } from "@/app/(common)/(components)/(models)/button";
import { Input } from "@/app/(common)/(components)/(models)/input";
import { Label } from "@/app/(common)/(components)/(models)/label";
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/app/(common)/(components)/(models)/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/app/(common)/(components)/(models)/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/app/(common)/(components)/(models)/alert-dialog";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/app/(common)/(components)/(models)/tooltip";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/app/(common)/(components)/(models)/tabs";
import {
  Settings,
  Plus,
  Edit,
  Trash2,
  MoreVertical,
  AlertTriangle,
  Save,
  Search,
  Activity,
  XCircle,
  Clock,
  User,
  List,
  Info,
  Building2, CheckCircle, ClipboardList, Layers 
} from "lucide-react";
import { toast } from "sonner";
import { useSorting } from "../../hooks/userSorting";
import { SortableTableHeader} from "../../(common)/sortable-table-header";
import { RegularTableHeader } from "@/app/(common)/(components)/(models)/sortable-table-header";
import  Features  from "../pricing/components/features";
import Plans from "../pricing/components/plan";
import Mapping from "../pricing/components/mapping";

export  default function ItemMasterPage() {
  const [activeTab, setActiveTab] = useState<"asset-status" | "conditions" | "ownership">("conditions");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState<"All" | "Active" | "Inactive">("All");
  const [filterExpenditureType, setFilterExpenditureType] = useState<"All" | "Capex" | "Opex">("All");

  return (
    <div className="p-6 space-y-6">
      <div className="border-b border-border-divider pb-4">
        <h2 className="text-2xl font-semibold text-text-primary">Setting</h2>
        <p className="text-text-secondary mt-1">
          Manage feature, plan and their mapping.
        </p>
      </div>

      <div className="flex gap-2 border-b border-border-divider">
        <Button
          variant={activeTab === "conditions" ? "default" : "ghost"}
          onClick={() => setActiveTab("conditions")}
          className="rounded-b-none"
        >
          <ClipboardList className="h-4 w-4 mr-2" />
          Plans
        </Button>
        <Button
          variant={activeTab === "asset-status" ? "default" : "ghost"}
          onClick={() => setActiveTab("asset-status")}
          className="rounded-b-none"
        >
          <CheckCircle className="h-4 w-4 mr-2" />
          Features
        </Button>

        <Button
          variant={activeTab === "ownership" ? "default" : "ghost"}
          onClick={() => setActiveTab("ownership")}
          className="rounded-b-none"
        >
          <Layers className="h-4 w-4 mr-2" />
          Plan & Features Mapping
        </Button>
      
      </div>

      {activeTab === "asset-status" && <Features />}
      {activeTab === "conditions" && <Plans />}
      {activeTab === "ownership" && <Mapping />}

    </div>
  );
}