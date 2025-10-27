"use client";

import { useState, useEffect } from "react";
import { Button } from "@/app/(common)/(components)/(models)/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/app/(common)/(components)/(models)/dialog";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/app/(common)/(components)/(models)/select";
import { Input } from "@/app/(common)/(components)/(models)/input";
import { Label } from "@/app/(common)/(components)/(models)/label";
import { createFeature, updateFeature, getFeatureDetails } from "../API/featuresAPI"; 
import { Checkbox } from "@/app/(common)/(components)/(models)/checkbox";
import { fetchProduct } from "../API/plansAPI";

export default function FeatureModal({
  open,
  onOpenChange,
  editFeatureId, // pass only ID now
  onSuccess,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  editFeatureId?: number;
  onSuccess?: () => void; 
}) {
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState<any[]>([]);

  const [featureFormData, setFeatureFormData] = useState({
    name: "",
    description: "",
    default_value: "",
    set_limit: false,
    product_id: "",
  });

    useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await fetchProduct();
        setProducts(data);
      } catch (err) {
        console.error("Error fetching products:", err);
      }
    };
    loadProducts();
  }, []);
  // 🔹 Fetch details when editing
  useEffect(() => {
    const fetchDetails = async () => {
      if (editFeatureId && open) {
        setLoading(true);
        try {
          const data = await getFeatureDetails(editFeatureId);
          setFeatureFormData({
            name: data.feature_name || "",
            description: data.description || "",
            default_value: data.default_value || "",
            set_limit: data.set_limit ?? false,
            product_id: data.product_id?.toString() || "", 
          });
        } catch (err) {
          console.error("Error fetching feature details:", err);
        } finally {
          setLoading(false);
        }
      } else {
        // reset form when adding new
        setFeatureFormData({ name: "", description: "", default_value: "",    set_limit: false, product_id: "" });
      }
    };

    fetchDetails();
  }, [editFeatureId, open]);

  const handleSave = async () => {
    try {
      if (editFeatureId) {
        // 🔹 Update existing feature
        await updateFeature(editFeatureId, featureFormData);
      } else {
        // 🔹 Create new feature
        const payload = {
          feature_name: featureFormData.name,
          description: featureFormData.description,
          // default_value: featureFormData.default_value,
          default_value: featureFormData.set_limit ? featureFormData.default_value : null,
           product_id: Number(featureFormData.product_id),
        };
        await createFeature(payload);
      }
      if (onSuccess) onSuccess();

      onOpenChange(false);
      setFeatureFormData({ name: "", description: "", default_value: "", set_limit: false, product_id: ""  });
    } catch (err) {
      console.error("Save feature error:", err);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{editFeatureId ? "Edit Feature" : "Add New Feature"}</DialogTitle>
          <DialogDescription>
            {editFeatureId
              ? "Update the feature details below."
              : "Create a new feature and assign details below."}
          </DialogDescription>
        </DialogHeader>

        {loading ? (
          <p className="text-center py-6">Loading feature details...</p>
        ) : (
          <div className="grid gap-4 py-4">
            {/* ✅ Product Dropdown */}
            <div className="grid grid-cols-4 items-center gap-4">
  <Label htmlFor="product" className="text-right">
    Product
  </Label>

  <div className="col-span-3">
    <Select
      value={featureFormData.product_id || ""}
      onValueChange={(value) =>
        setFeatureFormData({ ...featureFormData, product_id: value })
      }
    >
      <SelectTrigger className="h-9 border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500">
        <SelectValue placeholder="Select Product" />
      </SelectTrigger>
      <SelectContent>
        {products.length > 0 ? (
          products.map((prod) => (
            <SelectItem key={prod.productId} value={String(prod.productId)}>
              {prod.name}
            </SelectItem>
          ))
        ) : (
          <div className="p-2 text-gray-500 text-sm">No products found</div>
        )}
      </SelectContent>
    </Select>
  </div>
</div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="feature-name" className="text-right">
                Name
              </Label>
              <Input
                id="feature-name"
                value={featureFormData.name}
                onChange={(e) =>
                  setFeatureFormData({ ...featureFormData, name: e.target.value })
                }
                className="col-span-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="feature-desc" className="text-right">
                Description
              </Label>
              <Input
                id="feature-desc"
                value={featureFormData.description}
                onChange={(e) =>
                  setFeatureFormData({ ...featureFormData, description: e.target.value })
                }
                className="col-span-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
              />
            </div>
                        {/* Set Limit Checkbox */}
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="feature-limit" className="text-right">
                Set Limit
              </Label>
              <Checkbox
                id="feature-limit"
                checked={featureFormData.set_limit}
                onCheckedChange={(val) =>
                  setFeatureFormData({ ...featureFormData, set_limit: !!val })
                }
                className="col-span-3"
              />
            </div>
            {featureFormData.set_limit && (
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="feature-value" className="text-right">
                  Default Value
                </Label>
                <Input
                  id="feature-value"
                  value={featureFormData.default_value}
                  onChange={(e) =>
                    setFeatureFormData({
                      ...featureFormData,
                      default_value: e.target.value,
                    })
                  }
                  className="col-span-3"
                />
              </div>
            )}
          </div>
        )}

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={loading}>
            {editFeatureId ? "Update Feature" : "Save Feature"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
