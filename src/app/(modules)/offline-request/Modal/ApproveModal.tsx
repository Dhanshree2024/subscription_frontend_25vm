// src/components/modals/ApproveModal.tsx
"use client";

import { FC } from "react";
import { Button } from "../../../(common)/(components)/(models)/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "../../../(common)/(components)/(models)/dialog";

interface ApproveModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  userName: string;
}

const ApproveModal: FC<ApproveModalProps> = ({ open, onClose, onConfirm, userName }) => {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Approve Request</DialogTitle>
        </DialogHeader>
        <p>Are you sure you want to approve the request for <strong>{userName}</strong>?</p>
        <DialogFooter className="mt-4 flex justify-end gap-2">
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={onConfirm}>Approve</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ApproveModal;
