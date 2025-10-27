"use client";
import { useState} from "react";

import { Button } from "@/app/(common)/(components)/(models)/button";

import AllSubscriptions from "./components/customerListView";
import AddCustomerModal from "./Modals/AddCustomerModal";
export  default function ItemMasterPage() {
  const [activeTab, setActiveTab] = useState<"asset-status" | "conditions" | "ownership">("asset-status");
  const [openModal, setOpenModal] = useState(false);

  return (
    <>
    {/* Header row with button aligned right */}
    <div className="flex items-center justify-between">
      <div className="mb-4 mt-4">
        <h2 className="text-2xl font-semibold text-text-primary">Customers</h2>
        <p className="text-text-secondary">Manage all customers.</p>
      </div>
      <Button onClick={() => setOpenModal(true)}>+ Add Customer</Button>
    </div>

    {/* Tab content */}
    {activeTab === "asset-status" && <AllSubscriptions />}

    {/* Separate modal component */}
    <AddCustomerModal open={openModal} onClose={() => setOpenModal(false)} />
</>
  );
}