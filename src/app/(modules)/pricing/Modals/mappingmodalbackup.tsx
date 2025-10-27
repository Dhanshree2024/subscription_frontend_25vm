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
import { Input } from "@/app/(common)/(components)/(models)/input";
import { Label } from "@/app/(common)/(components)/(models)/label";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/app/(common)/(components)/(models)/select";

import {
  getActiveFeatures,
  getActivePlans,
  createMapping,
  updateMapping,
  getMappingDetails,
} from "../API/mappingAPI";
import { toast } from "sonner";

type MappingPayload = {
  feature_id: number;
  plan_id: number;
  limit: string;
  status: "Active" | "Inactive";
};

type MappingModalProps = {
  open: boolean;
  onClose: () => void;
  mappingId?: number;
  onSuccess?: () => void;
};

export default function MappingModal({ open, onClose, mappingId, onSuccess }: MappingModalProps) {
  const [formData, setFormData] = useState<MappingPayload>({
    feature_id: 0,
    plan_id: 0,
    limit: "",
    status: "Active",
  });
  const [features, setFeatures] = useState<{ id: number; name: string }[]>([]);
  const [plans, setPlans] = useState<{ id: number; name: string }[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  // Load dropdowns + mapping details when editing
  useEffect(() => {
    if (!open) return;

    setLoading(true);

    const fetchDropdowns = async () => {
      try {
        const [f, p] = await Promise.all([getActiveFeatures(), getActivePlans()]);
        setFeatures(f);
        setPlans(p);

        if (mappingId) {
          const data = await getMappingDetails(mappingId);
          setFormData({
            feature_id: data.feature_id,
            plan_id: data.plan_id,
            limit: data.limit || data.feature_value || "",
            status: data.status,
          });
        } else {
          setFormData({ feature_id: 0, plan_id: 0, limit: "", status: "Active" });
        }
      } catch (err) {
        console.error("Error fetching mapping data:", err);
        toast.error("Failed to load data");
      } finally {
        setLoading(false);
      }
    };

    fetchDropdowns();
  }, [open, mappingId]);

  const handleSave = async () => {
    if (!formData.feature_id || !formData.plan_id || !formData.limit) {
      toast.error("Please select feature, plan, and enter limit.");
      return;
    }

    try {
      setSaving(true);
      if (mappingId) {
        await updateMapping(mappingId, formData);
        toast.success("Mapping updated successfully!");
      } else {
        await createMapping(formData);
        toast.success("Mapping created successfully!");
      }

      onClose();
      onSuccess?.();
      setFormData({ feature_id: 0, plan_id: 0, limit: "", status: "Active" }); // reset
    } catch (err) {
      console.error("Error saving mapping:", err);
      toast.error("Failed to save mapping.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{mappingId ? "Edit Mapping" : "Add New Mapping"}</DialogTitle>
          <DialogDescription>
            {mappingId
              ? "Update the feature-plan mapping below."
              : "Link a feature with a plan and configure its limit."}
          </DialogDescription>
        </DialogHeader>

        {loading ? (
          <p className="text-center py-6">Loading data...</p>
        ) : (
          <div className="grid gap-4 py-4">
            {/* Feature */}
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="feature" className="text-right">
                Feature
              </Label>
              <Select
                value={formData.feature_id.toString()}
                onValueChange={(val) =>
                  setFormData({ ...formData, feature_id: Number(val) })
                }
              >
                <SelectTrigger className="col-span-3 border border-gray-300 rounded-md">
                  <SelectValue placeholder="Select feature" />
                </SelectTrigger>
                <SelectContent>
                  {features.map((f) => (
                    <SelectItem key={f.id} value={f.id.toString()}>
                      {f.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Plan */}
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="plan" className="text-right">
                Plan
              </Label>
              <Select
                value={formData.plan_id.toString()}
                onValueChange={(val) => setFormData({ ...formData, plan_id: Number(val) })}
              >
                <SelectTrigger className="col-span-3 border border-gray-300 rounded-md">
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

            {/* Limit */}
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="limit" className="text-right">
                Limit
              </Label>
              <Input
                id="limit"
                value={formData.limit}
                onChange={(e) => setFormData({ ...formData, limit: e.target.value })}
                className="col-span-3 border border-gray-300 rounded-md"
              />
            </div>

            {/* Status */}
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="status" className="text-right">
                Status
              </Label>
              <Select
                value={formData.status}
                onValueChange={(val) =>
                  setFormData({ ...formData, status: val as "Active" | "Inactive" })
                }
              >
                <SelectTrigger className="col-span-3 border border-gray-300 rounded-md">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        )}

        <DialogFooter>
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
