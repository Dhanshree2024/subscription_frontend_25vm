// src/components/modals/RejectModal.tsx
"use client";

import { FC } from "react";
import { Button } from "../../../(common)/(components)/(models)/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "../../../(common)/(components)/(models)/dialog";

interface RejectModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  userName: string;
}

const RejectModal: FC<RejectModalProps> = ({ open, onClose, onConfirm, userName }) => {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Reject Request</DialogTitle>
        </DialogHeader>
        <p>Are you sure you want to reject the request for <strong>{userName}</strong>?</p>
        <DialogFooter className="mt-4 flex justify-end gap-2">
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button variant="destructive" onClick={onConfirm}>Reject</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default RejectModal;
