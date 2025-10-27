"use client";
import { useState } from "react";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/app/(common)/(components)/(models)/table";
import { Badge } from "@/app/(common)/(components)/(models)/badge";
import { Button } from "@/app/(common)/(components)/(models)/button";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel,
  DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/app/(common)/(components)/(models)/dropdown-menu";
import { Input } from "@/app/(common)/(components)/(models)/input";
import { Checkbox } from "@/app/(common)/(components)/(models)/checkbox";
import {
  Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter,
} from "@/app/(common)/(components)/(models)/card";
import { SortableTableHeader, RegularTableHeader } from "@/app/(common)/(components)/(models)/sortable-table-header";
import {
  Search, MoreVertical, Edit, Eye, Trash2,
} from "lucide-react";
import CommonPagination from "@/app/(common)/(components)/(models)/common-pagination";
import ProductModal from "../Modals/AddProductModal"; // ✅ unified modal

interface ProductListTableProps {
  data: any[];
  loading: boolean;
  totalPages: number;
  currentPage: number;
  itemsPerPage: number;
  totalItems: number;
  onPageChange: (page: number) => void;
  onItemsPerPageChange: (limit: number) => void;
  onDelete: (productId: number) => void;
  onRefresh: () => void;
}

export default function ProductListTable({
  data,
  loading,
  totalPages,
  currentPage,
  itemsPerPage,
  totalItems,
  onPageChange,
  onItemsPerPageChange,
  onDelete,
  onRefresh,
}: ProductListTableProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProducts, setSelectedProducts] = useState<Set<number>>(new Set());
  const [modalMode, setModalMode] = useState<"add" | "edit" | "view">("add");
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [modalOpen, setModalOpen] = useState(false);

  // Select single
  const handleSelectProduct = (id: number, checked: boolean) => {
    setSelectedProducts((prev) => {
      const updated = new Set(prev);
      checked ? updated.add(id) : updated.delete(id);
      return updated;
    });
  };

  // Select all
  const handleSelectAll = (checked: boolean) => {
    if (checked) setSelectedProducts(new Set(data.map((p) => p.productId)));
    else setSelectedProducts(new Set());
  };

  const getSelectionState = (): "all" | "some" | "none" => {
    if (selectedProducts.size === 0) return "none";
    if (selectedProducts.size === data.length) return "all";
    return "some";
  };

  const filteredData = data.filter(
    (p) =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.description?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Card>
      {/* <CardHeader>
        <CardTitle>Product Management</CardTitle>
        <CardDescription>View, edit, and manage product catalog.</CardDescription>
      </CardHeader> */}

      <CardContent>
        <div className="flex justify-between items-center mb-4 mt-4">
          <div className="relative w-80">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 h-10 border-2 border-gray-300 focus:border-blue-500"
            />
          </div>
          <Button
            onClick={() => {
              setSelectedProduct(null);
              setModalMode("add");
              setModalOpen(true);
            }}
          >
            + Add Product
          </Button>
        </div>

        <div className="border rounded-lg overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12">
                  <Checkbox
                    checked={getSelectionState() === "all"}
                    indeterminate={getSelectionState() === "some"}
                    onCheckedChange={handleSelectAll}
                  />
                </TableHead>
                <SortableTableHeader sortKey="name">Name</SortableTableHeader>
                <SortableTableHeader sortKey="description">Description</SortableTableHeader>
                <RegularTableHeader align="right">Actions</RegularTableHeader>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={4} className="text-center py-4">
                    Loading products...
                  </TableCell>
                </TableRow>
              ) : filteredData.length > 0 ? (
                filteredData.map((product) => (
                  <TableRow key={product.productId}>
                    <TableCell>
                      <Checkbox
                        checked={selectedProducts.has(product.productId)}
                        onCheckedChange={(checked) =>
                          handleSelectProduct(product.productId, checked as boolean)
                        }
                      />
                    </TableCell>
                    <TableCell className="font-medium">{product.name}</TableCell>
                    <TableCell>{product.description || "—"}</TableCell>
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
                              setSelectedProduct(product);
                              setModalMode("view");
                              setModalOpen(true);
                            }}
                          >
                            <Eye className="h-4 w-4 mr-2" /> View
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => {
                              setSelectedProduct(product);
                              setModalMode("edit");
                              setModalOpen(true);
                            }}
                          >
                            <Edit className="h-4 w-4 mr-2" /> Edit
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            onClick={() => onDelete(product.productId)}
                            className="text-red-600"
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
                  <TableCell colSpan={4} className="text-center py-4">
                    No products found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        {/* Unified Product Modal for Add/Edit/View */}
        <ProductModal
          open={modalOpen}
          mode={modalMode}
          productId={selectedProduct?.productId || null}
          onClose={() => {
            setModalOpen(false);
            setSelectedProduct(null);
          }}
          onSuccess={() => {
            setModalOpen(false);
            setSelectedProduct(null);
            onRefresh();
          }}
        />
      </CardContent>

      <CardFooter>
        <CommonPagination
          currentPage={currentPage}
          totalPages={totalPages}
          itemsPerPage={itemsPerPage}
          totalItems={totalItems}
          onPageChange={onPageChange}
          onItemsPerPageChange={onItemsPerPageChange}
        />
      </CardFooter>
    </Card>
  );
}
