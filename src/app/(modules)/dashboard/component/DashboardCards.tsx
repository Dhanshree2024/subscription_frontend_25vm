"use client";

import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
} from "@/app/(common)/(components)/(models)/card";
import {
  Building2,
  Package,
  Users,
  CreditCard,
  BarChart3,
} from "lucide-react";
import { fetchDashboardCounts } from "../API/DashboardApi"; // API function

export default function DashboardCard() {
  const [overviewData, setOverviewData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboardCounts = async () => {
      setLoading(true);
      const data = await fetchDashboardCounts();
      setOverviewData(data);
      setLoading(false);
    };

    loadDashboardCounts();
  }, []);

  if (loading) {
    return <p>Loading dashboard data...</p>;
  }

  if (!overviewData) {
    return <p>No data available.</p>;
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-semibold text-gray-800">
          Dashboard Overview
        </h2>
        <p className="text-gray-500">
          Quick insight into your organization, products, and subscriptions
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Organizations */}
        <Card className="bg-gradient-to-r from-blue-50 to-blue-100 border-0 cursor-pointer hover:scale-[1.02] transition-transform duration-200">
          <CardContent className="p-6 flex justify-between items-center">
            <div>
              <p className="text-sm font-medium text-blue-700">
                Total Organizations
              </p>
              <p className="text-2xl font-bold text-blue-900">
                {overviewData.orgCount || 0}
              </p>
              <p className="text-xs text-blue-600">Registered organizations</p>
            </div>
            <div className="bg-blue-500 p-3 rounded-xl">
              <Building2 className="h-6 w-6 text-white" />
            </div>
          </CardContent>
        </Card>

        {/* Products */}
        <Card className="bg-gradient-to-r from-green-50 to-green-100 border-0 cursor-pointer hover:scale-[1.02] transition-transform duration-200">
          <CardContent className="p-6 flex justify-between items-center">
            <div>
              <p className="text-sm font-medium text-green-700">Products</p>
              <p className="text-2xl font-bold text-green-900">
                {overviewData.productCount || 0}
              </p>
              <p className="text-xs text-green-600">Available products</p>
            </div>
            <div className="bg-green-500 p-3 rounded-xl">
              <Package className="h-6 w-6 text-white" />
            </div>
          </CardContent>
        </Card>

        {/* Total Subscriptions */}
        <Card className="bg-gradient-to-r from-orange-50 to-orange-100 border-0 cursor-pointer hover:scale-[1.02] transition-transform duration-200">
          <CardContent className="p-6 flex justify-between items-center">
            <div>
              <p className="text-sm font-medium text-orange-700">
                Total Subscriptions
              </p>
              <p className="text-2xl font-bold text-orange-900">
                {overviewData.subscriptionCount || 0}
              </p>
              <p className="text-xs text-orange-600">Across all products</p>
            </div>
            <div className="bg-orange-500 p-3 rounded-xl">
              <CreditCard className="h-6 w-6 text-white" />
            </div>
          </CardContent>
        </Card>

        {/* Total Users */}
        <Card className="bg-gradient-to-r from-purple-50 to-purple-100 border-0 cursor-pointer hover:scale-[1.02] transition-transform duration-200">
          <CardContent className="p-6 flex justify-between items-center">
            <div>
              <p className="text-sm font-medium text-purple-700">Users</p>
              <p className="text-2xl font-bold text-purple-900">
                {overviewData.userCount || 0}
              </p>
              <p className="text-xs text-purple-600">Active users</p>
            </div>
            <div className="bg-purple-500 p-3 rounded-xl">
              <Users className="h-6 w-6 text-white" />
            </div>
          </CardContent>
        </Card>

        {/* Renewals */}
        <Card className="bg-gradient-to-r from-yellow-50 to-yellow-100 border-0 cursor-pointer hover:scale-[1.02] transition-transform duration-200">
          <CardContent className="p-6 flex justify-between items-center">
            <div>
              <p className="text-sm font-medium text-yellow-700">Renewals</p>
              <p className="text-2xl font-bold text-yellow-900">
                {overviewData.renewalCount || 0}
              </p>
              <p className="text-xs text-yellow-600">
                Subscriptions renewing within 30 days
              </p>
            </div>
            <div className="bg-yellow-500 p-3 rounded-xl">
              <CreditCard className="h-6 w-6 text-white" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Product-wise Subscription Table */}
      <Card className="border-0 shadow-sm">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-gray-600" />
              Product-wise Subscription Count
            </h3>
            <p className="text-sm text-gray-500">
              Overview of active subscriptions per product
            </p>
          </div>
          <table className="min-w-full text-sm border border-gray-200 rounded-lg">
            <thead>
              <tr className="border-b bg-gray-100 text-gray-700">
                <th className="text-left p-2">Product Name</th>
                <th className="text-right p-2">Subscription Count</th>
              </tr>
            </thead>
            <tbody>
              {overviewData.productWiseSubscriptions?.map((p: any, i: number) => (
                <tr
                  key={i}
                  className="border-b hover:bg-gray-50 transition-colors"
                >
                  <td className="p-2">{p.productName}</td>
                  <td className="p-2 text-right font-medium">{p.count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>


    </div>
  );
}
