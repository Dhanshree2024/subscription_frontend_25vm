"use client";

import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/app/(common)/(components)/(models)/dialog";
import { Button } from "@/app/(common)/(components)/(models)/button";
import { getSubscriptionDetails } from "../../subscription-customers/API/subscriptiosApi";

interface ViewSubscriptionModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  subscriptionId: number | null; // pass ID instead of full subscription
}

export default function SubscriptionViewModal({ open, onOpenChange, subscriptionId }: ViewSubscriptionModalProps) {
  const [subscription, setSubscription] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (open && subscriptionId) {
      const fetchSubscription = async () => {
        setLoading(true);
        try {
          const res = await getSubscriptionDetails(subscriptionId);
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

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Subscription Details</DialogTitle>
          <DialogDescription>
            {loading
              ? "Loading..."
              : `View subscription details ${subscription?.organization_name || ""}`}
          </DialogDescription>
        </DialogHeader>

        {!loading && subscription && (
          <div className="space-y-2 mt-4">
            <div className="flex justify-between">
              <span className="font-medium">Subscription ID:</span>
              <span>{subscription.subscription_id}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Tenant ID:</span>
              <span>{subscription.organization_profile_id}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Customer:</span>
              <span>{subscription.organization_name}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Product Name:</span>
              <span>{"Asset"}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Plan Name:</span>
              <span>{subscription.plan?.plan_name}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Start Date:</span>
              <span>{new Date(subscription.start_date).toLocaleDateString("en-GB")}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">End Date:</span>
              <span>{new Date(subscription.renewal_date).toLocaleDateString("en-GB")}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Billing Type:</span>
              <span>{subscription.billing_cycle || "-"}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Payment Status:</span>
              <span>{subscription.is_active ? "Active" : "Inactive"}</span>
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