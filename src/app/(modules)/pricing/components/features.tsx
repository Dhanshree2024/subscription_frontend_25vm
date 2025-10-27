"use client";

import { useEffect, useState } from "react";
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
import FeatureModal from "../Modals/featureModal";   // ✅ Correct import
import { fetchFeatures } from "../API/featuresAPI";
import CommonPagination from "@/app/(common)/(components)/(models)/common-pagination";
import DeleteModal from "../Modals/deleteModal";
import { deleteFeature } from "../API/featuresAPI";
import { toast } from "sonner";
import { fetchProduct } from "../API/plansAPI";
export default function Features() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState<"All" | "Active" | "Inactive">("All");

  const [showFeatureDialog, setShowFeatureDialog] = useState(false);
  const [editFeatureData, setEditFeatureData] = useState<any>(null);
  const [selectedFeatureId, setSelectedFeatureId] = useState<number | undefined>();

  const [features, setFeatures] = useState<any[]>([]); // ✅ store API data
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [totalItems, setTotalItems] = useState(0);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedFeature, setSelectedFeature] = useState<any>(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteSuccess, setDeleteSuccess] = useState(false);

  const [products, setProducts] = useState<any[]>([]);
  const [filterProductId, setFilterProductId] = useState<number | null>(null);

  const handleDelete = async () => {
    try {
      setDeleting(true);
      await deleteFeature(selectedFeature.feature_id);
      toast.success("Feature deleted successfully!");
      setDeleteSuccess(true); // ✅ show success
      // reload list here
      const res = await fetchFeatures(currentPage, itemsPerPage, searchTerm, filterStatus);
      setFeatures(res.data);
      setTotalItems(res.total);
    } catch (err) {
      toast.error("Error deleting feature.");
    } finally {
      setDeleting(false);
    }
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


  // ✅ fetch features on mount
  useEffect(() => {
    const loadFeatures = async () => {
      setLoading(true);
      const res = await fetchFeatures(currentPage, itemsPerPage, searchTerm, filterStatus, filterProductId);
      setFeatures(res.data);
      setTotalItems(res.total);
      setLoading(false);
    };
    loadFeatures();
  }, [currentPage, itemsPerPage, searchTerm, filterStatus, filterProductId]);

  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const handleAddNew = () => {
    setEditFeatureData(null); // ensure modal is in "Add" mode
    setShowFeatureDialog(true);
  };

  const handleEdit = (id: number) => {
    setSelectedFeatureId(id);
    setShowFeatureDialog(true);
  };
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-text-primary">Feature Management</h3>
          <p className="text-text-secondary">Manage different features.</p>
        </div>
        <Button onClick={handleAddNew}>
          <Plus className="h-4 w-4 mr-2" />
          Add New Feature
        </Button>
      </div>

      {/* Table Section */}
      <Card>
        <CardContent className="pt-6">
          {/* search + filter */}
          <div className="flex items-center gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-text-muted" />
              <Input
                placeholder="Search features..."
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
                  <SortableTableHeader sortKey="product_name">Product Name</SortableTableHeader>
                  <SortableTableHeader sortKey="name">Feature Name</SortableTableHeader>
                  <SortableTableHeader sortKey="description">Description</SortableTableHeader>
                  <SortableTableHeader sortKey="createdAt">Created</SortableTableHeader>
                  <SortableTableHeader sortKey="isActive">Status</SortableTableHeader>
                  <RegularTableHeader align="right">Actions</RegularTableHeader>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-4">
                      Loading features...
                    </TableCell>
                  </TableRow>
                ) : features.length > 0 ? (
                  features.map((f) => (
                    <TableRow key={f.feature_id}>
                      <TableCell>{f.product?.name || "—"}</TableCell>
                      <TableCell>{f.feature_name}</TableCell>
                      <TableCell>{f.description}</TableCell>
                      <TableCell>{new Date(f.created_at).toLocaleDateString("en-GB")}</TableCell>
                      <TableCell>
                        <Badge variant={f.is_active ? "default" : "secondary"}>
                          {f.is_active ? "Active" : "Inactive"}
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
                            <DropdownMenuItem onClick={() => {
                              setSelectedFeatureId(f.feature_id);
                              setShowFeatureDialog(true);
                            }}>
                              <Edit className="h-4 w-4 mr-2" /> Edit
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                              className="text-red-600"
                              onClick={() => {
                                setSelectedFeature(f);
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
                      No features found.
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

      {/* Modal */}
      <FeatureModal open={showFeatureDialog} onOpenChange={setShowFeatureDialog} editFeatureId={selectedFeatureId} onSuccess={async () => {
        const res = await fetchFeatures(currentPage, itemsPerPage, searchTerm, filterStatus);
        setFeatures(res.data);
        setTotalItems(res.total);
      }} />
      {/* Reusable delete modal */}
      <DeleteModal
        open={showDeleteModal}
        onOpenChange={setShowDeleteModal}
        onConfirm={handleDelete}
        title="Delete Feature"
        description={`Are you sure you want to delete "${selectedFeature?.feature_name}"?`}
        loading={deleting}
        success={deleteSuccess}
      />
    </div>
  );
}
