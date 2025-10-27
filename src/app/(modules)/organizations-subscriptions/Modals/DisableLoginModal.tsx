"use client";

import { Button } from "@/app/(common)/(components)/(models)/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/app/(common)/(components)/(models)/dialog";

interface DisableLoginModalProps {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  onConfirm: () => void;
  title?: string;
  description?: string;
  loading?: boolean;
  success?: boolean;
  isLoginCurrentlyRestricted?: boolean; // 👈 add this prop to know current state
}

export default function DisableLoginModal({
  open,
  onOpenChange,
  onConfirm,
  title = "Disable Login Access",
  description = "Are you sure you want to disable login access for this organization? Users will not be able to log in until access is re-enabled.",
  loading = false,
  success = false,
  isLoginCurrentlyRestricted = false, // 👈 default false
}: DisableLoginModalProps) {
  // Decide button label & color dynamically
  const actionLabel = isLoginCurrentlyRestricted ? "Enable Login" : "Disable Login";
  const actionLoadingLabel = isLoginCurrentlyRestricted ? "Enabling..." : "Disabling...";
  const actionVariant = isLoginCurrentlyRestricted ? "success" : "destructive"; // you can use green for enable if available

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle>
            {success
              ? isLoginCurrentlyRestricted
                ? "Login Enabled!"
                : "Login Disabled!"
              : title}
          </DialogTitle>
          <DialogDescription>
            {success
              ? isLoginCurrentlyRestricted
                ? "Login access has been successfully enabled."
                : "Login access has been successfully disabled."
              : description}
          </DialogDescription>
        </DialogHeader>

        <DialogFooter className="flex justify-end gap-2">
          {!success ? (
            <>
              <Button
                variant="outline"
                onClick={() => onOpenChange(false)}
                disabled={loading}
              >
                Cancel
              </Button>
              <Button
                variant={actionVariant}
                onClick={onConfirm}
                disabled={loading}
              >
                {loading ? actionLoadingLabel : actionLabel}
              </Button>
            </>
          ) : (
            <Button onClick={() => onOpenChange(false)}>Close</Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
