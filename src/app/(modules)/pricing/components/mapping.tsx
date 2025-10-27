"use client";

import { useEffect, useState } from "react";
import {
  Card,
  CardContent, CardFooter
} from "@/app/(common)/(components)/(models)/card";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableCell,
} from "@/app/(common)/(components)/(models)/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/app/(common)/(components)/(models)/dropdown-menu";
import { Button } from "@/app/(common)/(components)/(models)/button";
import { Input } from "@/app/(common)/(components)/(models)/input";
import { Badge } from "@/app/(common)/(components)/(models)/badge";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/app/(common)/(components)/(models)/select";
import {
  Plus,
  Search,
  MoreVertical,
  Edit,
  Trash2,
} from "lucide-react";
import CommonPagination from "@/app/(common)/(components)/(models)/common-pagination";
import MappingModal from "../Modals/mappingModal";
import { fetchMapping, deleteMapping } from "../API/mappingAPI"; // updated API call
import { SortableTableHeader, RegularTableHeader } from "@/app/(common)/(components)/(models)/sortable-table-header";
import DeleteModal from "../Modals/deleteModal";
import { toast } from "sonner";
import { getActivePlans } from "../API/mappingAPI";
import { fetchProduct } from "../API/plansAPI";

export default function Mapping() {
  const [searchTerm, setSearchTerm] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [filterStatus, setFilterStatus] =
    useState<"All" | "Active" | "Inactive">("All");
  const [mappings, setMappings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editMappingData, setEditMappingData] = useState<any>(null);
  const [selectedMapping, setSelectedMapping] = useState<any>(null);
  // pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [totalItems, setTotalItems] = useState(0);
  // delete
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteSuccess, setDeleteSuccess] = useState(false);
  const [editMappingId, setEditMappingId] = useState<number | undefined>(undefined);
  const [products, setProducts] = useState<any[]>([]);
  const [plans, setPlans] = useState<any[]>([]);
  const [filterProductId, setFilterProductId] = useState<number | null>(null);
  const [filterPlanId, setFilterPlanId] = useState<number | null>(null);


  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetchMapping(
        currentPage,
        itemsPerPage,
        searchTerm,
        filterStatus,
        filterProductId, // pass selected product
        filterPlanId     // pass selected plan
      );
      setMappings(res.data || []);
      setTotalItems(res.total || 0);
    } catch (err) {
      toast.error("Error fetching mappings");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [currentPage, itemsPerPage, searchTerm, filterStatus, filterProductId, filterPlanId]);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await fetchProduct(); // imported from API
        setProducts(data);
      } catch (err) {
        console.error("Error fetching products:", err);
        toast.error("Failed to load products");
      }
    };
    loadProducts();
  }, []);

  useEffect(() => {
    const loadPlans = async () => {
      if (!filterProductId) {
        setPlans([]);
        setFilterPlanId(null);
        return;
      }
      try {
        const data = await getActivePlans(filterProductId); // or getPlansWithProduct
        setPlans(data);
      } catch (err) {
        console.error("Error fetching plans:", err);
        toast.error("Failed to load plans for selected product");
      }
    };
    loadPlans();
  }, [filterProductId]);



  const handleDelete = async () => {
    if (!selectedMapping) return;
    try {
      setDeleting(true);
      await deleteMapping(selectedMapping.mapping_id);
      toast.success("Mapping deleted successfully!");
      setDeleteSuccess(true);
      await fetchData();
    } catch (err) {
      toast.error("Error deleting mapping");
    } finally {
      setDeleting(false);
      setShowDeleteModal(false);
    }
  };

  const handleAddNew = () => {
    setEditMappingData(null);
    setShowModal(true);
  };

  const handleEdit = (mappingId: number) => {
    setEditMappingData(mappingId); // store just the id
    setShowModal(true);
  };
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-text-primary">
            Plans ↔ Features Mapping
          </h3>
          <p className="text-text-secondary">
            Manage mapping of features with plans.
          </p>
        </div>
        <Button onClick={() => setShowModal(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Add New Mapping
        </Button>
      </div>

      <Card>
        <CardContent className="pt-6">
          {/* search + filter */}
          {/* <div className="flex items-center gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-text-muted" />
              <Input
                placeholder="Search mappings..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1); // reset to first page on new search
                }}
                className="pl-10 border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <Select
              value={filterStatus}
              onValueChange={(value: "All" | "Active" | "Inactive") => {
                setFilterStatus(value);
                setCurrentPage(1); // reset page on filter change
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
          </div> */}
          <div className="flex items-center gap-4 mb-6">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-text-muted" />
              <Input
                placeholder="Search mappings..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1); // reset to first page on new search
                }}
                className="pl-10 border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
            </div>

            {/* Status Filter */}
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

            {/* Product Filter */}
            <Select
              value={filterProductId?.toString() || "all"}
              onValueChange={(val) => {
                setFilterProductId(val === "all" ? null : Number(val));
                setCurrentPage(1);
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

            {/* Plan Filter */}
            <Select
              value={filterPlanId?.toString() || "all"}
              onValueChange={(val) => {
                setFilterPlanId(val === "all" ? null : Number(val));
                setCurrentPage(1);
              }}
              disabled={!filterProductId}
            >
              <SelectTrigger className="w-[150px] border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500">
                <SelectValue placeholder="Filter Plan" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Plans</SelectItem>
                {plans.map((p) => (
                  <SelectItem key={p.id} value={p.id.toString()}>
                    {p.name}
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
                  <SortableTableHeader sortKey="product">
                    Product
                  </SortableTableHeader>
                  <SortableTableHeader sortKey="plan">
                    Plan
                  </SortableTableHeader>
                  <SortableTableHeader sortKey="feature"> 
                    Feature
                  </SortableTableHeader>
                  <SortableTableHeader sortKey="limit">
                    Limit
                  </SortableTableHeader>
                  <SortableTableHeader sortKey="createdAt">
                    Created
                  </SortableTableHeader>
                  <SortableTableHeader sortKey="status">
                    Status
                  </SortableTableHeader>
                  <RegularTableHeader align="right">
                    Actions
                  </RegularTableHeader>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-4">
                      Loading mappings...
                    </TableCell>
                  </TableRow>
                ) : mappings.length > 0 ? (
                  mappings.map((map) => (
                    <TableRow key={map.mapping_id}>
                      <TableCell>{map.product?.name}</TableCell>
                      {/* Plan Name */}
                      <TableCell>{map.plan?.name}</TableCell>
                      {/* Feature Name */}
                      <TableCell>{map.feature_name}</TableCell>
                      {/* Limit (feature_value) */}
                      <TableCell>{map.feature_value}</TableCell>

                      {/* Created Date */}

                      <TableCell>{new Date(map.created_at).toLocaleDateString("en-GB")}</TableCell>

                      {/* Plan Status */}
                      <TableCell>
                        <Badge
                          variant={map?.mapping_status === "Active" ? "default" : "secondary"}
                        >
                          {map?.mapping_status}
                        </Badge>
                      </TableCell>

                      {/* Actions */}
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuItem onClick={() => handleEdit(map.mapping_id)}>
                              <Edit className="h-4 w-4 mr-2" /> Edit
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                              className="text-red-600"
                              onClick={() => {
                                setSelectedMapping(map);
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
                      No mappings found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>

            </Table>
          </div>

          {/* pagination */}
          <CommonPagination
            currentPage={currentPage}
            totalPages={Math.ceil(totalItems / itemsPerPage)}
            itemsPerPage={itemsPerPage}
            totalItems={totalItems}
            onPageChange={setCurrentPage}
            onItemsPerPageChange={setItemsPerPage}
          />
        </CardContent>
      </Card>

      {/* Modal */}
      {/* Modal */}
      {/* <MappingModal
        open={showModal}
        onClose={() => setShowModal(false)}
        mappingId={editMappingData} // pass the mapping ID
        onSuccess={async () => {
          await fetchData(); // reload table after success
          setShowModal(false); // close modal
          setEditMappingData(null); // reset edit data
        }}
      /> */}
      <MappingModal
        open={showModal}
        onClose={() => setShowModal(false)}
        mappingId={editMappingData}
        onSuccess={fetchData} // reload table after add/update
      />
      {/* Delete Modal */}
      <DeleteModal
        open={showDeleteModal}
        onOpenChange={setShowDeleteModal}
        onConfirm={handleDelete}
        title="Delete Mapping"
        description={`Are you sure you want to delete mapping of "${selectedMapping?.feature_name}"?`}
        loading={deleting}
        success={deleteSuccess}
      />
    </div>
  );
}
