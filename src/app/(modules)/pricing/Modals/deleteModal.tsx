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

export default function DeleteModal({
  open,
  onOpenChange,
  onConfirm,
  title = "Delete Confirmation",
  description = "Are you sure you want to delete this item? This action cannot be undone.",
  loading = false,
  success = false,   
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  onConfirm: () => void;
  title?: string;
  description?: string;
  loading?: boolean;
  success?: boolean;
}) {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
          <DialogContent className="max-w-sm">
            <DialogHeader>
              <DialogTitle>{success ? "Deleted!" : title}</DialogTitle>
              <DialogDescription>
                {success ? "The feature was deleted successfully." : description}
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
                    variant="destructive"
                    onClick={onConfirm}
                    disabled={loading}
                  >
                    {loading ? "Deleting..." : "Delete"}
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
