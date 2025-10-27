"use client";

import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/app/(common)/(components)/(models)/card";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableCell,
} from "@/app/(common)/(components)/(models)/table";
import { Badge } from "@/app/(common)/(components)/(models)/badge";
import { Input } from "@/app/(common)/(components)/(models)/input";
import { Button } from "@/app/(common)/(components)/(models)/button";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/app/(common)/(components)/(models)/select";
import { toast } from "sonner";
import { MoreVertical, CheckCircle, XCircle, Clock } from "lucide-react";

import OfflineRequestsTable from "./components/OfflineRequestsTable";
import { fetchOfflineRequests, updateRequestStatus } from "./API/RequestApi";
import ApproveModal from "./Modal/ApproveModal";
import RejectModal from "./Modal/RejectModal";
import AddOrderModal from "./Modal/AddOrderModal";

export default function OfflineRequestsPage() {
  const [requests, setRequests] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState<
    "All" | "pending" | "approved" | "rejected"
  >("All");
  const [approveOpen, setApproveOpen] = useState(false);
  const [rejectOpen, setRejectOpen] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState<any>(null);
  const [openModal, setOpenModal] = useState(false);

  // 🔹 Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [totalItems, setTotalItems] = useState(0);

  // ✅ Load requests with pagination and filters
  const loadRequests = async () => {
    setLoading(true);
    try {
      const response = await fetchOfflineRequests(
        currentPage,
        itemsPerPage,
        searchTerm,
        filterStatus
      );

      console.log("Raw response:", response);

         const data = response?.data || [];
    const total = response?.total || 0;
    const page = response?.page || 1;
    const limit = response?.limit || 10;

    // Calculate total pages
    const totalPages = Math.ceil(total / limit);

    console.log("📊 Pagination Info:", { total, page, limit, totalPages });
      // ✅ Always set pagination from backend response
      setCurrentPage(page);
      setItemsPerPage(limit);
      setTotalItems(total);

      const mapped = data.map((item: any) => ({
        request_id: item.billing_id,
        first_name: item.first_name,
        last_name: item.last_name,
        email: item.email,
        plan_name: item.subscription?.plan?.plan_name || "N/A",
        amount: item.subscription?.price || 0,
        request_status: item.status,
        status: item.subscription?.payment_status || "pending",
        discount: item.subscription?.discount || "-",
        final_amount: item.subscription?.grand_total || "-",
        customer_po: item.customer_po,
        payment_term: item.payment_term,
        requested_at:
          item.subscription?.start_date || new Date().toISOString(),
        subscription_id: item.subscription?.subscription_id,
        billing_id: item.subscription?.billing_id || "-",
        product_name: item.product?.product_name || "-",
        order_placed_by: item.order_placed_by || "-",
      }));

      console.log("Mapped requests:", mapped);
      setRequests(mapped);
    } catch (err) {
      console.error("Error loading requests:", err);
      setRequests([]);
      setTotalItems(0);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Calculate total pages dynamically
  const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));

  // ✅ Reload on dependency change
  useEffect(() => {
    loadRequests();
  }, [currentPage, itemsPerPage, searchTerm, filterStatus]);

  // ✅ Handle Approve/Reject actions
  const handleApproveClick = (request: any) => {
    setSelectedRequest(request);
    setApproveOpen(true);
  };

  const handleRejectClick = (request: any) => {
    setSelectedRequest(request);
    setRejectOpen(true);
  };

  const confirmApprove = async () => {
    if (!selectedRequest) return;
    await updateRequestStatus({
      request_id: selectedRequest.request_id,
      status: "approve",
    });
    setApproveOpen(false);
    setSelectedRequest(null);
    loadRequests();
  };

  const confirmReject = async () => {
    if (!selectedRequest) return;
    await updateRequestStatus({
      request_id: selectedRequest.request_id,
      status: "reject",
    });
    setRejectOpen(false);
    setSelectedRequest(null);
    loadRequests();
  };

  // ✅ Client-side filtering for search + status
  const filteredRequests = requests.filter((req) => {
    const email = req.email?.toLowerCase() || "";
    const firstName = req.first_name?.toLowerCase() || "";
    const search = searchTerm.toLowerCase();

    return (
      (filterStatus === "All" || req.status === filterStatus) &&
      (email.includes(search) || firstName.includes(search))
    );
  });

  return (
    <>
      <div className="flex items-center justify-between">
        <div className="mb-4 mt-4">
          <h2 className="text-2xl font-semibold text-text-primary">
            Order Management
          </h2>
          <p className="text-text-secondary">Manage orders</p>
        </div>
        <Button onClick={() => setOpenModal(true)}>+ Add Order</Button>
      </div>

      {/* ✅ Table with Pagination */}
      <OfflineRequestsTable
        data={filteredRequests}
        loading={loading}
        onApprove={handleApproveClick}
        onReject={handleRejectClick}
        totalPages={totalPages}
        currentPage={currentPage}
        itemsPerPage={itemsPerPage}
        totalItems={totalItems}
        onPageChange={setCurrentPage}
        onItemsPerPageChange={(val) => {
          setItemsPerPage(val);
          setCurrentPage(1); // reset when page size changes
        }}
      />

      {/* ✅ Approve / Reject Modals */}
      {selectedRequest && (
        <>
          <ApproveModal
            open={approveOpen}
            onClose={() => setApproveOpen(false)}
            onConfirm={confirmApprove}
            userName={`${selectedRequest.first_name} ${selectedRequest.last_name}`}
          />
          <RejectModal
            open={rejectOpen}
            onClose={() => setRejectOpen(false)}
            onConfirm={confirmReject}
            userName={`${selectedRequest.first_name} ${selectedRequest.last_name}`}
          />
        </>
      )}

      {/* ✅ Add Order Modal */}
      <AddOrderModal
        open={openModal}
        onClose={() => setOpenModal(false)}
        onSuccess={() => {
          setOpenModal(false);
          loadRequests();
        }}
      />
    </>
  );
}
