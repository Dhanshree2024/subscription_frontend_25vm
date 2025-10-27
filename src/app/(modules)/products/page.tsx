"use client";

import { useEffect, useState } from "react";
import ProductListTable from "./components/productComponent"; // adjust path
import { fetchProducts as fetchProductsAPI, deleteProduct } from "./API/productAPI";
import { toast } from "sonner";
import { Button } from "@/app/(common)/(components)/(models)/button";
import DeleteModal from "../pricing/Modals/deleteModal";
export default function ProductsPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [totalItems, setTotalItems] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  // ✅ Delete Modal state
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [productToDelete, setProductToDelete] = useState<number | null>(null);

  const totalPages = Math.ceil(totalItems / itemsPerPage);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const res = await fetchProductsAPI({
        page: currentPage,
        limit: itemsPerPage,
        search: searchTerm,
        status: statusFilter,
      });

      const data = res?.data || [];
      setProducts(data);
      setTotalItems(res?.total || data.length || 0);
    } catch (err: any) {
      toast.error("Failed to load products");
    } finally {
      setLoading(false);
    }
  };
  // ✅ Open delete modal
  const handleDeleteClick = (id: number) => {
    setProductToDelete(id);
    setDeleteModalOpen(true);
  };

    // ✅ Confirm delete
  const handleConfirmDelete = async () => {
    if (!productToDelete) return;
    try {
      setDeleteLoading(true);
      await deleteProduct(productToDelete);
      toast.success("Product deleted successfully");
      setDeleteModalOpen(false);
      setProductToDelete(null);
      loadProducts();
    } catch (err: any) {
      toast.error("Failed to delete product");
    } finally {
      setDeleteLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, [currentPage, itemsPerPage, searchTerm, statusFilter]);

  return (
    <>
    <div className="p-2">
      {/* Heading */}
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-text-primary">Product Management</h2>
        <p className="text-text-secondary">Manage products</p>
      </div>


    </div>
          {/* Product Table */}
      <ProductListTable
        data={products}
        loading={loading}
        totalPages={totalPages}
        currentPage={currentPage}
        itemsPerPage={itemsPerPage}
        totalItems={totalItems}
        onPageChange={setCurrentPage}
        onItemsPerPageChange={setItemsPerPage}
        onDelete={handleDeleteClick}
        onRefresh={loadProducts}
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
