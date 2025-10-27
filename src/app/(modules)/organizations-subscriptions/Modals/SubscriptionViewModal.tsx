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
  <DialogContent className="max-w-[90vw] sm:max-w-[1200px] w-full h-auto max-h-[90vh] flex flex-col overflow-y-auto">
    <DialogHeader>
      <DialogTitle>Subscription Details</DialogTitle>
      <DialogDescription>
        {loading
          ? "Loading..."
          : `View subscription details for ${subscription?.organization_name || ""}`}
      </DialogDescription>
    </DialogHeader>

    {!loading && subscription && (
      <div className="space-y-4 mt-4">
        {/* Basic Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          <Info label="Subscription ID" value={subscription.subscription_id} />
          <Info label="Tenant ID" value={subscription.organization_profile_id} />
          <Info label="Customer" value={subscription.organization_name} />
          <Info label="Product Name" value={subscription.product?.product_name || "-"} />
          <Info label="Plan Name" value={subscription.plan?.plan_name || "-"} />
          <Info label="Start Date" value={subscription.start_date ? new Date(subscription.start_date).toLocaleDateString("en-GB") : "-"} />
          <Info label="End Date" value={subscription.renewal_date ? new Date(subscription.renewal_date).toLocaleDateString("en-GB") : "-"} />
          <Info label="Billing Type" value={subscription.billing_cycle || "-"} />
          <Info label="Payment Status" value={subscription.payment_status || "Pending"} />
        </div>

        {/* Trial Details */}
        {subscription.isTrialPeriod && (
          <>
            <div className="mt-4 font-semibold border-t pt-2">Trial Details</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mt-2">
              <Info label="Trial Start Date" value={subscription.trialStartDate ? new Date(subscription.trialStartDate).toLocaleDateString("en-GB") : "-"} />
              <Info label="Trial Expiry Date" value={subscription.trialExpiryDate ? new Date(subscription.trialExpiryDate).toLocaleDateString("en-GB") : "-"} />
              <Info label="Trial Period" value={subscription.trialPeriodCount && subscription.trialPeriod ? `${subscription.trialPeriodCount} ${subscription.trialPeriod}` : "-"} />
              <Info label="Grace Period" value={subscription.gracePeriod || "0"} />
            </div>
          </>
        )}

        {/* Billing Information */}
        <div className="mt-4 font-semibold border-t pt-2">Billing Information</div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mt-2">
          <Info label="Payment Method" value={subscription.billing?.method || "-"} />
          <Info label="Payment Term" value={subscription.billing?.paymentterm || "-"} />
          <Info label="Customer PO" value={subscription.billing?.customerpo || "-"} />
          <Info label="Order Placed By" value={`${subscription.billing?.first_name || ""} ${subscription.billing?.last_name || ""}`} />
        </div>
      </div>
    )}

    <DialogFooter className="mt-6">
      <Button onClick={() => onOpenChange(false)}>Close</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>



  );
}
const Info = ({ label, value }: { label: string; value?: string | number }) => (
  <div className="flex flex-col">
    <span className="text-sm text-gray-600">{label}</span>
    <span className="font-medium text-gray-900">{value ?? "-"}</span>
  </div>
);
