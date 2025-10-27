"use client";

import { useState, useEffect } from "react";
import { Button } from "@/app/(common)/(components)/(models)/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription
} from "@/app/(common)/(components)/(models)/dialog";
import { Input } from "@/app/(common)/(components)/(models)/input";
import { Label } from "@/app/(common)/(components)/(models)/label";
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/app/(common)/(components)/(models)/select";
import { toast } from "sonner";
import { MultiSelect } from "@/app/(common)/(components)/(models)/multiple-select";
import {
  getActiveFeatures,
  getActivePlans,
  createMapping,
  updateMapping,
  getMappingDetails,
  getPlansWithProduct,
  getFeaturesWithProduct
} from "../API/mappingAPI";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuItem
} from '@/app/(common)/(components)/(models)/dropdown-menu';
import { ChevronDown } from 'lucide-react';
import { Checkbox } from "@/app/(common)/(components)/(models)/checkbox";
import { fetchProduct } from "../API/plansAPI";
type FeatureType = { id: number; name: string; limit: boolean; limitValue?: string; };
type PlanType = { id: number; name: string };

type MappingPayload = {
  product_id?: number;
  plan_id: number;
  features: FeatureType[];
  trialFeatures?: FeatureType[];
  status: "Active" | "Inactive";
};

type MappingModalProps = {
  open: boolean;
  onClose: () => void;
  mappingId?: number;
  onSuccess?: () => void;
};

