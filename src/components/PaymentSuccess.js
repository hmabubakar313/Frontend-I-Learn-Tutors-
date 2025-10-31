import {
  ArrowRight,
  Calendar,
  CheckCircle,
  Clock,
  Crown,
  Download,
  Gift,
  Sparkles,
  Star,
  Trophy,
  Zap,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useToast } from "../hooks/use-toast";
import { BACKEND_URL } from "../services/api";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

const PaymentSuccess = () => {
  const { user } = useAuth();
  const { toast } = useToast();

  const [paymentData, setPaymentData] = useState(null);
  const [isPolling, setIsPolling] = useState(true);
  const [pollAttempts, setPollAttempts] = useState(0);

  useEffect(() => {
    // Get session ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const sessionId = urlParams.get("session_id");

    if (sessionId) {
      pollPaymentStatus(sessionId);
    } else {
      toast({
        title: "Invalid Session",
        description: "No payment session found",
        variant: "destructive",
      });
    }
  }, []);

  const pollPaymentStatus = async (sessionId, attempts = 0) => {
    const maxAttempts = 10;
    const pollInterval = 2000; // 2 seconds

    if (attempts >= maxAttempts) {
      setIsPolling(false);
      toast({
        title: "Status Check Timeout",
        description: "Please check your email for payment confirmation",
        variant: "destructive",
      });
      return;
    }

    try {
      console.log(`Polling payment status (attempt ${attempts + 1})...`);

      const response = await fetch(
        `${BACKEND_URL}/payments/v1/checkout/status/${sessionId}`,
      );

      if (!response.ok) {
        throw new Error("Failed to check payment status");
      }

      const data = await response.json();
      console.log("Payment status response:", data);

      if (data.payment_status === "paid") {
        setPaymentData(data);
        setIsPolling(false);

        // Show success celebration
        toast({
          title: "🎉 Payment Successful!",
          description: "Your subscription has been activated",
        });

        // Confetti effect
        setTimeout(() => {
          document.body.classList.add("celebration");
        }, 500);

        return;
      } else if (data.status === "expired") {
        setIsPolling(false);
        toast({
          title: "Payment Expired",
          description: "Payment session expired. Please try again.",
          variant: "destructive",
        });
        return;
      }

      // Continue polling if payment is still pending
      setPollAttempts(attempts + 1);
      setTimeout(
        () => pollPaymentStatus(sessionId, attempts + 1),
        pollInterval,
      );
    } catch (error) {
      console.error("Error checking payment status:", error);
      setIsPolling(false);
      toast({
        title: "Status Check Error",
        description: "Unable to verify payment. Please contact support.",
        variant: "destructive",
      });
    }
  };

  const getPackageDetails = () => {
    if (!paymentData) return null;

    const packageDetails = {
      student_basic: {
        name: "Basic Student Plan",
        features: [
          "50 AI questions/day",
          "2 tutor sessions/month",
          "Basic support",
        ],
        colour: "from-blue-500 to-blue-600",
        icon: CheckCircle,
      },
      student_premium: {
        name: "Premium Student Plan",
        features: [
          "Unlimited AI",
          "8 tutor sessions/month",
          "Priority support",
        ],
        colour: "from-purple-500 to-purple-600",
        icon: Crown,
      },
      student_pro: {
        name: "Pro Student Plan",
        features: ["Unlimited everything", "Priority AI", "Instant support"],
        colour: "from-yellow-500 to-orange-500",
        icon: Sparkles,
      },
      session_gcse: {
        name: "GCSE Tutoring Session",
        features: ["60-minute session", "GCSE preparation", "Expert tutor"],
        colour: "from-green-500 to-green-600",
        icon: Star,
      },
      session_alevel: {
        name: "A-Level Tutoring Session",
        features: [
          "60-minute session",
          "A-Level preparation",
          "Advanced tutor",
        ],
        colour: "from-blue-500 to-indigo-600",
        icon: Trophy,
      },
      session_premium: {
        name: "Premium 1-on-1 Session",
        features: ["90-minute session", "Premium tutor", "University prep"],
        colour: "from-purple-500 to-pink-600",
        icon: Crown,
      },
      bundle_5sessions: {
        name: "5 Session Bundle",
        features: ["5 tutoring sessions", "Save 15%", "6-month validity"],
        colour: "from-teal-500 to-cyan-600",
        icon: Gift,
      },
      bundle_10sessions: {
        name: "10 Session Bundle",
        features: ["10 tutoring sessions", "Save 20%", "12-month validity"],
        colour: "from-indigo-500 to-purple-600",
        icon: Gift,
      },
    };

    return (
      packageDetails[paymentData.package_id] || {
        name: "I Learn Tutors Service",
        features: ["Professional tutoring service"],
        colour: "from-gray-500 to-gray-600",
        icon: CheckCircle,
      }
    );
  };

  if (isPolling || !paymentData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="p-8 text-center">
            <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Processing Payment
            </h2>
            <p className="text-gray-600 mb-4">
              Please wait while we confirm your payment...
            </p>
            <div className="text-sm text-gray-500">
              Attempt {pollAttempts + 1} of 10
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const packageDetails = getPackageDetails();
  const IconComponent = packageDetails.icon;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Success Hero */}
      <div className="bg-gradient-to-r from-green-400 via-blue-500 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <div className="w-24 h-24 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-5xl font-bold mb-4">Payment Successful!</h1>
            <p className="text-xl opacity-90 mb-8">
              🎉 Welcome to I Learn Tutors Professional! Your learning journey
              starts now.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Payment Summary */}
        <Card className="mb-8 border-0 shadow-xl overflow-hidden">
          <div
            className={`bg-gradient-to-r ${packageDetails.colour} text-white p-6`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-white bg-opacity-20 rounded-full">
                  <IconComponent className="w-8 h-8" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold">{packageDetails.name}</h2>
                  <p className="opacity-90">Payment Confirmed</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold">
                  £{(paymentData.amount_total / 100).toFixed(2)}
                </p>
                <p className="text-sm opacity-75">GBP</p>
              </div>
            </div>
          </div>

          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-lg mb-3">Payment Details</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Transaction ID:</span>
                    <span className="font-mono">
                      {paymentData.session_id.slice(-8)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Status:</span>
                    <Badge className="bg-green-100 text-green-800">Paid</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Type:</span>
                    <span className="capitalize">
                      {paymentData.transaction_type}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Date:</span>
                    <span>{new Date().toLocaleDateString()}</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-3">What's Included</h3>
                <div className="space-y-2">
                  {packageDetails.features.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Next Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-bold text-lg mb-2">Instant Access</h3>
              <p className="text-gray-600 text-sm mb-4">
                Your subscription is now active. Start learning immediately!
              </p>
              <Button className="w-full bg-gradient-to-r from-blue-500 to-blue-600">
                <ArrowRight className="w-4 h-4 mr-2" />
                Go to Dashboard
              </Button>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="font-bold text-lg mb-2">
                Book Your First Session
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                Schedule a session with our expert tutors right away.
              </p>
              <Button variant="outline" className="w-full">
                <Calendar className="w-4 h-4 mr-2" />
                Schedule Now
              </Button>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Download className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-bold text-lg mb-2">Download Receipt</h3>
              <p className="text-gray-600 text-sm mb-4">
                Get your payment receipt for your records.
              </p>
              <Button variant="outline" className="w-full">
                <Download className="w-4 h-4 mr-2" />
                Download PDF
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Welcome Message */}
        <Card className="border-0 shadow-xl bg-gradient-to-r from-purple-50 to-blue-50">
          <CardContent className="p-8 text-center">
            <Sparkles className="w-16 h-16 text-purple-600 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Welcome to I Learn Tutors Professional!
            </h2>
            <p className="text-lg text-gray-600 mb-6 max-w-2xl mx-auto">
              You've just joined thousands of students achieving their academic
              goals. Our AI tutors and professional educators are ready to help
              you succeed.
            </p>
            <div className="flex items-center justify-center space-x-8 text-sm text-gray-500">
              <div className="flex items-center">
                <Star className="w-4 h-4 mr-1 text-yellow-500" />
                4.9/5 Student Rating
              </div>
              <div className="flex items-center">
                <Trophy className="w-4 h-4 mr-1 text-purple-500" />
                95% Grade Improvement
              </div>
              <div className="flex items-center">
                <Clock className="w-4 h-4 mr-1 text-blue-500" />
                24/7 AI Support
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default PaymentSuccess;
