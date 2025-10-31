import { CheckCircle, Clock, CreditCard, Lock, Star } from "lucide-react";
import React, { useEffect, useState } from "react";
import { BACKEND_URL } from "../services/api";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

const TrialExpiredModal = ({ user, onSubscribe, onClose }) => {
  const [selectedPlan, setSelectedPlan] = useState("monthly");

  const plans = [
    {
      id: "monthly",
      name: "Monthly Plan",
      price: "£29.99",
      period: "/month",
      features: [
        "Unlimited AI tutoring sessions",
        "All subject worksheets",
        "Video call with live tutors",
        "Progress tracking",
        "All languages supported",
        "Priority support",
      ],
      popular: false,
    },
    {
      id: "yearly",
      name: "Yearly Plan",
      price: "£299.99",
      period: "/year",
      originalPrice: "£359.88",
      savings: "Save £59.89",
      features: [
        "Everything in Monthly Plan",
        "Advanced AI features",
        "Unlimited live tutor sessions",
        "Personalised study plans",
        "Exam preparation materials",
        "Family sharing (up to 3 students)",
      ],
      popular: true,
    },
  ];

  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-6xl w-full max-h-[95vh] overflow-auto shadow-2xl">
        <div className="p-6 sm:p-8 lg:p-10">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <div className="bg-red-100 p-3 rounded-full">
                <Lock className="w-8 h-8 text-red-600" />
              </div>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Trial Expired
            </h2>
            <p className="text-lg text-gray-600">
              Your 3-day free trial has ended. Subscribe now to continue
              learning!
            </p>
          </div>

          {/* Trial Summary */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
            <h3 className="text-lg font-semibold text-blue-900 mb-3">
              What you experienced during your trial:
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <CheckCircle className="w-8 h-8 text-green-500 mx-auto mb-2" />
                <p className="font-medium">AI Tutoring</p>
                <p className="text-sm text-gray-600">Instant help</p>
              </div>
              <div className="text-center">
                <CheckCircle className="w-8 h-8 text-green-500 mx-auto mb-2" />
                <p className="font-medium">Worksheets</p>
                <p className="text-sm text-gray-600">All subjects</p>
              </div>
              <div className="text-center">
                <CheckCircle className="w-8 h-8 text-green-500 mx-auto mb-2" />
                <p className="font-medium">Video Lessons</p>
                <p className="text-sm text-gray-600">Live tutors</p>
              </div>
              <div className="text-center">
                <CheckCircle className="w-8 h-8 text-green-500 mx-auto mb-2" />
                <p className="font-medium">Progress</p>
                <p className="text-sm text-gray-600">Track growth</p>
              </div>
            </div>
          </div>

          {/* Subscription Plans */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {plans.map((plan) => (
              <Card
                key={plan.id}
                className={`cursor-pointer transition-all hover:shadow-lg ${
                  selectedPlan === plan.id
                    ? "ring-2 ring-blue-500 bg-blue-50"
                    : ""
                } ${plan.popular ? "border-green-500" : ""}`}
                onClick={() => setSelectedPlan(plan.id)}
              >
                <CardHeader className="text-center relative">
                  {plan.popular && (
                    <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-green-500">
                      <Star className="w-3 h-3 mr-1" />
                      Most Popular
                    </Badge>
                  )}
                  <CardTitle className="text-xl">{plan.name}</CardTitle>
                  <div className="mt-4">
                    <div className="flex items-baseline justify-center">
                      <span className="text-3xl font-bold">{plan.price}</span>
                      <span className="text-gray-500 ml-1">{plan.period}</span>
                    </div>
                    {plan.originalPrice && (
                      <div className="mt-2">
                        <span className="text-sm text-gray-500 line-through">
                          {plan.originalPrice}
                        </span>
                        <span className="text-sm text-green-600 ml-2 font-medium">
                          {plan.savings}
                        </span>
                      </div>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-center text-sm">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-3"
              onClick={async () => {
                try {
                  // Create Stripe checkout session for the selected plan
                  const response = await fetch(
                    `${BACKEND_URL}/pricing/create-advanced-checkout`,
                    {
                      method: "POST",
                      headers: {
                        "Content-Type": "application/json",
                      },
                      body: JSON.stringify({
                        user_id: user?.id,
                        pricing_tier:
                          selectedPlan === "yearly"
                            ? "premium_plus"
                            : "unlimited_with_lock",
                        duration:
                          selectedPlan === "yearly" ? "yearly" : "monthly",
                      }),
                    },
                  );

                  if (response.ok) {
                    const data = await response.json();
                    if (data.success && data.checkout_url) {
                      // Redirect to Stripe checkout
                      window.location.href = data.checkout_url;
                    } else {
                      throw new Error(data.message || "Payment setup failed");
                    }
                  } else {
                    const errorData = await response.json();
                    throw new Error(
                      errorData.detail || "Payment request failed",
                    );
                  }
                } catch (error) {
                  console.error("Subscription error:", error);
                  alert(
                    `Subscription setup failed: ${error.message}. Please try again.`,
                  );
                }
              }}
            >
              <CreditCard className="w-5 h-5 mr-2" />
              Subscribe Now - Continue Learning!
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={onClose}
              className="px-8 py-3"
            >
              Maybe Later
            </Button>
          </div>

          {/* Footer */}
          <div className="text-center mt-6 text-sm text-gray-500">
            <p>30-day money-back guarantee • Cancel anytime • Secure payment</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export const useTrialChecker = (user) => {
  const [isTrialExpired, setIsTrialExpired] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(null);

  useEffect(() => {
    if (user?.subscription_status === "trial" && user?.trial_ends) {
      const checkTrialStatus = () => {
        const now = new Date();
        const expiry = new Date(user.trial_ends);
        const timeLeft = expiry - now;

        if (timeLeft <= 0) {
          setIsTrialExpired(true);
          setTimeRemaining(0);
        } else {
          setIsTrialExpired(false);
          setTimeRemaining(timeLeft);
        }
      };

      checkTrialStatus();
      const interval = setInterval(checkTrialStatus, 60000); // Check every minute

      return () => clearInterval(interval);
    } else {
      setIsTrialExpired(false);
      setTimeRemaining(null);
    }
  }, [user]);

  const formatTimeRemaining = (ms) => {
    if (!ms || ms <= 0) return "Expired";

    const hours = Math.floor(ms / (1000 * 60 * 60));
    const minutes = Math.floor((ms % (1000 * 60 * 60)) / (1000 * 60));

    if (hours > 24) {
      const days = Math.floor(hours / 24);
      return `${days} day${days > 1 ? "s" : ""} left`;
    } else if (hours > 0) {
      return `${hours}h ${minutes}m left`;
    } else {
      return `${minutes}m left`;
    }
  };

  return {
    isTrialExpired,
    timeRemaining,
    formatTimeRemaining: () => formatTimeRemaining(timeRemaining),
  };
};

export default TrialExpiredModal;
