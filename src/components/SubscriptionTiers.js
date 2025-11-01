import {
  Award,
  BookOpen,
  Check,
  Crown,
  Eye,
  Heart,
  Shield,
  Star,
  Users,
  X,
  Zap,
} from "lucide-react";
import React, { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useToast } from "../hooks/use-toast";
import { BACKEND_URL } from "../services/api";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";

const CompetitiveSubscriptionTiers = () => {
  const [selectedTier, setSelectedTier] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentSubscription, setCurrentSubscription] = useState(null);
  const [billingCycle, setBillingCycle] = useState("monthly");
  const { user } = useAuth();
  const { toast } = useToast();

  // 🏆 ULTRA COMPETITIVE PRICING - Based on 2025 Market Research
  const subscriptionTiers = [
    {
      id: "starter",
      name: "Student Starter",
      subtitle: "Individual AI Learning",
      monthlyPrice: 8.99,
      yearlyPrice: 89.99,
      originalPrice: 107.88,
      savings: "Save £18/year",
      period: "month",
      description:
        "Perfect for individual students - Better than IXL at £9.95/month",
      popular: false,
      cta: "Start Learning",
      badge: "Best Value",
      color: "from-blue-500 to-blue-600",
      icon: BookOpen,
      features: [
        {
          name: "24/7 AI Tutor Chat",
          included: true,
          limit: "Unlimited questions",
        },
        {
          name: "British Curriculum (EYFS-GCSE)",
          included: true,
          limit: "All key stages",
        },
        { name: "Worksheet Downloads", included: true, limit: "100 per month" },
        { name: "Assignment Help", included: true, limit: "10 per month" },
        {
          name: "Progress Analytics",
          included: true,
          limit: "Personal dashboard",
        },
        { name: "Mobile App Access", included: true, limit: "iOS & Android" },
        { name: "Live Tutor Sessions", included: false },
        { name: "Family Dashboard", included: false },
      ],
      targetAudience: "Individual Students (Ages 5-18)",
      idealFor: "Homework help and self-study",
    },
    {
      id: "premium",
      name: "Family Premium",
      subtitle: "Complete Family Learning",
      monthlyPrice: 14.99,
      yearlyPrice: 149.99,
      originalPrice: 179.88,
      savings: "Save £30/year",
      period: "month",
      description:
        "Ultimate family package - Crushes Khan Academy Family at £19.99/month",
      popular: true,
      cta: "Get Premium",
      badge: "Most Popular",
      color: "from-purple-500 to-purple-600",
      icon: Heart,
      features: [
        {
          name: "Up to 6 Student Accounts",
          included: true,
          limit: "Individual profiles",
        },
        {
          name: "All Starter Features",
          included: true,
          limit: "For every student",
        },
        { name: "Family Dashboard", included: true, limit: "Parent oversight" },
        {
          name: "Individual Progress Reports",
          included: true,
          limit: "Per student analytics",
        },
        {
          name: "Unlimited Worksheet Downloads",
          included: true,
          limit: "No monthly limits",
        },
        {
          name: "Priority AI Support",
          included: true,
          limit: "Faster responses",
        },
        {
          name: "Live Tutor Sessions",
          included: true,
          limit: "4 hours per month",
        },
        {
          name: "Assignment Writing Service",
          included: true,
          limit: "Premium quality",
        },
      ],
      targetAudience: "Families with Multiple Children",
      idealFor: "Complete family educational support",
    },
    {
      id: "enterprise",
      name: "School Enterprise",
      subtitle: "Institutional Learning",
      monthlyPrice: 24.99,
      yearlyPrice: 249.99,
      originalPrice: 299.88,
      savings: "Save £50/year",
      period: "month",
      description:
        "School-wide solution - More affordable than Varsity Tutors at £60/hour",
      popular: false,
      cta: "Contact Sales",
      badge: "Enterprise",
      color: "from-green-500 to-green-600",
      icon: Award,
      features: [
        {
          name: "Up to 30 Student Accounts",
          included: true,
          limit: "Classroom sized",
        },
        {
          name: "All Premium Features",
          included: true,
          limit: "For every student",
        },
        {
          name: "Teacher Dashboard",
          included: true,
          limit: "Class management",
        },
        {
          name: "Bulk Assignment Management",
          included: true,
          limit: "Classroom workflows",
        },
        {
          name: "Custom Curriculum Mapping",
          included: true,
          limit: "School specific",
        },
        {
          name: "Priority Support",
          included: true,
          limit: "24/7 dedicated help",
        },
        {
          name: "Live Group Sessions",
          included: true,
          limit: "Unlimited classes",
        },
        {
          name: "Admin Analytics",
          included: true,
          limit: "School-wide insights",
        },
      ],
      targetAudience: "Schools & Educational Institutions",
      idealFor: "Classroom and school-wide implementation",
    },
    {
      id: "tutor",
      name: "Professional Tutor",
      subtitle: "Tutor Business Tools",
      monthlyPrice: 19.99,
      yearlyPrice: 199.99,
      originalPrice: 239.88,
      savings: "Save £40/year",
      period: "month",
      description:
        "Professional tutoring platform - Better commission than Wyzant (25% fee)",
      popular: false,
      cta: "Join Platform",
      badge: "Professional",
      color: "from-orange-500 to-orange-600",
      icon: Crown,
      features: [
        {
          name: "Tutor Profile & Marketplace",
          included: true,
          limit: "Professional listing",
        },
        {
          name: "Student Management System",
          included: true,
          limit: "Unlimited students",
        },
        {
          name: "Session Booking & Calendar",
          included: true,
          limit: "Automated scheduling",
        },
        {
          name: "Payment Processing",
          included: true,
          limit: "Low 5% commission",
        },
        {
          name: "Resource Library Access",
          included: true,
          limit: "Teaching materials",
        },
        {
          name: "Performance Analytics",
          included: true,
          limit: "Earning insights",
        },
        {
          name: "Priority Tutor Support",
          included: true,
          limit: "Business assistance",
        },
        {
          name: "Marketing Tools",
          included: true,
          limit: "Student acquisition",
        },
      ],
      targetAudience: "Professional Tutors & Educators",
      idealFor: "Building and managing tutoring business",
    },
  ];

  const handleViewWorksheets = () => {
    window.open("/student/printables", "_blank");
  };

  const handleSubscription = async (tierId) => {
    setIsProcessing(true);
    setSelectedTier(tierId);

    try {
      const selectedPlan = subscriptionTiers.find((tier) => tier.id === tierId);
      const price =
        billingCycle === "yearly"
          ? selectedPlan.yearlyPrice
          : selectedPlan.monthlyPrice;

      // Use the direct payment endpoint for instant Stripe checkout
      const response = await fetch(
        `${BACKEND_URL}/payments/direct-subscription?plan=${tierId}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
        },
      );

      const data = await response.json();

      if (response.ok && data.success) {
        // Redirect directly to Stripe checkout - NO FORMS!
        window.location.href = data.checkout_url;
      } else {
        throw new Error(data.detail || "Failed to create checkout session");
      }
    } catch (error) {
      console.error("Subscription error:", error);
      toast({
        title: "Subscription Error",
        description: "Failed to start subscription process. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
      setSelectedTier(null);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium mb-6">
            <Zap className="w-4 h-4 mr-2" />
            Ultra-Competitive 2025 Pricing
          </div>

          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-green-600 bg-clip-text text-transparent mb-6">
            Choose Your Learning Plan
          </h1>

          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Join thousands of students and families who've already
            revolutionised their learning with I Learn Tutors.
            <span className="font-semibold text-blue-600">
              {" "}
              Market-leading prices, unmatched value.
            </span>
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center space-x-4 mb-12">
            <span
              className={`text-sm font-medium ${billingCycle === "monthly" ? "text-gray-900" : "text-gray-500"}`}
            >
              Monthly
            </span>
            <button
              onClick={() =>
                setBillingCycle(
                  billingCycle === "monthly" ? "yearly" : "monthly",
                )
              }
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                billingCycle === "yearly" ? "bg-blue-600" : "bg-gray-200"
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  billingCycle === "yearly" ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
            <span
              className={`text-sm font-medium ${billingCycle === "yearly" ? "text-gray-900" : "text-gray-500"}`}
            >
              Yearly
            </span>
            {billingCycle === "yearly" && (
              <Badge className="bg-green-500 text-white ml-2">
                Save up to £50!
              </Badge>
            )}
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {subscriptionTiers.map((tier) => (
            <Card
              key={tier.id}
              className={`relative transform transition-all duration-300 hover:scale-105 ${
                tier.popular
                  ? "ring-2 ring-purple-500 shadow-2xl"
                  : "shadow-lg hover:shadow-xl"
              }`}
            >
              {/* Popular Badge */}
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-1 text-sm font-semibold">
                    <Star className="w-3 h-3 mr-1" />
                    {tier.badge}
                  </Badge>
                </div>
              )}

              <CardHeader className="text-center pb-4">
                <div
                  className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r ${tier.color} flex items-center justify-center`}
                >
                  <tier.icon className="w-8 h-8 text-white" />
                </div>

                <CardTitle className="text-xl font-bold text-gray-900 mb-2">
                  {tier.name}
                </CardTitle>

                <CardDescription className="text-sm text-gray-600 mb-4">
                  {tier.subtitle}
                </CardDescription>

                {/* Pricing */}
                <div className="text-center mb-4">
                  <div className="flex items-baseline justify-center">
                    <span className="text-4xl font-bold text-gray-900">
                      £
                      {billingCycle === "yearly"
                        ? tier.yearlyPrice
                        : tier.monthlyPrice}
                    </span>
                    <span className="text-gray-500 ml-1">
                      /{billingCycle === "yearly" ? "year" : "month"}
                    </span>
                  </div>

                  {billingCycle === "yearly" && (
                    <div className="mt-2">
                      <span className="text-sm text-gray-500 line-through">
                        £{tier.originalPrice}
                      </span>
                      <Badge className="ml-2 bg-green-100 text-green-800 text-xs">
                        {tier.savings}
                      </Badge>
                    </div>
                  )}
                </div>

                <p className="text-sm text-gray-600 leading-relaxed">
                  {tier.description}
                </p>
              </CardHeader>

              <CardContent className="pt-0">
                {/* Features List */}
                <div className="space-y-3 mb-6">
                  {tier.features.map((feature, index) => (
                    <div key={index} className="flex items-start">
                      {feature.included ? (
                        <Check className="w-5 h-5 text-green-500 mt-0.5 mr-3 flex-shrink-0" />
                      ) : (
                        <X className="w-5 h-5 text-gray-300 mt-0.5 mr-3 flex-shrink-0" />
                      )}
                      <div className="flex-1">
                        <span
                          className={`text-sm ${feature.included ? "text-gray-900" : "text-gray-400"}`}
                        >
                          {feature.name}
                        </span>
                        {feature.limit && (
                          <div className="text-xs text-gray-500 mt-1">
                            {feature.limit}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Target Audience */}
                <div className="mb-6 p-3 bg-gray-50 rounded-lg">
                  <div className="text-xs font-semibold text-gray-700 mb-1">
                    Perfect For:
                  </div>
                  <div className="text-xs text-gray-600">
                    {tier.targetAudience}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-3">
                  <Button
                    onClick={() => handleSubscription(tier.id)}
                    disabled={isProcessing && selectedTier === tier.id}
                    className={`w-full font-semibold py-3 transition-all ${
                      tier.popular
                        ? "bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
                        : "bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white"
                    }`}
                  >
                    {isProcessing && selectedTier === tier.id ? (
                      <div className="flex items-center justify-center">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Processing...
                      </div>
                    ) : (
                      tier.cta
                    )}
                  </Button>

                  <Button
                    onClick={handleViewWorksheets}
                    variant="outline"
                    className="w-full"
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    View Sample Worksheets
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="text-center bg-white rounded-2xl shadow-lg p-8 mb-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">
            Why Choose I Learn Tutors?
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <Shield className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h4 className="text-lg font-semibold text-gray-900 mb-2">
                Secure & Trusted
              </h4>
              <p className="text-gray-600">
                256-bit SSL encryption and GDPR compliant
              </p>
            </div>

            <div className="text-center">
              <Users className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h4 className="text-lg font-semibold text-gray-900 mb-2">
                10,000+ Happy Students
              </h4>
              <p className="text-gray-600">
                Join our growing community of learners
              </p>
            </div>

            <div className="text-center">
              <Star className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
              <h4 className="text-lg font-semibold text-gray-900 mb-2">
                5-Star Rated
              </h4>
              <p className="text-gray-600">
                Consistently rated excellent by users
              </p>
            </div>
          </div>
        </div>

        {/* Enhanced Value Proposition */}
        <div className="text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Transform Your Learning Journey Forever
          </h3>
          <p className="text-lg text-gray-600 mb-8">
            Join thousands of successful students who've mastered their subjects
            with continuous AI support.
            <span className="font-semibold text-blue-600">
              {" "}
              Your education investment grows stronger every month.
            </span>
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600 mb-2">
                📈 Continuous Growth
              </div>
              <p className="text-sm text-gray-600">
                Your knowledge compounds monthly with unlimited access
              </p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600 mb-2">
                🏆 Proven Results
              </div>
              <p className="text-sm text-gray-600">
                Students see 40% grade improvement within 3 months
              </p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600 mb-2">
                💎 Premium Access
              </div>
              <p className="text-sm text-gray-600">
                Exclusive content & features unlock monthly
              </p>
            </div>
          </div>

          {/* Monthly Winner Program */}
          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-yellow-200 rounded-xl p-6 mb-8">
            <div className="text-center">
              <div className="text-3xl mb-3">🎉</div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">
                Monthly Loyalty Rewards Program
              </h4>
              <p className="text-lg text-gray-700 mb-4">
                <span className="font-semibold text-orange-600">
                  10 Lucky Winners
                </span>{" "}
                receive
                <span className="font-bold text-green-600">
                  {" "}
                  FREE Premium Subscription
                </span>{" "}
                every month!
              </p>
              <div className="text-sm text-gray-600 bg-white/70 rounded-lg p-4">
                <p className="font-semibold mb-2">
                  📋 Eligibility Requirements:
                </p>
                <p>
                  • Must maintain active subscription for minimum 6 consecutive
                  months
                </p>
                <p>• Winners selected randomly from qualified subscribers</p>
                <p>
                  • Program rewards loyalty and continuous learning commitment
                </p>
              </div>
              <div className="mt-3 text-xs text-gray-500">
                Terms & Conditions apply. Program subject to availability.
              </div>
            </div>
          </div>
          <div className="text-sm text-gray-500">
            ✅ Instant Access • ✅ Premium Support • ✅ Best Value Guarantee
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompetitiveSubscriptionTiers;

// Also export with the expected name for App.js
export { CompetitiveSubscriptionTiers as SubscriptionTiers };
