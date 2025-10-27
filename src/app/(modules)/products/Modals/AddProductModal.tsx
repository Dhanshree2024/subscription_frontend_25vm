"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/app/(common)/(components)/(models)/dialog";
import { Input } from "@/app/(common)/(components)/(models)/input";
import { Label } from "@/app/(common)/(components)/(models)/label";
import { Button } from "@/app/(common)/(components)/(models)/button";
import { toast } from "sonner";
import { addProduct, updateProduct, getProductById } from "../API/productAPI";

interface ProductModalProps {
  open: boolean;
  onClose: () => void;
  mode?: "add" | "edit" | "view";
  productId?: number | null;
  onSuccess?: () => void;
}

const initialFormState = {
  name: "",
  description: "",
  isActive: true,
  isDeleted: false,
};

export default function ProductModal({
  open,
  onClose,
  mode = "add",
  productId,
  onSuccess,
}: ProductModalProps) {
  const [formData, setFormData] = useState(initialFormState);
  const [loading, setLoading] = useState(false);

  // Fetch product if editing or viewing
  useEffect(() => {
    if ((mode === "edit" || mode === "view") && productId) {
      const loadProduct = async () => {
        try {
          setLoading(true);
          const product = await getProductById(productId);
          setFormData({
            name: product.name || "",
            description: product.description || "",
            isActive: product.isActive ?? true,
            isDeleted: product.isDeleted ?? false,
          });
        } catch (err: any) {
          toast.error("Failed to fetch product details.");
        } finally {
          setLoading(false);
        }
      };
      loadProduct();
    } else {
      setFormData(initialFormState);
    }
  }, [mode, productId]);

  const handleChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    try {
      setLoading(true);
      if (!formData.name.trim()) {
        toast.error("Product name is required.");
        return;
      }

      if (mode === "add") {
        await addProduct(formData);
        toast.success("Product added successfully!");
      } else if (mode === "edit" && productId) {
        await updateProduct(productId, formData);
        toast.success("Product updated successfully!");
      }

      if (onSuccess) onSuccess();
      // onClose();
    } catch (err: any) {
      toast.error(err.message || "Failed to save product.");
    } finally {
      setLoading(false);
    }
  };

  const isViewMode = mode === "view";

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-lg w-full">
        <DialogHeader>
          <DialogTitle>
            {mode === "edit" ? "Edit Product" : mode === "view" ? "View Product" : "Add Product"}
          </DialogTitle>
          <DialogDescription>
            {mode === "edit"
              ? "Update the product details below."
              : mode === "view"
              ? "View product details."
              : "Fill in the product details below."}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Product Name</Label>
            <Input
              value={formData.name}
              onChange={(e) => handleChange("name", e.target.value)}
              placeholder="Enter product name"
              disabled={isViewMode}
            />
          </div>

          <div className="space-y-2">
            <Label>Description</Label>
            <Input
              value={formData.description}
              onChange={(e) => handleChange("description", e.target.value)}
              placeholder="Enter description"
              disabled={isViewMode}
            />
          </div>
        </div>

        <DialogFooter className="mt-4">
          <Button variant="outline" onClick={onClose}>
            {isViewMode ? "Close" : "Cancel"}
          </Button>
          {!isViewMode && (
            <Button onClick={handleSave} disabled={loading}>
              {loading ? "Saving..." : mode === "edit" ? "Update" : "Save"}
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
