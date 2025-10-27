"use client";

import { useState, useEffect } from "react";
import { Button } from "@/app/(common)/(components)/(models)/button";
import { Card, CardContent, CardFooter } from "@/app/(common)/(components)/(models)/card";
import { Input } from "@/app/(common)/(components)/(models)/input";
import { Badge } from "@/app/(common)/(components)/(models)/badge";
import { Search, Plus, MoreVertical, Edit, Trash2 } from "lucide-react";
import {
  Table,
  TableHeader,
  TableRow,
  TableCell,
  TableBody,
} from "@/app/(common)/(components)/(models)/table";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/app/(common)/(components)/(models)/dropdown-menu";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/app/(common)/(components)/(models)/select";

import { SortableTableHeader, RegularTableHeader } from "@/app/(common)/(components)/(models)/sortable-table-header";
import PlanModal from "../Modals/planModal";
import DeleteModal from "../Modals/deleteModal";
import PlanSettingsModal from "../Modals/PlanSettingModal";
import { fetchPlans, deletePlan, fetchProduct } from "../API/plansAPI";
import CommonPagination from "@/app/(common)/(components)/(models)/common-pagination";
import { toast } from "sonner";
export default function Plans() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState<"All" | "Active" | "Inactive">("All");

  const [showAddPlanDialog, setShowAddPlanDialog] = useState(false);
  const [selectedPlanId, setSelectedPlanId] = useState<number | undefined>();

  const [plans, setPlans] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // ✅ Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [totalItems, setTotalItems] = useState(0);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<any>(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteSuccess, setDeleteSuccess] = useState(false);

  const [showPlanDialog, setShowPlanDialog] = useState(false);
  const [products, setProducts] = useState<any[]>([]);
  const [filterProductId, setFilterProductId] = useState<number | null>(null);

  // 🔄 Fetch plans whenever search/filter/page changes
  const loadPlans = async () => {
    setLoading(true);
    const res = await fetchPlans(currentPage, itemsPerPage, searchTerm, filterStatus, filterProductId);
    setPlans(res.data || []);
    setTotalItems(res.total || 0);
    setLoading(false);
  };

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await fetchProduct(); // fetch all products from API
        setProducts(data);
      } catch (err) {
        console.error("Error fetching products:", err);
        toast.error("Failed to load products");
      }
    };
    loadProducts();
  }, []);


  // 🔄 Load plans whenever pagination/filter/search changes
  useEffect(() => {
    loadPlans();
  }, [currentPage, itemsPerPage, searchTerm, filterStatus, filterProductId]);

  const handleAddNew = () => {
    setSelectedPlanId(undefined);
    setShowPlanDialog(true);
  };

  const handleEdit = (id: number) => {
    setSelectedPlanId(id);
    setShowPlanDialog(true);
  };

  const handleDelete = async () => {
    try {
      setDeleting(true);
      await deletePlan(selectedPlan.plan_id);
      toast.success("Plan deleted successfully!");
      setDeleteSuccess(true);
      await loadPlans();
    } catch (err) {
      toast.error("Error deleting plan.");
    } finally {
      setDeleting(false);
    }
  };
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [selectedSettingsPlan, setSelectedSettingsPlan] = useState<any>(null);

  const handleSettingsSave = async (updatedSettings: any) => {
    await loadPlans(); // ✅ now works

    // You could also call API here to save settings
    console.log("Updated settings for plan:", selectedSettingsPlan?.plan_id, updatedSettings);

    toast.success("Plan settings updated!");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-text-primary">Plan Management</h3>
          <p className="text-text-secondary">Manage different plans.</p>
        </div>
        <Button onClick={handleAddNew}>
          <Plus className="h-4 w-4 mr-2" />
          Add New Plan
        </Button>
      </div>

      <Card>
        <CardContent className="pt-6">
          {/* search + filter */}
          <div className="flex items-center gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-text-muted" />
              <Input
                placeholder="Search plans..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1); // reset to first page when searching
                }}
                className="pl-10 border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
            </div>
            <Select
              value={filterStatus}
              onValueChange={(value: "All" | "Active" | "Inactive") => {
                setFilterStatus(value);
                setCurrentPage(1); // reset page when filter changes
              }}
            >
              <SelectTrigger className="w-[150px] border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500">
                <SelectValue placeholder="Filter Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All Status</SelectItem>
                <SelectItem value="Active">Active</SelectItem>
                <SelectItem value="Inactive">Inactive</SelectItem>
              </SelectContent>
            </Select>
            <Select
              value={filterProductId?.toString() || "all"}
              onValueChange={(val) => {
                setFilterProductId(val === "all" ? null : Number(val));
                setCurrentPage(1); // reset page on filter change
              }}
            >
              <SelectTrigger className="w-[150px] border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500">
                <SelectValue placeholder="Filter Product" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Products</SelectItem>
                {products.map((prod) => (
                  <SelectItem key={prod.productId} value={prod.productId.toString()}>
                    {prod.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

          </div>

          {/* table */}
          <div className="border rounded-lg overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <SortableTableHeader sortKey="name">Plan Name</SortableTableHeader>
                  <SortableTableHeader sortKey="description">Description</SortableTableHeader>
                  <SortableTableHeader sortKey="billingType">Billing Type</SortableTableHeader>
                  <SortableTableHeader sortKey="price">Price</SortableTableHeader>
                  <SortableTableHeader sortKey="product">Product</SortableTableHeader>
                  <SortableTableHeader sortKey="product">Total Organizations</SortableTableHeader>
                  <SortableTableHeader sortKey="createdAt">Created</SortableTableHeader>
                  <SortableTableHeader sortKey="isActive">Status</SortableTableHeader>
                  <RegularTableHeader align="right">Actions</RegularTableHeader>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-4">
                      Loading plans...
                    </TableCell>
                  </TableRow>
                ) : plans.length > 0 ? (
                  plans.map((plan) => (
                    <TableRow key={plan.plan_id}>
                      <TableCell>{plan.plan_name}</TableCell>
                      <TableCell>{plan.description}</TableCell>

                      {/* ✅ Billing Types */}
                      <TableCell>
                        {plan.billings.length > 0 ? (
                          <div className="space-y-1">
                            {plan.billings.map((b: any) => (
                              <div key={b.billing_id} className="capitalize">
                                {b.billing_cycle}
                              </div>
                            ))}
                          </div>
                        ) : (
                          "—"
                        )}
                      </TableCell>

                      {/* ✅ Prices */}
                      <TableCell>
                        {plan.billings.length > 0 ? (
                          <div className="space-y-1">
                            {plan.billings.map((b: any) => (
                              <div key={b.billing_id}>
                                ₹{parseFloat(b.price).toLocaleString("en-IN")}
                                {/* {b.discounted_percentage !== "0.00" && (
                                  <span className="ml-1 text-xs text-green-600">
                                    (-{b.discounted_percentage}%)
                                  </span>
                                )} */}
                              </div>
                            ))}
                          </div>
                        ) : (
                          "—"
                        )}
                      </TableCell>
                      <TableCell>{plan.product ? plan.product.name : "-"}</TableCell>
                      <TableCell>{plan.organization_count || "-"}</TableCell>
                      <TableCell>{new Date(plan.created_at).toLocaleDateString("en-GB")}</TableCell>
                      <TableCell>
                        <Badge variant={plan.is_active ? "default" : "secondary"}>
                          {plan.is_active ? "Active" : "Inactive"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuItem onClick={() => handleEdit(plan.plan_id)}>
                              <Edit className="h-4 w-4 mr-2" /> Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() => {
                                setSelectedSettingsPlan(plan);
                                setShowSettingsModal(true);
                              }}
                            >
                              ⚙️ Plan Settings
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                              className="text-red-600"
                              onClick={() => {
                                setSelectedPlan(plan);
                                setShowDeleteModal(true);
                              }}
                            >
                              <Trash2 className="h-4 w-4 mr-2" /> Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-4">
                      No plans found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>

        </CardContent>
        <CardFooter>
          <CommonPagination
            currentPage={currentPage}
            totalPages={totalPages}
            itemsPerPage={itemsPerPage}
            totalItems={totalItems}
            onPageChange={setCurrentPage}
            onItemsPerPageChange={(val) => {
              setItemsPerPage(val);
              setCurrentPage(1); // reset to first page when changing per page
            }}
          />
        </CardFooter>
      </Card>

      {/* Plan Modal */}
      {/* Plan Modal */}
      <PlanModal
        open={showPlanDialog}
        onOpenChange={setShowPlanDialog}
        editPlanId={selectedPlanId}
        onSuccess={loadPlans}
      />

      {/* Delete Modal */}
      <DeleteModal
        open={showDeleteModal}
        onOpenChange={setShowDeleteModal}
        onConfirm={handleDelete}
        title="Delete Plan"
        description={`Are you sure you want to delete "${selectedPlan?.plan_name}"?`}
        loading={deleting}
        success={deleteSuccess}
      />

      {/* Plan Setting Modal */}
      <PlanSettingsModal
        open={showSettingsModal}
        onOpenChange={setShowSettingsModal}
        planId={selectedSettingsPlan?.plan_id}
        onSuccess={handleSettingsSave}
      />
    </div>
  );
}
