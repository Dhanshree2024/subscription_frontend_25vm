import React from 'react'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/app/(common)/(components)/(models)/alert-dialog";
import { AlertTriangle, Trash2 } from 'lucide-react';

interface Location {
  vendor_id: number;
  vendor_name: string;
  vendor_primary_contact: string;
}

interface DeleteDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  allItems: Location[]; // full list of vendors
  selectedIds: Set<number>; // IDs from your Set<number> state
  onConfirm: (selectedIds: Set<number>) => void;
  typeLabel?: string;
}

const DeleteDialog: React.FC<DeleteDialogProps> = ({
  open,
  onOpenChange,
  allItems,
  selectedIds,
  onConfirm,
  typeLabel = "Location",
}) => {
  // Filter only the selected items
  const selectedItems = allItems.filter(item =>
    selectedIds.has(item.vendor_id)
  );

  const isBulk = selectedItems.length > 1;
  const itemCount = selectedItems.length;

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-red-600" />
            {isBulk
              ? `Confirm Bulk ${typeLabel} Delete`
              : `Delete ${typeLabel}`}
          </AlertDialogTitle>

          <AlertDialogDescription>
            {isBulk ? (
              <>
                Are you sure you want to delete{" "}
                <span className="font-bold text-red-500">{itemCount}</span>{" "}
                {typeLabel.toLowerCase()}(s)? This action cannot be undone.
              </>
            ) : (
              <>
                Are you sure you want to delete this {typeLabel.toLowerCase()}?
                This action cannot be undone.
              </>
            )}
          </AlertDialogDescription>
        </AlertDialogHeader>

        {itemCount > 0 && (
          <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg max-h-[250px] overflow-y-auto">
            {isBulk ? (
              <ul className="space-y-2 text-sm text-red-900">
                {selectedItems.map(item => (
                  <li key={item.vendor_id} className="border-b pb-2">
                    <div><strong>ID:</strong> {item.vendor_id}</div>
                    <div><strong>Name:</strong> {item.vendor_name}</div>
                    <div><strong>Primary Contact:</strong> {item.vendor_primary_contact}</div>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-red-900">Location ID:</span>
                  <span className="text-sm text-red-800 font-mono">{selectedItems[0].vendor_id}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-red-900">Organization:</span>
                  <span className="text-sm text-red-800">{selectedItems[0].vendor_name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-red-900">Contact:</span>
                  <span className="text-sm text-red-800">{selectedItems[0].vendor_primary_contact}</span>
                </div>
              </div>
            )}
          </div>
        )}

        <AlertDialogFooter>
          <AlertDialogCancel onClick={() => onOpenChange(false)}>
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={onConfirm}
            className="bg-red-600 hover:bg-red-700"
          >
            <Trash2 className="h-4 w-4 mr-2" />
            {isBulk ? `Delete ${typeLabel}s` : `Delete ${typeLabel}`}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default DeleteDialog;