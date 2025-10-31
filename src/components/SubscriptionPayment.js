import React, { useState } from "react";
import { BACKEND_URL } from "../services/api.js";
import { Button } from "./ui/button.jsx";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card.jsx";

const SubscriptionPayment = ({ isOpen, onClose, userId }) => {
  const [selectedTier, setSelectedTier] = useState("essential");
  const [billingCycle, setBillingCycle] = useState("monthly");
  const [isLoading, setIsLoading] = useState(false);

  const subscriptionTiers = {
    essential: {
      name: "AI Tutor Essential",
      monthlyPrice: 8.99,
      yearlyPrice: 89.99,
      description: "Perfect for individual students",
      features: [
        "10 AI tutoring sessions per month",
        "Basic homework help",
        "Study materials access",
        "Email support",
        "Progress tracking",
      ],
      color: "from-blue-500 to-blue-600",
    },
    unlimited: {
      name: "AI Tutor Unlimited",
      monthlyPrice: 14.99,
      yearlyPrice: 149.99,
      description: "For serious learners",
      popular: true,
      features: [
        "Unlimited AI tutoring sessions",
        "Priority homework help",
        "Advanced study materials",
        "Live chat support",
        "Detailed progress analytics",
        "Exam preparation tools",
      ],
      color: "from-purple-500 to-purple-600",
    },
    family: {
      name: "AI Tutor Family",
      monthlyPrice: 24.99,
      yearlyPrice: 249.99,
      description: "Best value for families",
      features: [
        "Everything in Unlimited",
        "Up to 5 student accounts",
        "Parent dashboard",
        "Family progress reports",
        "Priority support",
        "Custom learning paths",
      ],
      color: "from-green-500 to-green-600",
    },
  };

  const getCurrentPrice = (tier) => {
    return billingCycle === "monthly" ? tier.monthlyPrice : tier.yearlyPrice;
  };

  const getSavings = (tier) => {
    const monthlyTotal = tier.monthlyPrice * 12;
    const yearlySavings = monthlyTotal - tier.yearlyPrice;
    return Math.round(yearlySavings * 100) / 100;
  };

  const handleSubscribe = async () => {
    setIsLoading(true);
    try {
      // Use our direct payment endpoints that work!
      const response = await fetch(
        `${BACKEND_URL}/payments/direct-subscription?plan=${selectedTier}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
        },
      );

      if (response.ok) {
        const result = await response.json();
        if (result.success && result.checkout_url) {
          // Direct redirect to Stripe - NO FORMS!
          window.location.href = result.checkout_url;
        } else {
          throw new Error("Invalid subscription response");
        }
      } else {
        const errorData = await response.json();
        throw new Error(errorData.detail || "Failed to create subscription");
      }
    } catch (error) {
      console.error("Subscription error:", error);
      alert("Unable to process subscription. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  const selectedTierData = subscriptionTiers[selectedTier];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-bold text-gray-900">
              Choose Your Plan
            </h2>
            <Button
              onClick={onClose}
              variant="outline"
              size="sm"
              className="text-gray-500 hover:text-gray-700"
            >
              ×
            </Button>
          </div>

          <div className="flex justify-center mb-8">
            <div className="bg-gray-100 p-1 rounded-lg flex">
              <button
                onClick={() => setBillingCycle("monthly")}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  billingCycle === "monthly"
                    ? "bg-white text-gray-900 shadow-sm"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingCycle("yearly")}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  billingCycle === "yearly"
                    ? "bg-white text-gray-900 shadow-sm"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                Yearly{" "}
                <span className="text-green-600 text-xs ml-1">
                  (Save up to 17%)
                </span>
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {Object.entries(subscriptionTiers).map(([tierKey, tier]) => (
              <Card
                key={tierKey}
                className={`relative cursor-pointer transition-all duration-200 ${
                  selectedTier === tierKey
                    ? "ring-2 ring-blue-500 shadow-lg"
                    : "hover:shadow-md"
                } ${tier.popular ? "border-purple-200" : ""}`}
                onClick={() => setSelectedTier(tierKey)}
              >
                {tier.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-purple-500 text-white px-3 py-1 rounded-full text-xs font-medium">
                      Most Popular
                    </span>
                  </div>
                )}

                <CardHeader
                  className={`text-white bg-gradient-to-r ${tier.color} rounded-t-lg`}
                >
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{tier.name}</CardTitle>
                    {selectedTier === tierKey && <span>✓</span>}
                  </div>
                  <p className="text-sm opacity-90">{tier.description}</p>
                </CardHeader>

                <CardContent className="p-6">
                  <div className="mb-4">
                    <div className="flex items-baseline">
                      <span className="text-3xl font-bold">
                        £{getCurrentPrice(tier)}
                      </span>
                      <span className="text-gray-500 ml-1">
                        /{billingCycle}
                      </span>
                    </div>
                    {billingCycle === "yearly" && (
                      <p className="text-sm text-green-600 font-medium">
                        Save £{getSavings(tier)} per year
                      </p>
                    )}
                  </div>

                  <ul className="space-y-2 text-sm">
                    {tier.features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <span className="text-green-500 mr-2">✓</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Button
              onClick={handleSubscribe}
              disabled={isLoading}
              className={`bg-gradient-to-r ${selectedTierData.color} text-white px-8 py-3 text-lg font-semibold hover:opacity-90 transition-opacity`}
            >
              {isLoading
                ? "Processing..."
                : `Subscribe to ${selectedTierData.name}`}
            </Button>
            <p className="text-xs text-gray-500 mt-2">
              🔒 Secure payment powered by Stripe • ✅ Instant access • 🏆 Best
              value guarantee
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionPayment;
