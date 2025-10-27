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
import { Button } from "@/app/(common)/(components)/(models)/button";
import { Input } from "@/app/(common)/(components)/(models)/input";
import { Label } from "@/app/(common)/(components)/(models)/label";
import {
  getPlanDetails,
  getPlanSettings,
  createPlanSetting,
  updatePlanSetting,
} from "../API/plansAPI";

interface PlanSettingsModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  planId?: number; // pass only ID
  onSuccess?: (updatedSettings: any) => void;
}

export default function PlanSettingsModal({
    open,
    onOpenChange,
    planId,
    onSuccess,
  }: PlanSettingsModalProps) {
    const [loading, setLoading] = useState(false);
    const [settingsFormData, setSettingsFormData] = useState({
      maxUsers: "",
      storageLimit: "",
      supportLevel: "",
    });
  
    // 🔹 Fetch plan settings from plan_setting table
    useEffect(() => {
      const fetchDetails = async () => {
        if (planId && open) {
          setLoading(true);
          try {
            const data = await getPlanSettings(planId); // ✅ fetch settings
  
            // we expect data to be an array of { setting_name, value }
            const formData: any = {};
            data?.forEach((s: any) => {
              if (s.setting_name === "max_users") formData.maxUsers = s.value;
              if (s.setting_name === "storage_limit")
                formData.storageLimit = s.value;
              if (s.setting_name === "support_level")
                formData.supportLevel = s.value;
            });
  
            setSettingsFormData({
              maxUsers: formData.maxUsers || "10",
              storageLimit: formData.storageLimit || "100",
              supportLevel: formData.supportLevel || "Standard",
            });
          } catch (err) {
            console.error("Error fetching plan settings:", err);
          } finally {
            setLoading(false);
          }
        } else {
          setSettingsFormData({ maxUsers: "", storageLimit: "", supportLevel: "" });
        }
      };
  
      fetchDetails();
    }, [planId, open]);
  
    // 🔹 Save plan settings
    const handleSave = async () => {
      if (!planId) return;
      try {
        setLoading(true);
  
        // ✅ upsert (update if exists, else create)
        await Promise.all([
          updatePlanSetting({
            plan_id: planId,
            setting_name: "max_users",
            value: settingsFormData.maxUsers,
          }),
          updatePlanSetting({
            plan_id: planId,
            setting_name: "storage_limit",
            value: settingsFormData.storageLimit,
          }),
          updatePlanSetting({
            plan_id: planId,
            setting_name: "support_level",
            value: settingsFormData.supportLevel,
          }),
        ]);
  
        if (onSuccess) onSuccess(settingsFormData);
        onOpenChange(false);
      } catch (err) {
        console.error("Save plan settings error:", err);
      } finally {
        setLoading(false);
      }
    };
  
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Plan Settings</DialogTitle>
            <DialogDescription>
              Update configuration settings for this plan.
            </DialogDescription>
          </DialogHeader>
  
          {loading ? (
            <p className="text-center py-6">Loading settings...</p>
          ) : (
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="max-users" className="text-right">
                  Max Users
                </Label>
                <Input
                  id="max-users"
                  type="number"
                  value={settingsFormData.maxUsers}
                  onChange={(e) =>
                    setSettingsFormData({
                      ...settingsFormData,
                      maxUsers: e.target.value,
                    })
                  }
                  className="col-span-3"
                />
              </div>
  
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="storage-limit" className="text-right">
                  Storage Limit (GB)
                </Label>
                <Input
                  id="storage-limit"
                  type="number"
                  value={settingsFormData.storageLimit}
                  onChange={(e) =>
                    setSettingsFormData({
                      ...settingsFormData,
                      storageLimit: e.target.value,
                    })
                  }
                  className="col-span-3"
                />
              </div>
  
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="support-level" className="text-right">
                  Support Level
                </Label>
                <Input
                  id="support-level"
                  value={settingsFormData.supportLevel}
                  onChange={(e) =>
                    setSettingsFormData({
                      ...settingsFormData,
                      supportLevel: e.target.value,
                    })
                  }
                  className="col-span-3"
                />
              </div>
            </div>
          )}
  
          <DialogFooter>
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button onClick={handleSave} disabled={loading || !planId}>
              Save Settings
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    );
  }
