"use client";

import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/app/(common)/(components)/(models)/dialog";
import { Button } from "@/app/(common)/(components)/(models)/button";
import { getSubscriptionDetails, getOrganisationDetails } from "../API/subscriptiosApi";

interface ViewSubscriptionModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  subscriptionId: number | null; // pass ID instead of full subscription
}

export default function ViewSubscriptionModal({ open, onOpenChange, subscriptionId }: ViewSubscriptionModalProps) {
  const [subscription, setSubscription] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (open && subscriptionId) {
      const fetchSubscription = async () => {
        setLoading(true);
        try {
          const res = await getOrganisationDetails(subscriptionId);
          if (res.success) {
            setSubscription(res.data);
          } else {
            setSubscription(null);
          }
        } catch (err) {
          console.error(err);
          setSubscription(null);
        } finally {
          setLoading(false);
        }
      };

      fetchSubscription();
    } else {
      setSubscription(null); // reset when modal closes
    }
  }, [open, subscriptionId]);

  if (!subscriptionId) return null;

  // return (
  //   <Dialog open={open} onOpenChange={onOpenChange}>
  //     <DialogContent className="max-w-lg">
  //       <DialogHeader>
  //         <DialogTitle>Subscription Details</DialogTitle>
  //         <DialogDescription>
  //           {loading
  //             ? "Loading..."
  //             : `View details for subscription ${subscription?.organization_name || ""}`}
  //         </DialogDescription>
  //       </DialogHeader>

  //       {!loading && subscription && (
  //         <div className="space-y-2 mt-4">
  //           <div className="flex justify-between">
  //             <span className="font-medium">Subscription ID:</span>
  //             <span>{subscription.subscription_id}</span>
  //           </div>
  //           <div className="flex justify-between">
  //             <span className="font-medium">Customer:</span>
  //             <span>{subscription.organization_name}</span>
  //           </div>
  //           <div className="flex justify-between">
  //             <span className="font-medium">Person Name:</span>
  //             <span>{subscription.billing?.first_name} {subscription.billing?.last_name}</span>
  //           </div>
  //           <div className="flex justify-between">
  //             <span className="font-medium">Email:</span>
  //             <span>{subscription.billing?.email || "-"}</span>
  //           </div>
  //           <div className="flex justify-between">
  //             <span className="font-medium">Phone:</span>
  //             <span>{subscription.billing?.phone_number || "-"}</span>
  //           </div>
  //           <div className="flex justify-between">
  //             <span className="font-medium">Plan Name:</span>
  //             <span>{subscription.plan?.plan_name}</span>
  //           </div>
  //           <div className="flex justify-between">
  //             <span className="font-medium">Plan Type:</span>
  //             <span>{subscription.plan?.set_trial ? "Trial" : "Paid"}</span>
  //           </div>
  //           <div className="flex justify-between">
  //             <span className="font-medium">Start Date:</span>
  //             <span>{new Date(subscription.start_date).toLocaleDateString("en-GB")}</span>
  //           </div>
  //           <div className="flex justify-between">
  //             <span className="font-medium">Payment Method:</span>
  //             <span>{subscription.billing?.method || "-"}</span>
  //           </div>
  //           <div className="flex justify-between">
  //             <span className="font-medium">Status:</span>
  //             <span>{subscription.is_active ? "Active" : "Inactive"}</span>
  //           </div>
  //         </div>
  //       )}

  //       <DialogFooter className="mt-4">
  //         <Button onClick={() => onOpenChange(false)}>Close</Button>
  //       </DialogFooter>
  //     </DialogContent>
  //   </Dialog>
  // );
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Organization Details</DialogTitle>
          <DialogDescription>
            {loading
              ? "Loading..."
              : `Details for ${subscription?.organization_name || ""}`}
          </DialogDescription>
        </DialogHeader>

        {!loading && subscription && (
          <div className="space-y-2 mt-4">
            <div className="flex justify-between">
              <span className="font-medium">Organization Name:</span>
              <span>{subscription.organization_name}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Schema Name:</span>
              <span>{subscription.organization_schema_name}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Industry Type:</span>
              <span>{subscription.industry_type_id}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Primary User:</span>
              <span>
                {subscription.primary_user?.first_name}{" "}
                {subscription.primary_user?.last_name}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Email:</span>
              <span>{subscription.primary_user?.business_email || "-"}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Phone:</span>
              <span>{subscription.primary_user?.phone_number || "-"}</span>
            </div>
          </div>
        )}

        <DialogFooter className="mt-4">
          <Button onClick={() => onOpenChange(false)}>Close</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}