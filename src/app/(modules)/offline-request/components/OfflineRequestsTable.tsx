"use client";
import { useState, useMemo, useEffect } from "react";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../../(common)/(components)/(models)/table";
import { Badge } from "../../../(common)/(components)/(models)/badge";
import { Button } from "../../../(common)/(components)/(models)/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../../../(common)/(components)/(models)/dropdown-menu";
import {
  Building2,
  Users,
  ShoppingBag,
  MapPin,
  Map,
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
  XCircle
} from "lucide-react";
import { SortableTableHeader, RegularTableHeader } from "@/app/(common)/(components)/(models)/sortable-table-header";
import { Input } from "@/app/(common)/(components)/(models)/input";
import { Checkbox } from "@/app/(common)/(components)/(models)/checkbox";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from "@/app/(common)/(components)/(models)/card";
import { fetchOfflineRequests } from "../API/RequestApi";
import ViewOrderModal from "../Modal/ViewOrderModal";
import CommonPagination from "@/app/(common)/(components)/(models)/common-pagination";
import AddOrderModal from "../Modal/AddOrderModal";
interface OfflineRequestsTableProps {
  data: any[];
  loading: boolean;
  onApprove: (request: any) => void;  // pass full request object
  onReject: (request: any) => void;
  totalPages: number;
  currentPage: number;
  itemsPerPage: number;
  totalItems: number;
  onPageChange: (page: number) => void;
  onItemsPerPageChange: (limit: number) => void;
}

