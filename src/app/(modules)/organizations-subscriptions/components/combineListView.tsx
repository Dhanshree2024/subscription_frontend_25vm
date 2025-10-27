"use client";

import { useEffect, useState } from "react";
import { Button } from "@/app/(common)/(components)/(models)/button";
import { Card, CardContent, CardFooter } from "@/app/(common)/(components)/(models)/card";
import { Input } from "@/app/(common)/(components)/(models)/input";
import { Badge } from "@/app/(common)/(components)/(models)/badge";
import { Search, MoreVertical, Edit, Trash2, Eye } from "lucide-react";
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

import {
  SortableTableHeader,
  RegularTableHeader,
} from "@/app/(common)/(components)/(models)/sortable-table-header";
import { deleteSubscription, fetchTrialLiveSubscriptions, toggleLoginAccess } from "../API/subscriptiosApi";
import { toast } from "sonner";
import CommonPagination from "@/app/(common)/(components)/(models)/common-pagination";
import DeleteModal from "../../pricing/Modals/deleteModal";
import SubscriptionViewModal from "../Modals/SubscriptionViewModal";
import FeatureOverrideModal from "../Modals/OverrideModal";
import DisableLoginModal from "../Modals/DisableLoginModal";

export default function AllSubscriptions() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState<"All" | "Active" | "Inactive">("All");

  const [subscriptions, setSubscriptions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [totalItems, setTotalItems] = useState(0);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedSubscription, setSelectedSubscription] = useState<any>(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteSuccess, setDeleteSuccess] = useState(false);
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [overrideModalOpen, setOverrideModalOpen] = useState(false); 
  const [selectedSubscriptionId, setSelectedSubscriptionId] = useState<number | null>(null);
  const [selectedOrgId, setSelectedOrgId] = useState<number | null>(null);


  const [disableModalOpen, setDisableModalOpen] = useState(false);
