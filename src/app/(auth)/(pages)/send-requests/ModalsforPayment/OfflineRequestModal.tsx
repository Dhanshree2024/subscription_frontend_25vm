"use client";

import { FC } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/app/(common)/(components)/(models)/dialog";
import { Button } from "@/app/(common)/(components)/(models)/button";

interface OfflineRequestModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSendRequest: () => void;
}

const OfflineRequestModal: FC<OfflineRequestModalProps> = ({
  open,
  onOpenChange,
  onSendRequest,
}) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Send Payment Request</DialogTitle>
        </DialogHeader>
        <p className="py-4">Your request will be sent to the admin for approval. Continue?</p>
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button onClick={onSendRequest}>Send Request</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default OfflineRequestModal;