export default function OfflineRequestsTable({
  data,
  loading,
  onApprove,
  onReject,
  totalPages,
  currentPage,
  itemsPerPage,
  totalItems,
  onPageChange,
  onItemsPerPageChange,
}: OfflineRequestsTableProps) {

  const [userSearchTerm, setUserSearchTerm] = useState("");
  const [selectedUsers, setSelectedUsers] = useState<Set<number>>(new Set());
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [selectedSubscriptionId, setSelectedSubscriptionId] = useState<number | null>(null);

  const [openModal, setOpenModal] = useState(false);
  const [modalMode, setModalMode] = useState<"add" | "edit">("add");
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  // Toggle individual row selection
  const handleSelectUser = (id: number, checked: boolean) => {
    setSelectedUsers((prev) => {
      const updated = new Set(prev);
      if (checked) {
        updated.add(id);
      } else {
        updated.delete(id);
      }
      return updated;
    });
  };

  // Toggle "select all" checkbox
  const handleSelectAllUsers = (checked: boolean) => {
    if (checked) {
      setSelectedUsers(new Set(data.map((req) => req.request_id)));
    } else {
      setSelectedUsers(new Set());
    }
  };

  // Determine checkbox state ("all" | "some" | "none")
  const getUserSelectionState = (): "all" | "some" | "none" => {
    if (selectedUsers.size === 0) return "none";
    if (selectedUsers.size === data.length) return "all";
    return "some";
  };


  return (
    <Card>
      <CardHeader>
        <CardTitle>Order Management</CardTitle>
        <CardDescription>
          View and manage orders submitted by users.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex-1 mb-4 w-80">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search..."
              value={userSearchTerm}
              onChange={(e) => setUserSearchTerm(e.target.value)}
              className="pl-10 h-10 border-2 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
            />
          </div>
        </div>
        <div className="border rounded-lg overflow-hidden">

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12">
                  <Checkbox
                    checked={getUserSelectionState() === "all"}
                    indeterminate={getUserSelectionState() === "some"}
                    onCheckedChange={handleSelectAllUsers}
                    aria-label="Select all users"
                  />
                </TableHead>
                <SortableTableHeader sortKey="name">Product</SortableTableHeader>
                <SortableTableHeader sortKey="name">Primary User</SortableTableHeader>
                <SortableTableHeader sortKey="email">Email</SortableTableHeader>
                <SortableTableHeader sortKey="customer_po">Customer PO</SortableTableHeader>
                <SortableTableHeader sortKey="payment_term">Payment Term </SortableTableHeader>
                <SortableTableHeader sortKey="plan">Plan</SortableTableHeader>
                <SortableTableHeader sortKey="amount">Plan Price</SortableTableHeader>

                <SortableTableHeader sortKey="discount">Discount</SortableTableHeader>

                <SortableTableHeader sortKey="amount">Final Price</SortableTableHeader>
                <SortableTableHeader sortKey="amount">Billing Id</SortableTableHeader>
                <SortableTableHeader sortKey="amount">Order Placed By</SortableTableHeader>

                <SortableTableHeader sortKey="status">Status</SortableTableHeader>
                <SortableTableHeader sortKey="status">Payment Status</SortableTableHeader>

                <SortableTableHeader sortKey="requested_at">
                  Requested
                </SortableTableHeader>
                <RegularTableHeader align="right">Actions</RegularTableHeader>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-4">
                    Loading requests...
                  </TableCell>
                </TableRow>
              ) : data.length > 0 ? (
                data.map((req) => (
                  <TableRow key={req.request_id}>
                    <TableCell>
                      <Checkbox
                        checked={selectedUsers.has(req.request_id)}
                        onCheckedChange={(checked) =>
                          handleSelectUser(req.request_id, checked as boolean)
                        }
                        aria-label={`Select ${req.first_name} ${req.last_name}`}
                      />
                    </TableCell>
                    <TableCell>
                      {req.product_name}
                    </TableCell>
                    <TableCell>
                      {req.first_name} {req.last_name}
                    </TableCell>
                    <TableCell>{req.email}</TableCell>
                    <TableCell>{req.customer_po}</TableCell>
                    <TableCell>{req.payment_term}</TableCell>
                    <TableCell>{req.plan_name}</TableCell>
                    <TableCell>{req.amount}</TableCell>
                    <TableCell>{req.discount}</TableCell>
                    <TableCell>{req.final_amount}</TableCell>


                    <TableCell>{req.billing_id}</TableCell>
                   <TableCell>
                      {req.order_placed_by}
                    </TableCell>
                 <TableCell>
                      <Badge
                        variant={
                          req.request_status === "pending"
                            ? "secondary"
                            : req.request_status === "approved"
                              ? "success"
                              : "destructive"
                        }
                      >
                        {req.request_status.charAt(0).toUpperCase() + req.request_status.slice(1)}
                      </Badge>
                    </TableCell>

                  <TableCell>
                    <Badge
                      variant={
                        req.status === "pending"
                          ? "secondary"
                          : req.status === "approved"
                            ? "success"
                            : "destructive"
                      }
                    >
                      {req.status.charAt(0).toUpperCase() + req.status.slice(1)}
                    </Badge>
                  </TableCell>


                    <TableCell>
                      {new Date(req.requested_at).toLocaleDateString("en-GB")}
                    </TableCell>
                    <TableCell className="text-right">
                      {req.status === "pending" && (
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuItem
                              onClick={() => {
                                setSelectedOrder(req);    // set the order to edit
                                setModalMode("edit");      // switch modal to edit mode
                                setOpenModal(true); 
                              }}
                            >
                              <Edit className="h-4 w-4 mr-2" /> Edit
                            </DropdownMenuItem>

                            <DropdownMenuItem
                               onClick={() => {
                                setSelectedSubscriptionId(req.subscription_id);
                                setViewModalOpen(true);
                              }}
                            >
                              <Eye className="h-4 w-4 mr-2" />
                              View
                            </DropdownMenuItem>
                            {/* <DropdownMenuItem
                              onClick={() => onApprove(req)}
                            >
                              <CheckCircle className="h-4 w-4 mr-2 text-green-600" />
                              Approve
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() => onReject(req)}
                            >
                              <XCircle className="h-4 w-4 mr-2 text-red-600" />
                              Reject
                            </DropdownMenuItem> */}
                              {req.request_status === "pending" && (
                                <>
                                  <DropdownMenuItem onClick={() => onApprove(req)}>
                                    <CheckCircle className="h-4 w-4 mr-2 text-green-600" />
                                    Approve
                                  </DropdownMenuItem>
                                  <DropdownMenuItem onClick={() => onReject(req)}>
                                    <XCircle className="h-4 w-4 mr-2 text-red-600" />
                                    Reject
                                  </DropdownMenuItem>
                                </>
                              )}

                              {req.request_status === "approved" && (
                                <DropdownMenuItem disabled>
                                  <CheckCircle className="h-4 w-4 mr-2 text-green-600" />
                                  Already Approved
                                </DropdownMenuItem>
                              )}

                              {req.request_status === "rejected" && (
                                <DropdownMenuItem disabled>
                                  <XCircle className="h-4 w-4 mr-2 text-red-600" />
                                  Rejected
                                </DropdownMenuItem>
                              )}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      )}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-4">
                    No requests found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
        {selectedSubscriptionId && (
          <ViewOrderModal
            open={viewModalOpen}
            onOpenChange={setViewModalOpen}
            subscriptionId={selectedSubscriptionId}
          />
        )}
        <AddOrderModal
          open={openModal}
          subscriptionId={selectedOrder?.subscription_id}
          mode={modalMode}          // "add" or "edit"
          onClose={() => {
            setOpenModal(false);
            setSelectedOrder(null); // reset on close
          }}
          onSuccess={() => {
            setOpenModal(false);
            setSelectedOrder(null);
            // loadRequests();         // reload table after save
          }}
        />

      </CardContent>
      <CardFooter>
          <CommonPagination
            currentPage={currentPage}
            totalPages={totalPages}
            itemsPerPage={itemsPerPage}
            totalItems={totalItems}
            onPageChange={onPageChange}
            onItemsPerPageChange={onItemsPerPageChange}
          />
        </CardFooter>
    </Card>
  );
}