const [disabling, setDisabling] = useState(false);
const [disableSuccess, setDisableSuccess] = useState(false);
const [selectedDisableOrg, setSelectedDisableOrg] = useState<any>(null);


  // Load trial subscriptions
  const loadSubscriptions = async () => {
    setLoading(true);
    try {
      const res = await fetchTrialLiveSubscriptions(currentPage, itemsPerPage, searchTerm, filterStatus);

      if (res.success) {
        const trial = res.trial || [];
        const live = res.live || [];

        // Combine both arrays
        const allSubs = [...trial, ...live];

        setSubscriptions(allSubs);
        setTotalItems(res.total || allSubs.length);
      } else {
        toast.error(res.message || "Error fetching subscriptions.");
      }
    } catch (err) {
      toast.error("Error fetching subscriptions.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSubscriptions();
  }, [currentPage, itemsPerPage, searchTerm, filterStatus]);

  const handleDelete = async () => {
    if (!selectedSubscription) return;

    try {
      setDeleting(true);
      const success = await deleteSubscription(selectedSubscription.subscription_id);

      if (success) {
        setDeleteSuccess(true);
        loadSubscriptions(); // or loadLiveSubscriptions() depending on the table
      }
    } catch (err) {
      toast.error("Error deleting subscription.");
    } finally {
      setDeleting(false);
      setShowDeleteModal(false);
      setSelectedSubscription(null);
    }
  };

const handleDisableLogin = async () => {
  if (!selectedDisableOrg) return;

  try {
    setDisabling(true);
    const updated = await toggleLoginAccess(selectedDisableOrg.subscription_id);

    if (updated) {
      toast.success(
        updated.restrict_login
          ? "Login has been disabled successfully."
          : "Login has been enabled successfully."
      );
      setDisableSuccess(true);
      loadSubscriptions(); // Refresh the list
    } else {
      toast.error("Failed to update login status.");
    }
  } catch (err) {
    console.error(err);
    toast.error("Error updating login status.");
  } finally {
    setDisabling(false);
    setDisableModalOpen(false);
    setSelectedDisableOrg(null);
  }
};


  const totalPages = Math.ceil(totalItems / itemsPerPage);

  return (
    <div className="space-y-6">
      {/* <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-text-primary">Subscriptions</h3>
          <p className="text-text-secondary">Manage trial subscriptions.</p>
        </div>
      </div> */}

      <Card>
        <CardContent className="pt-6">
          {/* search + filter */}
          <div className="flex items-center gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-text-muted" />
              <Input
                placeholder="Search subscriptions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
            </div>
            <Select
              value={filterStatus}
              onValueChange={(v: "All" | "Active" | "Inactive") => setFilterStatus(v)}
            >
              <SelectTrigger className="w-[150px] border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All</SelectItem>
                <SelectItem value="Active">Active</SelectItem>
                <SelectItem value="Inactive">Inactive</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* table */}
          <div className="border rounded-lg overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <SortableTableHeader sortKey="organization_id">Tenant ID</SortableTableHeader>
                  <SortableTableHeader sortKey="organization_name">Customer</SortableTableHeader>
                  <SortableTableHeader sortKey="product_name">Product Name</SortableTableHeader>
                  <SortableTableHeader sortKey="plan_name">Plan Name</SortableTableHeader>
                  <SortableTableHeader sortKey="subscription_id">Billing ID</SortableTableHeader>
                  <SortableTableHeader sortKey="order_id">Order ID</SortableTableHeader>
                  <SortableTableHeader sortKey="start_date">Start Date</SortableTableHeader>
                  <SortableTableHeader sortKey="renewal_date">End Date</SortableTableHeader>
                  <SortableTableHeader sortKey="renewal_date">Billing Type</SortableTableHeader>
                  <SortableTableHeader sortKey="trial">Trial</SortableTableHeader>
                  <SortableTableHeader sortKey="is_active">Subscription Status</SortableTableHeader>
                  {/* <SortableTableHeader sortKey="subscription_type">Subscription Type</SortableTableHeader> */}
                  <RegularTableHeader align="right">Actions</RegularTableHeader>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-4">
                      Loading trial subscriptions...
                    </TableCell>
                  </TableRow>
                ) : subscriptions.length > 0 ? (
                  subscriptions.map((sub) => (
                    <TableRow key={sub.subscription_id}>
                      <TableCell>{sub.organization_profile_id}</TableCell>
                      <TableCell>{sub.organization_name}</TableCell>
                      <TableCell>{sub.product.product_name || "-"}</TableCell>
                      <TableCell>{sub.plan.plan_name}</TableCell>
                      <TableCell>{sub.billing_id || "-"}</TableCell>
                      <TableCell>{sub.order_id || "-"}</TableCell>
                      <TableCell>{new Date(sub.start_date).toLocaleDateString("en-GB")}</TableCell>
                      <TableCell>{new Date(sub.renewal_date).toLocaleDateString("en-GB")}</TableCell>
                      <TableCell>{sub.plan_billing_id || "-"}</TableCell>
                      <TableCell>
                        <Badge variant={sub.is_trial_period ? "default" : "secondary"}>
                          {sub.is_trial_period ? "Trial" : "Trial End"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={sub.is_active ? "default" : "secondary"}>
                          {sub.is_active ? "Active" : "Inactive"}
                        </Badge>
                      </TableCell>
                      {/* <TableCell>
                        <Badge variant={sub.is_trial_period ? "secondary" : "default"}>
                            {sub.is_trial_period ? "Trial" : "Paid"}
                        </Badge>
                      </TableCell> */}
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
                              onClick={() => {
                                setSelectedOrgId(sub.organization_profile_id);
                                setOverrideModalOpen(true);
                              }}
                            >
                              <Edit className="h-4 w-4 mr-2" /> Feature Override
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() => {
                                setSelectedSubscriptionId(sub.subscription_id);
                                setViewModalOpen(true);
                              }}
                            >
                              <Eye className="h-4 w-4 mr-2" /> View
                            </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => {
                              setSelectedDisableOrg(sub);
                              setDisableModalOpen(true);
                            }}
                          >
                            {sub.restrict_login ? (
                              <>
                                <Eye className="h-4 w-4 mr-2 text-green-600" /> Enable Login
                              </>
                            ) : (
                              <>
                                <Eye className="h-4 w-4 mr-2 text-amber-600" /> Disable Login
                              </>
                            )}
                          </DropdownMenuItem>

                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                              className="text-red-600"
                              onClick={() => {
                                setSelectedSubscription(sub);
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
                    <TableCell colSpan={6} className="text-center py-4">
                      No trial subscriptions found.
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
              setCurrentPage(1);
            }}
          />
        </CardFooter>
      </Card>

      {/* Delete Modal */}
      <DeleteModal
        open={showDeleteModal}
        onOpenChange={setShowDeleteModal}
        onConfirm={handleDelete}
        title="Delete Subscription"
        description={`Are you sure you want to delete trial for "${selectedSubscription?.organization_name}"?`}
        loading={deleting}
        success={deleteSuccess}
      />

     <DisableLoginModal
        open={disableModalOpen}
        onOpenChange={setDisableModalOpen}
        onConfirm={handleDisableLogin}
        title={
          selectedDisableOrg?.restrict_login
            ? "Enable Login Access"
            : "Disable Login Access"
        }
        description={
          selectedDisableOrg?.restrict_login
            ? `Are you sure you want to enable login access for "${selectedDisableOrg?.organization_name}"? Users will be able to log in again.`
            : `Are you sure you want to disable login access for "${selectedDisableOrg?.organization_name}"? Users from this organization will not be able to log in until re-enabled.`
        }
        loading={disabling}
        success={disableSuccess}
        isLoginCurrentlyRestricted={selectedDisableOrg?.restrict_login}
      />



      {selectedSubscriptionId && (
        <SubscriptionViewModal
          open={viewModalOpen}
          onOpenChange={setViewModalOpen}
          subscriptionId={selectedSubscriptionId}
        />
      )}

      {/* Feature Override Modal */}
        {selectedOrgId && (
          <FeatureOverrideModal
            open={overrideModalOpen}
            onOpenChange={setOverrideModalOpen}
            orgId={selectedOrgId}
          />
        )}

    </div>
  );
}
