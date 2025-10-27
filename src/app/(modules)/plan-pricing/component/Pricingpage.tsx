"use client";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../../(common)/(components)/(models)/card";
import { Button } from "../../../(common)/(components)/(models)/button";
import { Badge } from "../../../(common)/(components)/(models)/badge";
import {
  Check,
  X,
  ArrowLeft,
  Zap,
  TrendingUp,
  Crown,
  Building2,
} from "lucide-react";
import { fetchAllPlanDetails } from "../API/pricingApi";
import { useEffect, useState } from "react";
import { toast } from "sonner";

interface PricingPageProps {
  // onBack: () => void;
  onBack: (selectedPlan?: any) => void;
  onSelectPlan: (planType: string) => void;
  onShowPayment: (planData: any) => void;
  onShowContactSales: () => void;
}

export function PricingPage({
  onBack,
  onSelectPlan,
  onShowPayment,
  onShowContactSales,
}: PricingPageProps) {
  const [plans, setPlans] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Static mapping for colors/icons/popular
  const planStyles: Record<string, { color: string; icon: any; popular?: boolean }> = {
    "Starter": { color: "blue", icon: Zap },
    "Growth": { color: "green", icon: TrendingUp, popular: true },
    "Pro": { color: "purple", icon: Crown },
    "Enterprise": { color: "orange", icon: Building2 },
    "Asset Enterprise": { color: "orange", icon: Building2 },
    "Asset Go": { color: "blue", icon: Zap },
    "Asset Prime": { color: "green", icon: TrendingUp },
    "Pro Plan": { color: "purple", icon: Crown },
  };

  useEffect(() => {
    const getPlans = async () => {
      setLoading(true);
      try {
        const res = await fetchAllPlanDetails();
        if (res?.data) {
          // Flatten features
          const transformedPlans = res.data.map((plan: any) => {
            const style = planStyles[plan.plan_name] || { color: "blue", icon: Zap };
            const features: Record<string, any> = {};
            plan.featureMappings.forEach((mapping: any) => {
              if (mapping.status === "Active") {
                features[mapping.feature.feature_name] = {
                  value: mapping.feature_value,
                  defaultValue: mapping.feature.default_value,
                  description: mapping.feature.description,
                };
              }
            });
            return {
              plan_id: plan.plan_id,
              name: plan.plan_name,
              set_trial: plan.set_trial,
              subtitle: plan.description,
              price: plan.price || "Custom",
              period: plan.period || "",
              popular: style.popular || false,
              color: style.color,
              icon: style.icon,
              features,
              billing: plan.billing ?? null,
            };
          });
  
          setPlans(transformedPlans);
        }
      } catch (err: any) {
        toast.error(err?.message || "Failed to fetch plans");
      } finally {
        setLoading(false);
      }
    };
  
    getPlans();
  }, []);
  

  const featureKeys = Array.from(
    new Set(plans.flatMap(plan => Object.keys(plan.features)))
  );
  const getColorClasses = (color: string, popular: boolean) => {
    const baseClasses = {
      blue: "border-blue-200 bg-gradient-to-br from-blue-50 to-cyan-50",
      green: "border-green-200 bg-gradient-to-br from-green-50 to-emerald-50",
      purple: "border-purple-200 bg-gradient-to-br from-purple-50 to-pink-50",
      orange: "border-orange-200 bg-gradient-to-br from-orange-50 to-yellow-50",
    };

    if (popular) {
      return "border-2 border-green-300 bg-gradient-to-br from-green-50 to-emerald-50 shadow-xl scale-105";
    }

    return `border-2 ${baseClasses[color as keyof typeof baseClasses]} shadow-lg`;
  };

  const getIconColorClasses = (color: string) => {
    const colorClasses = {
      blue: "bg-blue-600",
      green: "bg-green-600",
      purple: "bg-purple-600",
      orange: "bg-orange-600",
    };
    return colorClasses[color as keyof typeof colorClasses];
  };

  // const renderFeatureValue = (feature: any) => {
  //   if (!feature) return <span className="text-gray-400">-</span>;
  
  //   // If object with structured data
  //   if (typeof feature === "object") {
  //     // Handle boolean-like values
  //     if (feature.value === true) {
  //       return <Check className="h-4 w-4 text-green-600 mx-auto" />;
  //     }
  //     if (feature.value === false) {
  //       return <X className="h-4 w-4 text-red-500 mx-auto" />;
  //     }
  
  //     // Show default value or value
  //     return (
  //       <span className="text-sm text-gray-700">
  //         {feature.value ?? feature.defaultValue ?? "-"}
  //       </span>
  //     );
  //   }
  
  //   // Fallback for primitive values
  //   if (typeof feature === "boolean") {
  //     return feature ? (
  //       <Check className="h-4 w-4 text-green-600 mx-auto" />
  //     ) : (
  //       <X className="h-4 w-4 text-red-500 mx-auto" />
  //     );
  //   }
  
  //   return <span className="text-sm text-gray-700">{feature || "-"}</span>;
  // };
  const renderFeatureValue = (feature: any) => {
    if (!feature) return <span className="text-gray-400">-</span>;
  
    // Handle boolean
    if (feature.value === true) {
      return <Check className="h-4 w-4 text-green-600 mx-auto" />;
    }
    if (feature.value === false) {
      return <X className="h-4 w-4 text-red-500 mx-auto" />;
    }
  
    // Handle structured value
    if (typeof feature === "object") {
      return (
        <span className="text-sm text-gray-700">
          { feature.value ?? feature.description ?? "-"}
        </span>
      );
    }
  
    // Handle primitive value
    return <span className="text-sm text-gray-700">{feature}</span>;
  };
  

  if (loading) {
    return <div className="text-center py-12 text-gray-600">Loading plans...</div>;
  }
  

  
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <Button
            variant="ghost"
            onClick={onBack}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Registration
          </Button>
        </div>

        <div className="text-center mt-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Choose Your Plan</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Select the perfect plan for your organization's asset management needs
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-6 mb-12">
          {plans.map((plan, index) => {
            const IconComponent = plan.icon;
            return (
              <Card
              key={index} className={`${getColorClasses(plan.color, plan.popular)} relative overflow-hidden h-full flex flex-col`}
              >
                {plan.popular && (
                  <div className="absolute top-3 right-3">
                    <Badge className="bg-green-600 text-white px-2 py-1 text-xs font-semibold">
                      Most Popular
                    </Badge>
                  </div>
                )}
                <CardHeader className="text-center pb-3 pt-5 px-5">
                  <div className="mb-3">
                    <div
                      className={`inline-flex items-center justify-center w-12 h-12 ${getIconColorClasses(
                        plan.color
                      )} rounded-full mb-2`}
                    >
                      <IconComponent className="h-6 w-6 text-white" />
                    </div>
                  </div>
                  <CardTitle className="text-2xl font-bold text-gray-900">{plan.name}</CardTitle>
                  <CardDescription className="text-gray-600">{plan.subtitle}</CardDescription>
                  <div className="mt-3">
                    <span className="text-3xl font-bold text-gray-900">{plan.price}</span>
                    {plan.period && <p className="text-sm text-gray-600 mt-1">{plan.period}</p>}
                  </div>
                </CardHeader>

                <CardContent className="px-6 pb-6 flex flex-col flex-grow">
                  <div className="space-y-2 flex-grow">
                  {Object.entries(plan.features)
                  .slice(0, 3) 
                  .map(([featureName, featureObj]: [string, any], idx) => (
                    <div key={idx} className="text-sm">
                      <span className="font-medium">{featureName}:</span>{" "}
                      <span>{featureObj.description ?? "-"}</span>
                    </div>
                  ))}



                  </div>

                  <div className="flex justify-center mt-4">
                    <Button
                      className="font-semibold px-8"
                      variant={plan.popular ? "default" : "outline"}

                      onClick={() => {
                        onBack(plan);
                        // if (plan.name === "Enterprise") {
                        //   onShowContactSales();
                        // } else {
                        //   onShowPayment(plan);
                        // }
                      }}
                    >
                      {plan.name === "Enterprise"
                        ? "Contact Sales"
                        : plan.set_trial
                        ? "Start Free Trial"
                        : "Contact Sales"}
                    </Button>
                  </div>
                </CardContent>

              </Card>
            );
          })}
        </div>

        {/* Feature Comparison Table */}
        <Card className="shadow-2xl">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold text-gray-900">Detailed Feature Comparison</CardTitle>
            <CardDescription className="text-gray-600">Compare all features across our pricing plans</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left font-semibold text-gray-900">Feature / Plan</th>
                    {plans.map((plan, idx) => (
                      <th key={idx} className="px-6 py-4 text-center font-semibold text-gray-900">
                        <div className="flex flex-col items-center justify-center">
                          <span>{plan.name}</span>
                          
                              {/* Billing info */}
                              {plan.billing ? (
                                <span className="text-sm text-gray-700 mt-1">
                                  {plan.billing.billing_cycle === 'monthly' ? 'Monthly' : 'Yearly'}: ₹{plan.billing.price}
                                </span>
                              ) : (
                                <span className="text-sm text-gray-500 mt-1">Custom</span>
                              )}

                          {plan.popular && (
                            <Badge className="mt-1 bg-green-600 text-white text-xs">Popular</Badge>
                          )}
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {featureKeys.map((featureKey, idx) => (
                    <tr key={idx} className={idx % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                      <td className="px-6 py-4 font-medium text-gray-900">{featureKey}</td>
                      {plans.map((plan, colIdx) => (
                        <td key={colIdx} className="px-6 py-4 text-center align-middle">
                          {renderFeatureValue(plan.features[featureKey])}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">
            Need help choosing the right plan? Our team is here to help.
          </p>
          <Button variant="outline" size="lg" onClick={onShowContactSales}>
            Contact Our Sales Team
          </Button>
        </div>
      </div>
    </div>
  );
}
