import {
  Award,
  BookOpen,
  Brain,
  CheckCircle,
  Clock,
  CreditCard,
  Crown,
  DollarSign,
  Gift,
  Shield,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useToast } from "../hooks/use-toast";
import { BACKEND_URL } from "../services/api";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

const ProfessionalPayments = () => {
  const { user } = useAuth();
  const { toast } = useToast();

  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState(null);

  // Professional Tutoring Packages
  const packages = {
    subscriptions: [
      {
        id: "student_basic",
        name: "Basic Student Plan",
        price: 9.99,
        originalPrice: 12.99,
        popular: false,
        savings: "23%",
        features: [
          "50 AI questions per day",
          "2 tutor sessions per month",
          "Basic progress tracking",
          "Email support",
          "Mobile app access",
        ],
        colour: "from-blue-500 to-blue-600",
        icon: BookOpen,
      },
      {
        id: "student_premium",
        name: "Premium Student Plan",
        price: 19.99,
        originalPrice: 29.99,
        popular: true,
        savings: "33%",
        features: [
          "Unlimited AI questions",
          "8 tutor sessions per month",
          "Advanced progress analytics",
          "Priority support (24hr response)",
          "Homework upload help (20/month)",
          "Exam preparation tools",
          "Parent dashboard access",
        ],
        colour: "from-purple-500 to-purple-600",
        icon: Crown,
      },
      {
        id: "student_pro",
        name: "Pro Student Plan",
        price: 39.99,
        originalPrice: 59.99,
        popular: false,
        savings: "33%",
        features: [
          "Unlimited AI with priority queue",
          "Unlimited tutor sessions",
          "AI-powered study plans",
          "Instant chat support",
          "Unlimited homework help",
          "Access to premium tutors",
          "One-on-one mentoring",
          "University preparation",
        ],
        colour: "from-yellow-500 to-orange-500",
        icon: Sparkles,
      },
    ],
    sessions: [
      {
        id: "session_gcse",
        name: "GCSE Tutoring Session",
        price: 25.0,
        duration: 60,
        subjects: ["Mathematics", "English", "Sciences", "Humanities"],
        features: [
          "1-hour professional tutoring",
          "GCSE exam preparation",
          "Personalised learning plan",
          "Session recording included",
          "Homework assignments",
        ],
        colour: "from-green-500 to-green-600",
        icon: Target,
      },
      {
        id: "session_alevel",
        name: "A-Level Tutoring Session",
        price: 35.0,
        duration: 60,
        subjects: [
          "Advanced Mathematics",
          "Further Maths",
          "Sciences",
          "Languages",
        ],
        features: [
          "1-hour advanced tutoring",
          "A-Level exam preparation",
          "University entrance prep",
          "Advanced problem solving",
          "Critical thinking development",
        ],
        colour: "from-blue-500 to-indigo-600",
        icon: Brain,
      },
      {
        id: "session_premium",
        name: "Premium 1-on-1 Session",
        price: 50.0,
        duration: 90,
        subjects: [
          "All subjects",
          "Exam preparation",
          "University preparation",
        ],
        features: [
          "90-minute intensive session",
          "Premium tutor access",
          "Customised curriculum",
          "University application help",
          "Career guidance included",
        ],
        colour: "from-purple-500 to-pink-600",
        icon: Award,
      },
    ],
    bundles: [
      {
        id: "bundle_5sessions",
        name: "5 Session Bundle",
        price: 106.25,
        originalPrice: 125.0,
        sessions: 5,
        savings: "15%",
        features: [
          "5 tutoring sessions",
          "Save 15% vs individual",
          "6-month validity",
          "Flexible scheduling",
          "All subjects included",
        ],
        colour: "from-teal-500 to-cyan-600",
        icon: Gift,
      },
      {
        id: "bundle_10sessions",
        name: "10 Session Bundle",
        price: 200.0,
        originalPrice: 250.0,
        sessions: 10,
        savings: "20%",
        features: [
          "10 tutoring sessions",
          "Save 20% vs individual",
          "12-month validity",
          "Priority booking",
          "Dedicated tutor matching",
        ],
        colour: "from-indigo-500 to-purple-600",
        icon: Star,
      },
    ],
  };

  const initiatePayment = async (packageId) => {
    try {
      setIsProcessing(true);
      setSelectedPackage(packageId);

      // Get current URL for success/cancel URLs
      const originUrl = window.location.origin;

      const requestBody = {
        package_id: packageId,
        origin_url: originUrl,
        user_id: user?.id || `guest_${Date.now()}`,
      };

      console.log("Initiating payment for package:", packageId);

      const response = await fetch(
        `${BACKEND_URL}/payments/v1/checkout/session`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(requestBody),
        },
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || "Failed to create payment session");
      }

      const data = await response.json();

      if (data.success && data.checkout_url) {
        // Show success toast
        toast({
          title: "🚀 Redirecting to Secure Payment",
          description: `Processing ${data.package.name} - £${data.amount}`,
        });

        // Redirect to Stripe Checkout
        window.location.href = data.checkout_url;
      } else {
        throw new Error("No checkout URL received");
      }
    } catch (error) {
      console.error("Payment error:", error);
      toast({
        title: "Payment Error",
        description: error.message || "Failed to start payment process",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
      setSelectedPackage(null);
    }
  };

  const PackageCard = ({ pkg, type }) => {
    const IconComponent = pkg.icon;

    return (
      <Card
        className={`relative overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 ${pkg.popular ? "ring-2 ring-purple-500" : ""}`}
      >
        {pkg.popular && (
          <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-center py-2 text-sm font-bold">
            🔥 MOST POPULAR
          </div>
        )}

        <CardHeader
          className={`bg-gradient-to-r ${pkg.colour} text-white ${pkg.popular ? "pt-12" : "pt-6"}`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-white bg-opacity-20 rounded-full">
                <IconComponent className="w-6 h-6" />
              </div>
              <div>
                <CardTitle className="text-xl font-bold">{pkg.name}</CardTitle>
                {type === "sessions" && (
                  <p className="text-sm opacity-90">{pkg.duration} minutes</p>
                )}
              </div>
            </div>
            {pkg.savings && (
              <Badge className="bg-white text-gray-900 font-bold">
                Save {pkg.savings}
              </Badge>
            )}
          </div>
        </CardHeader>

        <CardContent className="p-6">
          <div className="mb-6">
            <div className="flex items-baseline space-x-2">
              <span className="text-4xl font-bold text-gray-900">
                £{pkg.price}
              </span>
              {pkg.originalPrice && (
                <span className="text-xl text-gray-400 line-through">
                  £{pkg.originalPrice}
                </span>
              )}
              {type === "subscriptions" && (
                <span className="text-gray-600">/month</span>
              )}
            </div>
            {type === "bundles" && (
              <p className="text-sm text-gray-600 mt-1">
                {pkg.sessions} sessions • £
                {(pkg.price / pkg.sessions).toFixed(2)} per session
              </p>
            )}
          </div>

          <div className="space-y-3 mb-6">
            {pkg.features.map((feature, index) => (
              <div key={index} className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-gray-700">{feature}</span>
              </div>
            ))}
          </div>

          {pkg.subjects && (
            <div className="mb-6">
              <p className="text-sm font-medium text-gray-600 mb-2">
                Subjects included:
              </p>
              <div className="flex flex-wrap gap-2">
                {pkg.subjects.map((subject, index) => (
                  <Badge key={index} variant="outline" className="text-xs">
                    {subject}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          <Button
            onClick={() => initiatePayment(pkg.id)}
            disabled={isProcessing && selectedPackage === pkg.id}
            className={`w-full h-12 text-lg font-semibold bg-gradient-to-r ${pkg.colour} hover:opacity-90 transition-all duration-300`}
          >
            {isProcessing && selectedPackage === pkg.id ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                Processing...
              </>
            ) : (
              <>
                <CreditCard className="w-5 h-5 mr-2" />
                {type === "subscriptions" ? "Start Subscription" : "Buy Now"}
              </>
            )}
          </Button>

          {type === "subscriptions" && (
            <p className="text-xs text-gray-500 text-center mt-3">
              Cancel anytime • Secure payment by Stripe
            </p>
          )}
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-4">
              Professional Tutoring Plans
            </h1>
            <p className="text-xl opacity-90 mb-8 max-w-3xl mx-auto">
              Unlock your learning potential with our premium tutoring services.
              Real-time payments, instant access, and professional support.
            </p>
            <div className="flex items-center justify-center space-x-8 text-sm">
              <div className="flex items-center">
                <Shield className="w-5 h-5 mr-2" />
                Secure Payments
              </div>
              <div className="flex items-center">
                <Zap className="w-5 h-5 mr-2" />
                Instant Access
              </div>
              <div className="flex items-center">
                <Star className="w-5 h-5 mr-2" />
                4.9/5 Rating
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Subscription Plans */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Student Subscription Plans
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose the perfect plan for your learning journey. All plans
              include AI assistance and professional tutoring.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {packages.subscriptions.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} type="subscriptions" />
            ))}
          </div>
        </div>

        {/* Pay-per-Session */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Pay-per-Session Options
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Flexible tutoring sessions for when you need them. Perfect for
              exam preparation and specific topics.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {packages.sessions.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} type="sessions" />
            ))}
          </div>
        </div>

        {/* Session Bundles */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Session Bundles
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Save money with our session bundles. Perfect for long-term
              learning goals and exam preparation.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {packages.bundles.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} type="bundles" />
            ))}
          </div>
        </div>

        {/* Why Choose I Learn Tutors */}
        <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-3xl p-12">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why Choose I Learn Tutors?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Brain className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">AI-Powered Learning</h3>
              <p className="text-gray-600">
                Advanced AI tutoring available 24/7 for instant help
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Expert Tutors</h3>
              <p className="text-gray-600">
                Qualified professionals with proven track records
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Proven Results</h3>
              <p className="text-gray-600">
                95% of students improve grades within 3 months
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Secure Platform</h3>
              <p className="text-gray-600">
                Safe payments and data protection guaranteed
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfessionalPayments;
