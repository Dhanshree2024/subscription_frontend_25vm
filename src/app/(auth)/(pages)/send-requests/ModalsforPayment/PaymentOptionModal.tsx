"use client";

import { FC } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/app/(common)/(components)/(models)/dialog";
import { Button } from "@/app/(common)/(components)/(models)/button";

interface PaymentOptionModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onOfflinePayment: () => void;
  onOnlinePayment: () => void;
}

const PaymentOptionModal: FC<PaymentOptionModalProps> = ({
  open,
  onOpenChange,
  onOfflinePayment,
  onOnlinePayment,
}) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Choose Payment Option</DialogTitle>
        </DialogHeader>
        <div className="flex gap-4 mt-4">
          <Button onClick={onOfflinePayment}>Offline Payment</Button>
          <Button onClick={onOnlinePayment}>Online Payment</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PaymentOptionModal;
