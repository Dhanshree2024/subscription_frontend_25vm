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
import { deleteSubscription, fetchAllRenewals, getAllRenewalStatuses } from "../../organizations-subscriptions/API/subscriptiosApi";
import { toast } from "sonner";
import CommonPagination from "@/app/(common)/(components)/(models)/common-pagination";
import DeleteModal from "../../pricing/Modals/deleteModal";
import SubscriptionViewModal from "../Modals/SubscriptionViewModal";
import FeatureOverrideModal from "../Modals/OverrideModal";
import { getActivePlans } from "../../pricing/API/mappingAPI";

export default function AllRenewals() {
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

  // Filters
  const [filterRenewalStatus, setFilterRenewalStatus] = useState<string>("All");
  const [filterQuoteStatus, setFilterQuoteStatus] = useState<string>("All");
  const [filterStartDate, setFilterStartDate] = useState<string>("");
  const [filterEndDate, setFilterEndDate] = useState<string>("");
  const [filterPlan, setFilterPlan] = useState<string>("All");

  const [plans, setPlans] = useState<{ plan_id: number; plan_name: string }[]>([]);
  const [renewalStatuses, setRenewalStatuses] = useState<{ status_id: number; status_name: string }[]>([]);


  // Load trial subscriptions
  // const loadSubscriptions = async () => {
  //   setLoading(true);
  //   try {
  //     const res = await fetchAllRenewals(currentPage, itemsPerPage, searchTerm, filterStatus);

  //     if (res.success) {
  //       const trial = res.trial || [];
  //       const live = res.live || [];

  //       // Combine both arrays
  //       const allSubs = [...trial, ...live];

  //       setSubscriptions(allSubs);
  //       setTotalItems(res.total || allSubs.length);
  //     } else {
  //       toast.error(res.message || "Error fetching subscriptions.");
  //     }
  //   } catch (err) {
  //     toast.error("Error fetching subscriptions.");
  //     console.error(err);
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  useEffect(() => {
    const loadPlans = async () => {
      try {
        const plansArray = await getActivePlans(); // returns [{id, name}, ...]
        console.log("Fetched plans:", plansArray); // Debug log

        if (plansArray && plansArray.length > 0) {
          const mappedPlans = plansArray.map((plan: any) => ({
            plan_id: plan.id,
            plan_name: plan.name,
          }));
          console.log("Mapped plans:", mappedPlans); // Debug log
          setPlans(mappedPlans);
        }
      } catch (err) {
        console.error("Error fetching plans:", err);
      }
    };

    loadPlans();
  }, []);


  useEffect(() => {
    const loadStatuses = async () => {
      try {
        const statuses = await getAllRenewalStatuses();
        console.log("Fetched statuses:", statuses);
        setRenewalStatuses(statuses); // Save API response to state
      } catch (err) {
        console.error(err);
      }
    };

    loadStatuses();
  }, []);



  const loadSubscriptions = async () => {
    setLoading(true);
    try {
      const res = await fetchAllRenewals(
        currentPage,
        itemsPerPage,
        searchTerm,
        filterStatus, // existing active/inactive filter
        {
          renewalStatus: filterRenewalStatus,
          quoteStatus: filterQuoteStatus,
          startDate: filterStartDate,
          endDate: filterEndDate,
          plan: filterPlan !== "All" ? filterPlan : undefined,
        }
      );

      if (res.success) {
        const trial = res.trial || [];
        const live = res.live || [];
        setSubscriptions([...trial, ...live]);
        setTotalItems(res.total || trial.length + live.length);
      } else {
        toast.error(res.message || "Error fetching renewals.");
      }
    } catch (err) {
      toast.error("Error fetching renewals.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
  // useEffect(() => {
  //   loadSubscriptions();
  // }, [currentPage, itemsPerPage, searchTerm, filterStatus]);
  useEffect(() => {
    loadSubscriptions();
  }, [
    currentPage,
    itemsPerPage,
    searchTerm,
    filterStatus,
    filterRenewalStatus,
    filterQuoteStatus,
    filterStartDate,
    filterEndDate,
    filterPlan,
  ]);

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


            {/* Renewal Status */}
            <Select
              value={filterRenewalStatus}
              onValueChange={(val) => setFilterRenewalStatus(val)}
            >
              <SelectTrigger className="w-[160px] border border-gray-300">
                <SelectValue placeholder="Renewal Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All Renewals</SelectItem>
                {renewalStatuses.map((status) => (
                  <SelectItem
                    key={status.status_id}
                    value={status.status_id.toString()} // Use status_id as value
                  >
                    {status.status_name} {/* Display name */}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>


            {/* Quote Status */}
            {/* <Select
              value={filterQuoteStatus}
              onValueChange={setFilterQuoteStatus}
            >
              <SelectTrigger className="w-[160px] border border-gray-300">
                <SelectValue placeholder="Quote Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All Quotes</SelectItem>
                <SelectItem value="Pending">Pending</SelectItem>
                <SelectItem value="Sent">Sent</SelectItem>
                <SelectItem value="Approved">Approved</SelectItem>
                <SelectItem value="Rejected">Rejected</SelectItem>
              </SelectContent>
            </Select> */}

            {/* Plan Filter */}
            <Select
              value={filterPlan}
              onValueChange={(val) => setFilterPlan(val)}
            >
              <SelectTrigger className="w-[160px] border border-gray-300">
                <SelectValue placeholder="Plan Name" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All Plans</SelectItem>
                {plans.map((plan) => (
                  <SelectItem key={plan.plan_id} value={plan.plan_id.toString()}>
                    {plan.plan_name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>




            {/* Date Range */}
            <div className="flex items-center gap-2">
              <Input
                type="date"
                value={filterStartDate}
                onChange={(e) => setFilterStartDate(e.target.value)}
                className="w-[150px] border border-gray-300 rounded-md px-2 py-1 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
              <span className="text-gray-500">to</span>
              <Input
                type="date"
                value={filterEndDate}
                onChange={(e) => setFilterEndDate(e.target.value)}
                className="w-[150px]  border border-gray-300 rounded-md px-2 py-1 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* table */}
          <div className="border rounded-lg overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <SortableTableHeader sortKey="organization_id">Last Order ID</SortableTableHeader>
                  <SortableTableHeader sortKey="organization_name">Customer</SortableTableHeader>
                  <SortableTableHeader sortKey="plan_name">Plan Name</SortableTableHeader>
                  <SortableTableHeader sortKey="order_id">Order Type</SortableTableHeader>
                  <SortableTableHeader sortKey="renewal_date">Expiration Date</SortableTableHeader>
                  <SortableTableHeader sortKey="renewal_date">Renewal Amount</SortableTableHeader>
                  <SortableTableHeader sortKey="renewal_date">Quote Status</SortableTableHeader>
                  <SortableTableHeader sortKey="status_name">Renewal Status</SortableTableHeader>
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
                      <TableCell>{sub.order_id || "-"}</TableCell>
                      <TableCell>{sub.organization_name}</TableCell>
                      <TableCell>{sub.plan.plan_name}</TableCell>
                      <TableCell>{"-"}</TableCell>
                      <TableCell>{new Date(sub.renewal_date).toLocaleDateString("en-GB")}</TableCell>
                      <TableCell>{"-"}</TableCell>

                      <TableCell>
                        <Badge variant={sub.is_active ? "default" : "secondary"}>
                          {sub.is_active ? "Active" : "Inactive"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            sub.renewalStatus
                              ? sub.renewalStatus.status_name === 'Active'
                                ? 'default'
                                : 'secondary'
                              : 'secondary'
                          }
                        >
                          {sub.renewalStatus ? sub.renewalStatus.status_name : 'Pending'}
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
