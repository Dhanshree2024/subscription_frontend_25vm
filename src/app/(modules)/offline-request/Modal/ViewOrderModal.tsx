"use client";

import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/app/(common)/(components)/(models)/dialog";
import { Button } from "@/app/(common)/(components)/(models)/button";
import { getSubscriptionDetails } from "../../subscription-customers/API/subscriptiosApi";

interface ViewSubscriptionModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  subscriptionId: number | null;
}

export default function ViewOrderModal({
  open,
  onOpenChange,
  subscriptionId,
}: ViewSubscriptionModalProps) {
  const [subscription, setSubscription] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (open && subscriptionId) {
      const fetchSubscription = async () => {
        setLoading(true);
        try {
          const res = await getSubscriptionDetails(subscriptionId);
          if (res.success) setSubscription(res.data);
          else setSubscription(null);
        } catch (err) {
          console.error(err);
          setSubscription(null);
        } finally {
          setLoading(false);
        }
      };
      fetchSubscription();
    } else {
      setSubscription(null);
    }
  }, [open, subscriptionId]);

  if (!subscriptionId) return null;

  // Separate trial and normal features
  const trialFeatures = subscription?.features?.filter((f: any) => f.is_trial) || [];
  const normalFeatures = subscription?.limitations_features?.filter((f: any) => !f.is_trial) || [];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[90vw] sm:max-w-[1200px] w-full h-auto max-h-[90vh] flex flex-col overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Order Details</DialogTitle>
          <DialogDescription>
            {loading
              ? "Loading..."
              : `Details for ${subscription?.organization_name || "the selected organization"}`}
          </DialogDescription>
        </DialogHeader>

        {!loading && subscription && (
          <div className="space-y-8 mt-4">
            {/* Section 1: Organization & Product */}
            <Section title="Organization & Product">
              <Grid cols={2}>
                <Info label="Product" value={subscription.product?.product_name} />
                <Info label="Organization" value={subscription.organization_name} />
              </Grid>
            </Section>

            {/* Section 2: Billing Information */}
            <Section title="Billing Information">
              <Grid cols={3}>
                <Info label="Plan" value={subscription.plan?.plan_name} />
                <Info label="Billing Cycle" value={subscription.billing_cycle} />
                <Info
                  label="Start Date"
                  value={subscription.start_date ? new Date(subscription.start_date).toLocaleDateString("en-GB") : "-"}
                />
                <Info
                  label="End Date"
                  value={subscription.end_date ? new Date(subscription.end_date).toLocaleDateString("en-GB") : "-"}
                />
                <Info label="Discount (%)" value={subscription.discount || "0"} />
                <Info label="Price" value={subscription.price ? `₹${subscription.price}` : "-"} />
                <Info label="Final Price" value={subscription.grand_total ? `₹${subscription.grand_total}` : "-"} />

              </Grid>
            </Section>

            {/* Section 3: Trial Details */}
            {subscription.isTrialPeriod && (
              <Section title="Trial Details">
                <Grid cols={3}>
                  <Info
                    label="Trial Start Date"
                    value={subscription.trialStartDate ? new Date(subscription.trialStartDate).toLocaleDateString("en-GB") : "-"}
                  />
                  <Info
                    label="Trial Expiry Date"
                    value={subscription.trialExpiryDate ? new Date(subscription.trialExpiryDate).toLocaleDateString("en-GB") : "-"}
                  />
                  <Info
                    label="Trial Period"
                    value={subscription.trialPeriodCount && subscription.trialPeriod
                      ? `${subscription.trialPeriodCount} ${subscription.trialPeriod}`
                      : "-"}
                  />
                  <Info label="Grace Period (Days)" value={subscription.gracePeriod || "0"} />
                </Grid>

                {trialFeatures.length > 0 && (
                  <div className="mt-4">
                    <h4 className="font-semibold mb-2 text-gray-800">Trial Features</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                      {trialFeatures.map((f: any) => (
                        <div key={f.feature_id} className="p-3 border rounded-md bg-gray-50">
                          <p className="font-medium text-sm">{f.feature_name.trim()}</p>
                          <p className="text-sm text-gray-700 mt-1">{f.feature_value || "-"}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </Section>
            )}

            {/* Section 4: Payment Details */}
            <Section title="Payment Details">
              <Grid cols={3}>
                <Info label="Auto Renewal" value={subscription.auto_renewal ? "Yes" : "No"} />
                <Info label="Payment Method" value={subscription.billing?.method || "-"} />
                <Info label="Payment Term" value={subscription.billing?.paymentterm || "-"} />
                <Info label="Customer PO" value={subscription.billing?.customerpo || "-"} />
                <Info label="Order Placed By" value={`${subscription.billing?.first_name || ""} ${subscription.billing?.last_name || ""}`} />
                <Info label="Payment Status" value={subscription.payment_status || "Pending"} />
              </Grid>
            </Section>

            {/* Section 5: Normal Features */}
            {normalFeatures.length > 0 && (
              <Section title="Feature Overrides">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {normalFeatures.map((f: any) => (
                    <div key={f.feature_id} className="p-3 border rounded-md bg-gray-50">
                      <p className="font-medium text-sm">{f.feature_name.trim()}</p>
                      <p className="text-sm text-gray-700 mt-1">{f.feature_value || "-"}</p>
                    </div>
                  ))}
                </div>
              </Section>
            )}
          </div>
        )}

        <DialogFooter className="mt-6">
          <Button variant="secondary" onClick={() => onOpenChange(false)}>
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

/* ---------------------- Helper Components ---------------------- */

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="space-y-3">
    <h3 className="text-lg font-semibold border-b pb-2">{title}</h3>
    {children}
  </div>
);

const Grid = ({ cols = 2, children }: { cols?: number; children: React.ReactNode }) => (
  <div
    className={`grid gap-4 ${
      cols === 2
        ? "sm:grid-cols-2"
        : cols === 3
        ? "sm:grid-cols-2 md:grid-cols-3"
        : "grid-cols-1"
    }`}
  >
    {children}
  </div>
);

const Info = ({ label, value }: { label: string; value?: string | number }) => (
  <div className="flex flex-col">
    <span className="text-sm text-gray-600">{label}</span>
    <span className="font-medium text-gray-900">{value ?? "-"}</span>
  </div>
);
