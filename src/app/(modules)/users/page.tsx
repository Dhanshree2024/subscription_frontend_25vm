"use client";

import { useEffect, useState } from "react";
import UsersListTable from "./Components/usersList"; // renamed for clarity
import {
  getAllUsers,
  deleteUsers,
} from "./API/usersAPI";
import { toast } from "sonner";
import { Button } from "@/app/(common)/(components)/(models)/button";
import DeleteModal from "../pricing/Modals/deleteModal";

export default function UsersPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [totalItems, setTotalItems] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  // ✅ Delete Modal state
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [userToDelete, setUserToDelete] = useState<number | null>(null);

  const totalPages = Math.ceil(totalItems / itemsPerPage);

  // ✅ Fetch users list
 const loadUsers = async () => {
  try {
    setLoading(true);
    const res = await getAllUsers({
      page: currentPage,
      limit: itemsPerPage,
      search: searchTerm,
      status: statusFilter,
    });

    const data = res?.data || [];
    console.log("Users data 1:",data);
    setUsers(data);
    setTotalItems(res?.total || data.length || 0);
  } catch (err: any) {
    toast.error("Failed to load users");
  } finally {
    setLoading(false);
  }
};


  // ✅ Open delete modal
  const handleDeleteClick = (userId: number) => {
    setUserToDelete(userId);
    setDeleteModalOpen(true);
  };

  // ✅ Confirm delete (send user_id)
  const handleConfirmDelete = async () => {
    if (!userToDelete) return;
    try {
      setDeleteLoading(true);

      // ✅ Sending { user_id } instead of plain id
      await deleteUsers({ user_id: userToDelete });

      toast.success("User deleted successfully");
      setDeleteModalOpen(false);
      setUserToDelete(null);
      loadUsers();
    } catch (err: any) {
      toast.error("Failed to delete user");
    } finally {
      setDeleteLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, [currentPage, itemsPerPage, searchTerm, statusFilter]);

  return (
    <>
      <div className="p-2">
        {/* Heading */}
        <div className="mb-6">
          <h2 className="text-2xl font-semibold text-text-primary">
            User Management
          </h2>
          <p className="text-text-secondary">
            Manage users in the system
          </p>
        </div>
      </div>

      {/* User Table */}
      <UsersListTable
        data={users}
        loading={loading}
        totalPages={totalPages}
        currentPage={currentPage}
        itemsPerPage={itemsPerPage}
        totalItems={totalItems}
        onPageChange={setCurrentPage}
        onItemsPerPageChange={setItemsPerPage}
        onDelete={handleDeleteClick}
      />

      {/* Delete Modal */}
      <DeleteModal
        open={deleteModalOpen}
        onOpenChange={setDeleteModalOpen}
        onConfirm={handleConfirmDelete}
        loading={deleteLoading}
      />
    </>
  );
}
