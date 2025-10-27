"use client";

import { useState, useEffect } from "react";
import { Button } from "@/app/(common)/(components)/(models)/button";
import { Card, CardContent, CardFooter } from "@/app/(common)/(components)/(models)/card";
import { Input } from "@/app/(common)/(components)/(models)/input";
import { Badge } from "@/app/(common)/(components)/(models)/badge";
import { Search, MoreVertical, Edit, Trash2 } from "lucide-react";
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
import DeleteModal from "../../pricing/Modals/deleteModal";
import { fetchLiveSubscriptions, deleteSubscription } from "../API/subscriptiosApi";
import CommonPagination from "@/app/(common)/(components)/(models)/common-pagination";
import { toast } from "sonner";

export default function LiveSubscriptions() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState<"All" | "Active" | "Inactive">("All");

  const [liveSubscriptions, setLiveSubscriptions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [totalItems, setTotalItems] = useState(0);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedSubscription, setSelectedSubscription] = useState<any>(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteSuccess, setDeleteSuccess] = useState(false);

  const loadLiveSubscriptions = async () => {
    setLoading(true);
    try {
      const res = await fetchLiveSubscriptions(currentPage, itemsPerPage, searchTerm, filterStatus);
      setLiveSubscriptions(res.data || []);
      setTotalItems(res.total || 0);
    } catch (err) {
      toast.error("Error fetching live subscriptions.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLiveSubscriptions();
  }, [currentPage, itemsPerPage, searchTerm, filterStatus]);

  const handleDelete = async () => {
    if (!selectedSubscription) return;
  
    try {
      setDeleting(true);
      const success = await deleteSubscription(selectedSubscription.subscription_id);
  
      if (success) {
        setDeleteSuccess(true);
        loadLiveSubscriptions(); // or loadLiveSubscriptions() depending on the table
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
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-text-primary">Live Subscriptions</h3>
          <p className="text-text-secondary">Manage live subscriptions.</p>
        </div>
      </div>

      <Card>
        <CardContent className="pt-6">
          {/* search + filter */}
          <div className="flex items-center gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-text-muted" />
              <Input
                placeholder="Search subscriptions..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
                className="pl-10 border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
            </div>
            <Select
              value={filterStatus}
              onValueChange={(value: "All" | "Active" | "Inactive") => {
                setFilterStatus(value);
                setCurrentPage(1);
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
          </div>

          {/* table */}
          <div className="border rounded-lg overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <SortableTableHeader sortKey="organization_name">Organization</SortableTableHeader>
                  <SortableTableHeader sortKey="plan_name">Plan</SortableTableHeader>
                  <SortableTableHeader sortKey="start_date">Start Date</SortableTableHeader>
                  <SortableTableHeader sortKey="renewal_date">Renewal Date</SortableTableHeader>
                  <SortableTableHeader sortKey="is_active">Subscription Status</SortableTableHeader>
                  <SortableTableHeader sortKey="subscription_type">Subscription Type</SortableTableHeader>
                  <RegularTableHeader align="right">Actions</RegularTableHeader>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-4">
                      Loading live subscriptions...
                    </TableCell>
                  </TableRow>
                ) : liveSubscriptions.length > 0 ? (
                  liveSubscriptions.map((sub) => (
                    <TableRow key={sub.subscription_id}>
                      <TableCell>{sub.organization_name}</TableCell>
                      <TableCell>{sub.plan.plan_name}</TableCell>
                      <TableCell>{new Date(sub.start_date).toLocaleDateString("en-GB")}</TableCell>
                      <TableCell>{new Date(sub.renewal_date).toLocaleDateString("en-GB")}</TableCell>
                      <TableCell>
                        <Badge variant={sub.is_active ? "default" : "secondary"}>
                          {sub.is_active ? "Active" : "Inactive"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={sub.is_trial_period ? "secondary" : "default"}>
                            {sub.is_trial_period ? "Trial" : "Paid"}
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
                            <DropdownMenuItem onClick={() => toast.info(`Viewing subscription for ${sub.organization_name}`)}>
                              <Edit className="h-4 w-4 mr-2" /> View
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
                      No live subscriptions found.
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
        description={`Are you sure you want to delete live subscription for "${selectedSubscription?.organization_name}"?`}
        loading={deleting}
        success={deleteSuccess}
      />
    </div>
  );
}