export default function MappingModal({ open, onClose, mappingId, onSuccess }: MappingModalProps) {
  const [plans, setPlans] = useState<PlanType[]>([]);
  const [features, setFeatures] = useState<{ id: number; name: string }[]>([]);
  const [formData, setFormData] = useState<MappingPayload>({
    plan_id: 0,
    features: [],
    trialFeatures: [],
    status: "Active",
  });
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [products, setProducts] = useState<any[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<number | null>(null);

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

  useEffect(() => {
    if (!open) return;

    setLoading(true);
    const fetchData = async () => {
      try {
        const [fRaw, p] = await Promise.all([getActiveFeatures(), getActivePlans()]);

        // 🔹 Preserve limit flag from backend
        const f = fRaw.map((feat: any) => {
          console.log("feat.limit:", feat.limit, "full feature:", feat);
          return {
            id: feat.id || feat.feature_id,
            name: feat.name || feat.feature_name,
            limit: feat.limit,      // <-- true / false from backend
            limitValue: "",         // <-- user-entered value (init empty)
          };
        });

        setFeatures(f);
        setPlans(p);

        if (mappingId) {
          const data = await getMappingDetails(mappingId); // 🔥 fetch API

          setFormData({
            plan_id: data.plan_id,
            features: [
              {
                id: data.feature_id,
                name: data.feature_name,
                limit: data.limit,               // keep backend flag
                limitValue: data.feature_value,  // load saved value
              },
            ],
            trialFeatures: data.trial_features?.map((f: any) => ({
              id: f.feature_id,
              name: f.feature_name,
              limit: f.limit,
              limitValue: f.limit_value,
            })) || [],
            status: data.status,
            product_id: data.product_id
          });
        }
      } catch (err) {
        console.error(err);
        toast.error("Failed to load data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [open, mappingId]);
const selectedPlan = plans.find(p => p.id === formData.plan_id);


  const handleSave = async () => {
    if (
      !formData.product_id ||
      !formData.plan_id ||
      formData.features.length === 0 ||
      formData.features.some(f => f.limit && !f.limitValue) ||
       formData.trialFeatures?.some(f => f.limit && !f.limitValue)
    ) {
      toast.error("Please select plan, features and enter all limits.");
      return;
    }


    try {
      setSaving(true);

      if (mappingId) {
        // 🔹 Update: only one entry at a time
        const feature = formData.features[0]; // take the first (or selected one)
        const payload = {
          mapping_id: mappingId,
           product_id: formData.product_id,
          plan_id: formData.plan_id,
          feature_id: feature.id,
          limit: feature.limitValue,
          status: formData.status,
        };

        await updateMapping(payload);
        toast.success("Mapping updated successfully!");
      } else {
        // 🔹 Create: send bulk features
        const payload = {
          product_id: formData.product_id,
          plan_id: formData.plan_id,
          status: formData.status,
          features: formData.features.map(f => ({
            feature_id: f.id,
            limit: f.limitValue,
          })),
          trial_features: formData.trialFeatures?.map(f => ({
            feature_id: f.id,
            limit: f.limitValue,
          })),
        };

        await createMapping(payload);
        toast.success("Mapping created successfully!");
      }

      onClose();
      onSuccess?.();
      setFormData({ product_id: undefined, plan_id: 0, features: [], trialFeatures: [], status: "Active" });
    } catch (err) {
      console.error(err);
      toast.error("Failed to save mapping");
    } finally {
      setSaving(false);
    }
  };


  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-[90vw] sm:max-w-[1200px] w-full h-auto max-h-[90vh] flex flex-col">
        {/* Header */}
        <DialogHeader className="pb-2">
          <DialogTitle>{mappingId ? "Edit Mapping" : "Add New Mapping"}</DialogTitle>
          <DialogDescription className="text-sm">
            {mappingId
              ? "Update the feature-plan mapping below."
              : "Link a feature with a plan and configure its limit."}
          </DialogDescription>
        </DialogHeader>

        {/* Main Content */}
        {/* ================= MAIN CONTENT ================= */}
<div className="overflow-y-auto px-4 pb-2">
  {/* ======= Top Row (Product, Plan, Features, Trial Features) ======= */}
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
    {/* Product Selector */}
    <div className="flex flex-col">
      <Label className="mb-1">Product</Label>
      <Select
        value={formData.product_id ? formData.product_id.toString() : ""}
        onValueChange={async (val) => {
          const productId = Number(val);
          setFormData((prev) => ({
            ...prev,
            product_id: productId,
            plan_id: 0,
            features: [],
            trialFeatures: [],
          }));

          try {
            setLoading(true);
            const [plansData, featuresData] = await Promise.all([
              getPlansWithProduct(productId),
              getFeaturesWithProduct(productId),
            ]);

            setPlans(plansData);
            setFeatures(
              featuresData.map((feat: any) => ({
                id: feat.id || feat.feature_id,
                name: feat.name || feat.feature_name,
                limit: feat.limit || false,
                limitValue: "",
              }))
            );
          } catch (err) {
            console.error(err);
            toast.error("Failed to load plans or features for the selected product");
          } finally {
            setLoading(false);
          }
        }}
      >
        <SelectTrigger className="w-full border border-gray-300 rounded-md">
          <SelectValue placeholder="Select product" />
        </SelectTrigger>
        <SelectContent>
          {products.map((prod) => (
            <SelectItem key={prod.productId} value={prod.productId.toString()}>
              {prod.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>

    {/* Plan Selector */}
    <div className="flex flex-col">
      <Label className="mb-1">Plan</Label>
      <Select
        value={formData.plan_id ? formData.plan_id.toString() : ""}
        onValueChange={(val) =>
          setFormData((prev) => ({ ...prev, plan_id: Number(val) }))
        }
        disabled={!formData.product_id || loading}
      >
        <SelectTrigger className="w-full border border-gray-300 rounded-md">
          <SelectValue placeholder="Select plan" />
        </SelectTrigger>
        <SelectContent>
          {plans.map((p) => (
            <SelectItem key={p.id} value={p.id.toString()}>
              {p.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>

    {/* Features */}
    <div className="flex flex-col">
      <Label className="mb-1">Features</Label>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            className="h-9 w-full justify-between border border-gray-300 text-left font-normal bg-white"
          >
            <span className="text-sm text-gray-700 truncate">
              {formData.features.length === 0
                ? "Select features"
                : formData.features.length === 1
                ? features.find(f => f.id === formData.features[0].id)?.name
                : `${formData.features.length} features selected`}
            </span>
            <ChevronDown className="h-4 w-4 text-gray-500 shrink-0" />
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent className="w-full min-w-[200px] bg-white border border-gray-200 shadow-md rounded-md">
          <div className="flex items-center space-x-2 px-2 py-1">
            <Checkbox
              id="select-all-features"
              checked={formData.features.length === features.length}
              onCheckedChange={(checked) => {
                setFormData((prev) => ({
                  ...prev,
                  features: checked
                    ? features.map((f) => ({ ...f, limitValue: "" }))
                    : [],
                }));
              }}
              className="h-4 w-4"
            />
            <Label htmlFor="select-all-features" className="text-sm cursor-pointer">
              Select All
            </Label>
          </div>

          {features.map((feature) => {
            const isChecked = formData.features.some(f => f.id === feature.id);
            return (
              <div
                key={feature.id}
                className="flex items-center space-x-2 px-2 py-1 hover:bg-gray-50 rounded"
              >
                <Checkbox
                  id={`feature-${feature.id}`}
                  checked={isChecked}
                  onCheckedChange={(checked) => {
                    setFormData((prev) => ({
                      ...prev,
                      features: checked
                        ? [...prev.features, { ...feature, limitValue: "" }]
                        : prev.features.filter(f => f.id !== feature.id),
                    }));
                  }}
                  className="h-4 w-4"
                />
                <Label
                  htmlFor={`feature-${feature.id}`}
                  className="text-sm cursor-pointer flex-1 text-gray-700"
                >
                  {feature.name}
                </Label>
              </div>
            );
          })}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>

    {/* Trial Features */}
    {selectedPlan?.set_trial && (
    <div className="flex flex-col">
      <Label className="mb-1">Trial Features</Label>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            className="h-9 w-full justify-between border border-gray-300 text-left font-normal bg-white"
          >
            <span className="text-sm text-gray-700 truncate">
              {formData.trialFeatures?.length === 0
                ? "Select trial features"
                : formData.trialFeatures?.length === 1
                ? features.find(f => f.id === formData.trialFeatures[0].id)?.name
                : `${formData.trialFeatures?.length} features selected`}
            </span>
            <ChevronDown className="h-4 w-4 text-gray-500 shrink-0" />
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent className="w-full min-w-[200px] bg-white border border-gray-200 shadow-md rounded-md">
          <div className="flex items-center space-x-2 px-2 py-1">
            <Checkbox
              id="select-all-trial-features"
              checked={formData.trialFeatures?.length === features.length}
              onCheckedChange={(checked) => {
                setFormData(prev => ({
                  ...prev,
                  trialFeatures: checked
                    ? features.map(f => ({ ...f, limitValue: "" }))
                    : [],
                }));
              }}
              className="h-4 w-4"
            />
            <Label htmlFor="select-all-trial-features" className="text-sm cursor-pointer">
              Select All
            </Label>
          </div>

          {features.map((feature) => {
            const isChecked = formData.trialFeatures?.some(f => f.id === feature.id);
            return (
              <div
                key={feature.id}
                className="flex items-center space-x-2 px-2 py-1 hover:bg-gray-50 rounded"
              >
                <Checkbox
                  id={`trial-feature-${feature.id}`}
                  checked={isChecked}
                  onCheckedChange={(checked) => {
                    setFormData(prev => ({
                      ...prev,
                      trialFeatures: checked
                        ? [...(prev.trialFeatures || []), { ...feature, limitValue: "" }]
                        : prev.trialFeatures?.filter(f => f.id !== feature.id),
                    }));
                  }}
                  className="h-4 w-4"
                />
                <Label
                  htmlFor={`trial-feature-${feature.id}`}
                  className="text-sm cursor-pointer flex-1 text-gray-700"
                >
                  {feature.name}
                </Label>
              </div>
            );
          })}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
    )}
  </div>

  {/* ======= Normal Feature Limits ======= */}
  <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
    {formData.features.map(f => (
      <div key={f.id} className="flex flex-col">
        <Label className="mb-1 text-sm">{f.name} Limit</Label>
        {f.limit ? (
          <Input
            value={f.limitValue || ""}
            onChange={e => {
              const value = e.target.value;
              setFormData(prev => ({
                ...prev,
                features: prev.features.map(feat =>
                  feat.id === f.id ? { ...feat, limitValue: value } : feat
                ),
              }));
            }}
            className="border border-gray-300 rounded-md"
            placeholder="Enter feature limit"
          />
        ) : (
          <span className="text-gray-400">-</span>
        )}
      </div>
    ))}
  </div>

  {/* ======= Trial Feature Limits ======= */}
  {formData.trialFeatures?.length > 0 && (
    <>
        {/* Divider and Heading */}
    <hr className="my-6 border-t border-gray-300" />
    <h3 className="text-lg font-semibold text-gray-800 mb-2">Trial Features</h3>

    <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
      {formData.trialFeatures.map(f => (
        <div key={f.id} className="flex flex-col">
          <Label className="mb-1 text-sm">{f.name} Limit (Trial)</Label>
          {f.limit ? (
            <Input
              value={f.limitValue || ""}
              onChange={e => {
                const val = e.target.value;
                setFormData(prev => ({
                  ...prev,
                  trialFeatures: prev.trialFeatures?.map(feat =>
                    feat.id === f.id ? { ...feat, limitValue: val } : feat
                  ),
                }));
              }}
              className="border border-gray-300 rounded-md"
              placeholder="Enter trial feature limit"
            />
          ) : (
            <span className="text-gray-400">-</span>
          )}
        </div>
      ))}
    </div>
    </>
  )}
</div>


        {/* Footer */}
        <DialogFooter className="p-3 border-t bg-gray-50 flex justify-end gap-2">
          <Button variant="outline" onClick={onClose} disabled={saving}>
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={saving}>
            {saving ? "Saving..." : mappingId ? "Update Mapping" : "Save Mapping"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
