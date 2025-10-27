"use client";

import { useEffect, useState } from "react";
import { Button } from "@/app/(common)/(components)/(models)/button";
import { Card, CardContent, CardFooter } from "@/app/(common)/(components)/(models)/card";
import { Input } from "@/app/(common)/(components)/(models)/input";
import { Badge } from "@/app/(common)/(components)/(models)/badge";
import { Search, MoreVertical, Edit, Trash2, Eye, } from "lucide-react";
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
import { deleteSubscription, fetchAllSubscriptions, fetchAllUsersWithOrganization } from "../API/subscriptiosApi";
import { toast } from "sonner";
import CommonPagination from "@/app/(common)/(components)/(models)/common-pagination";
import DeleteModal from "../../pricing/Modals/deleteModal";
import ViewSubscriptionModal from "../Modals/ViewCustomerModal";
import AddCustomerModal from "../Modals/AddCustomerModal";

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
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedSubId, setSelectedSubId] = useState<number | null>(null);

  const [openModal, setOpenModal] = useState(false);
  const [modalMode, setModalMode] = useState<"add" | "edit">("add");
  const [selectedCustomer, setSelectedCustomer] = useState<any>(null);
  // Load trial subscriptions
  // Load all subscriptions
  const loadSubscriptions = async () => {
    setLoading(true);
    try {
      const res = await fetchAllSubscriptions(currentPage, itemsPerPage, searchTerm, filterStatus);
      if (res.success) {
        setSubscriptions(res.subscriptions || []);
        setTotalItems(res.total || 0);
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


  const totalPages = Math.ceil(totalItems / itemsPerPage);


  const handleView = (subscription_id: number) => {
    console.log("button click");
    console.log("button click id:", subscription_id);

    setSelectedSubId(subscription_id);
    setShowViewModal(true);
  };

  const handleEdit = (subscription_id: any) => {
    console.log("button click");
    console.log("button click id:", subscription_id);
    setModalMode("edit");
    setSelectedSubId(subscription_id);
    setOpenModal(true);
  };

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
                  <SortableTableHeader sortKey="customer_id">Organization ID</SortableTableHeader>
                  {/* <SortableTableHeader sortKey="name">Product</SortableTableHeader> */}
                  <SortableTableHeader sortKey="organization_name">Customer</SortableTableHeader>
                  <SortableTableHeader sortKey="person_name">Person Name</SortableTableHeader>
                  <SortableTableHeader sortKey="person_email_id">Email ID</SortableTableHeader>
                  <SortableTableHeader sortKey="person_email_id">Mobile No.</SortableTableHeader>
                  {/* <SortableTableHeader sortKey="plan_name">Plan Name</SortableTableHeader>
                  <SortableTableHeader sortKey="plan_type">Plan Type</SortableTableHeader> */}
                  {/* <SortableTableHeader sortKey="start_date">Onboarding Date</SortableTableHeader> */}
                  {/* <SortableTableHeader sortKey="renewal_date">Payment Term</SortableTableHeader> */}
                  {/* <SortableTableHeader sortKey="is_active">Subscription Status</SortableTableHeader> */}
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
                      <TableCell>{sub.organization_id}</TableCell>
                      {/* <TableCell>{sub.product?.name || "-"}</TableCell> */}
                      <TableCell>{sub.organization_name}</TableCell>
                      <TableCell>
                        {sub.primary_user
                          ? `${sub.primary_user.first_name} ${sub.primary_user.last_name}`
                          : "-"}
                      </TableCell>
                      <TableCell>{sub.primary_user?.business_email || "-"}</TableCell>
                      <TableCell>{sub.primary_user?.phone_number || "-"}</TableCell>
                      {/* <TableCell>{sub.plan.plan_name}</TableCell>
                      <TableCell>{sub.plan.set_trial ? "Trial" : "Paid"}</TableCell> */}
                      {/* <TableCell>{new Date(sub.start_date).toLocaleDateString("en-GB")}</TableCell> */}
                      {/* <TableCell> {sub.billing?.method || "-"}</TableCell> */}
                      {/* <TableCell>
                        <Badge variant={sub.is_active ? "default" : "secondary"}>
                          {sub.is_active ? "Active" : "Inactive"}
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
                            {/* <DropdownMenuItem onClick={() => toast.info(`Viewing subscription for ${sub.organization_name}`)}>
                              <Edit className="h-4 w-4 mr-2" /> View
                            </DropdownMenuItem> */}
                            <DropdownMenuItem onClick={() => handleEdit(sub.organization_id)}>
                              <Edit className="h-4 w-4 mr-2" /> Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleView(sub.organization_id)}>
                              <Eye className="h-4 w-4 mr-2" /> View
                            </DropdownMenuItem>

                            <DropdownMenuSeparator />
                            {/* <DropdownMenuItem
                              className="text-red-600"
                              onClick={() => {
                                setSelectedSubscription(sub);
                                setShowDeleteModal(true);
                              }}
                            >
                              <Trash2 className="h-4 w-4 mr-2" /> Delete
                            </DropdownMenuItem> */}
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

      <ViewSubscriptionModal
        open={showViewModal}
        onOpenChange={setShowViewModal}
        subscriptionId={selectedSubId}
      />

      <AddCustomerModal
        open={openModal}
        onClose={() => setOpenModal(false)}
        subscriptionId={selectedSubId}
        mode={modalMode}
      />


    </div>
  );
}
