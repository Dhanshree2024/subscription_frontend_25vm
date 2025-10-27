"use client";

import { Card, CardHeader, CardTitle, CardDescription } from "@/app/(common)/(components)/(models)/card";
import DashboardCard from "./DashboardCards";
interface DashboardProps {
  user?: { first_name: string };
  subscription?: { renewal_date: string };
  subscriptionExpired?: boolean;
}

export default function Dashboard({ user, subscription, subscriptionExpired }: DashboardProps) {
  return (
    <div>
      {subscriptionExpired && subscription && (
        <Card className="mb-6 border-red-500 bg-red-50">
          <CardHeader>
            <CardTitle className="text-red-700">⚠ Subscription Expired</CardTitle>
            <CardDescription>
              Your subscription expired on{" "}
              {new Date(subscription.renewal_date).toLocaleDateString()}.
              Please renew to continue uninterrupted access.
            </CardDescription>
          </CardHeader>
        </Card>
      )}

      {/* Rest of dashboard content */}
      <h2>Welcome, {user?.first_name ?? "User"}!</h2>

      <DashboardCard />
    </div>
  );
}
