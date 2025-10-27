"use client";

import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/app/(common)/(components)/(models)/dialog";
import { Button } from "@/app/(common)/(components)/(models)/button";
import { Input } from "@/app/(common)/(components)/(models)/input";
import { getOverridesByOrganisation, updateOverrides } from "../../organizations-subscriptions/API/subscriptiosApi";

interface FeatureOverrideModalProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    orgId: number | null;   // <-- use orgId instead of subscriptionId
}

export default function FeatureOverrideModal({ open, onOpenChange, orgId }: FeatureOverrideModalProps) {
    const [features, setFeatures] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if (open && orgId) {
            const fetchOverrides = async () => {
                setLoading(true);
                try {
                    const data = await getOverridesByOrganisation(orgId);
                    setFeatures(data || []);
                } catch (err) {
                    console.error(err);
                    setFeatures([]);
                } finally {
                    setLoading(false);
                }
            };
            fetchOverrides();
        } else {
            setFeatures([]);
        }
    }, [open, orgId]);

    const handleChange = (idx: number, newValue: string) => {
        setFeatures((prev) =>
            prev.map((f, i) =>
                i === idx ? { ...f, override_value: newValue } : f
            )
        );
    };

    //   const handleRemove = (idx: number) => {
    //     setFeatures((prev) =>
    //       prev.map((f, i) =>
    //         i === idx ? { ...f, override_value: null } : f
    //       )
    //     );
    //   };
    const handleRemove = (idx: number) => {
        setFeatures((prev) =>
            prev.map((f, i) =>
                i === idx
                    ? { ...f, is_active: false, is_deleted: true } // mark for deletion
                    : f
            )
        );
    };


    const handleSave = async () => {
        if (!orgId) return;
        setSaving(true);
        try {
            const payload = features.map((f) => ({
                override_id: f.override_id,
                feature_id: f.feature_id,
                plan_id: f.plan_id,
                mapping_id: f.mapping_id,
                override_value: f.override_value,
                default_value: f.default_value,
                is_active: f.is_active !== undefined ? f.is_active : true,
                is_deleted: f.is_deleted !== undefined ? f.is_deleted : false,
              }));
              

            await updateOverrides(orgId, payload);
            onOpenChange(false); // close modal after save
        } catch (err) {
            console.error(err);
        } finally {
            setSaving(false);
        }
    };

    if (!orgId) return null;

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-[90vw] sm:max-w-[1200px] w-full h-auto max-h-[90vh] flex flex-col">
                <DialogHeader>
                    <DialogTitle>Feature Overrides</DialogTitle>
                </DialogHeader>

                {loading ? (
                    <p>Loading features...</p>
                ) : (
                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {features
                            .filter(f => !f.is_deleted) // only show active features
                            .map((f, idx) => (
                                <div
                                    key={f.feature_id}
                                    className="flex flex-col border rounded-lg p-3 shadow-sm"
                                >
                                    <span className="font-medium">{f.feature_name}</span>
                                    <span className="text-xs text-gray-500 mb-2">
                                        Default: {f.default_value ?? "-"} | Current: {f.override_value ?? "-"}
                                    </span>

                                    <div className="flex items-center gap-2">
                                        <Input
                                            value={f.override_value ?? ""}
                                            onChange={(e) => handleChange(idx, e.target.value)}
                                            placeholder="Override value"
                                            className="w-full"
                                        />
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => handleRemove(idx)}
                                        >
                                            Remove
                                        </Button>
                                    </div>
                                </div>
                            ))}

                    </div>
                )}

                <DialogFooter className="mt-4">
                    <Button variant="outline" onClick={() => onOpenChange(false)}>
                        Cancel
                    </Button>
                    <Button disabled={saving} onClick={handleSave}>
                        {saving ? "Saving..." : "Save Overrides"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
