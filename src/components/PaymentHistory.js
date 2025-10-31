import {
  AlertTriangle,
  Calendar,
  CheckCircle2,
  Clock,
  CreditCard,
  Download,
  FileText,
  Receipt,
} from "lucide-react";
import React, { useEffect, useState } from "react";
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

const PaymentHistory = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [subscriptionStatus, setSubscriptionStatus] = useState(null);

  useEffect(() => {
    fetchPaymentHistory();
    fetchSubscriptionStatus();
  }, []);

  const fetchPaymentHistory = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${BACKEND_URL}/payments/history`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("authToken")}`,
          "Content-Type": "application/json",
        },
      });

      if (response.ok) {
        const data = await response.json();
        setPayments(data.payments || []);
      } else {
        // If API fails, use mock data
        setPayments(generateMockPayments());
      }
    } catch (error) {
      console.error("Failed to fetch payment history:", error);
      setPayments(generateMockPayments());
    } finally {
      setLoading(false);
    }
  };

  const fetchSubscriptionStatus = async () => {
    try {
      const response = await fetch(`${BACKEND_URL}/subscriptions/status`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("authToken")}`,
          "Content-Type": "application/json",
        },
      });

      if (response.ok) {
        const data = await response.json();
        setSubscriptionStatus(data);
      } else {
        // If API fails, use mock data
        setSubscriptionStatus({
          status: user?.subscription_status || "inactive",
          plan:
            user?.subscription_status === "active" ? "Premium Monthly" : null,
          next_billing_date:
            user?.subscription_status === "active"
              ? new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
              : null,
          payment_method:
            user?.subscription_status === "active"
              ? "Visa ending in 4242"
              : null,
        });
      }
    } catch (error) {
      console.error("Failed to fetch subscription status:", error);
      setSubscriptionStatus({
        status: user?.subscription_status || "inactive",
        plan: user?.subscription_status === "active" ? "Premium Monthly" : null,
        next_billing_date:
          user?.subscription_status === "active"
            ? new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
            : null,
        payment_method:
          user?.subscription_status === "active" ? "Visa ending in 4242" : null,
      });
    }
  };

  const generateMockPayments = () => {
    // Generate some mock payment data
    const mockPayments = [];

    // Add subscription payment if user is subscribed
    if (user?.subscription_status === "active") {
      mockPayments.push({
        id: "sub_123456",
        date: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
        amount: 14.99,
        currency: "GBP",
        description: "Premium Monthly Subscription",
        status: "completed",
        type: "subscription",
        receipt_url: "#",
      });
    }

    // Add some worksheet purchases
    mockPayments.push(
      {
        id: "pay_789012",
        date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
        amount: 1.5,
        currency: "GBP",
        description: "Mathematics Worksheet 5",
        status: "completed",
        type: "worksheet",
        receipt_url: "#",
      },
      {
        id: "pay_345678",
        date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
        amount: 1.5,
        currency: "GBP",
        description: "English Literature Worksheet 7",
        status: "completed",
        type: "worksheet",
        receipt_url: "#",
      },
    );

    return mockPayments;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const formatCurrency = (amount, currency) => {
    return new Intl.NumberFormat("en-GB", {
      style: "currency",
      currency: currency || "GBP",
    }).format(amount);
  };

  const handleDownloadReceipt = (payment) => {
    if (payment.receipt_url) {
      window.open(payment.receipt_url, "_blank");
    } else {
      toast({
        title: "Receipt Unavailable",
        description: "The receipt for this payment is not available.",
        variant: "destructive",
      });
    }
  };

  const handleCancelSubscription = async () => {
    try {
      const confirmed = window.confirm(
        "Are you sure you want to cancel your subscription? You'll lose access to premium features at the end of your billing period.",
      );

      if (!confirmed) return;

      const response = await fetch(`${BACKEND_URL}/subscriptions/cancel`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("authToken")}`,
          "Content-Type": "application/json",
        },
      });

      if (response.ok) {
        toast({
          title: "Subscription Cancelled",
          description:
            "Your subscription has been cancelled. You'll have access until the end of your billing period.",
        });

        // Update subscription status
        setSubscriptionStatus((prev) => ({
          ...prev,
          status: "cancelled",
          cancellation_date: new Date().toISOString(),
        }));
      } else {
        throw new Error("Failed to cancel subscription");
      }
    } catch (error) {
      console.error("Failed to cancel subscription:", error);

      toast({
        title: "Cancellation Failed",
        description:
          "We couldn't cancel your subscription. Please try again or contact support.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Payment History</h1>

      {/* Subscription Status Card */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center">
            <CreditCard className="w-5 h-5 mr-2 text-blue-600" />
            Subscription Status
          </CardTitle>
          <CardDescription>
            Your current subscription plan and billing information
          </CardDescription>
        </CardHeader>
        <CardContent>
          {subscriptionStatus ? (
            <div>
              <div className="flex items-center mb-4">
                <Badge
                  className={
                    subscriptionStatus.status === "active"
                      ? "bg-green-100 text-green-800"
                      : subscriptionStatus.status === "cancelled"
                        ? "bg-orange-100 text-orange-800"
                        : "bg-gray-100 text-gray-800"
                  }
                >
                  {subscriptionStatus.status === "active"
                    ? "Active"
                    : subscriptionStatus.status === "cancelled"
                      ? "Cancelled"
                      : "Inactive"}
                </Badge>

                {subscriptionStatus.plan && (
                  <span className="ml-3 text-gray-700 font-medium">
                    {subscriptionStatus.plan}
                  </span>
                )}
              </div>

              {subscriptionStatus.status === "active" && (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <div className="text-sm text-gray-500 mb-1 flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        Next Billing Date
                      </div>
                      <div className="font-medium">
                        {formatDate(subscriptionStatus.next_billing_date)}
                      </div>
                    </div>

                    <div className="bg-gray-50 p-3 rounded-lg">
                      <div className="text-sm text-gray-500 mb-1 flex items-center">
                        <CreditCard className="w-4 h-4 mr-1" />
                        Payment Method
                      </div>
                      <div className="font-medium">
                        {subscriptionStatus.payment_method}
                      </div>
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    className="text-red-600 border-red-200 hover:bg-red-50"
                    onClick={handleCancelSubscription}
                  >
                    Cancel Subscription
                  </Button>
                </>
              )}

              {subscriptionStatus.status === "cancelled" && (
                <div className="bg-orange-50 p-4 rounded-lg">
                  <div className="flex items-center text-orange-800">
                    <AlertTriangle className="w-5 h-5 mr-2" />
                    <p>
                      Your subscription has been cancelled and will end on{" "}
                      {formatDate(subscriptionStatus.next_billing_date)}.
                    </p>
                  </div>
                </div>
              )}

              {subscriptionStatus.status === "inactive" && (
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="flex items-center text-blue-800">
                    <CreditCard className="w-5 h-5 mr-2" />
                    <p>
                      You don't have an active subscription. Subscribe to access
                      premium features!
                    </p>
                  </div>
                  <Button
                    className="mt-3 bg-blue-600 hover:bg-blue-700"
                    onClick={() =>
                      (window.location.href = "/student/subscriptions")
                    }
                  >
                    View Subscription Plans
                  </Button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center justify-center h-24">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Payment History */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Receipt className="w-5 h-5 mr-2 text-blue-600" />
            Payment History
          </CardTitle>
          <CardDescription>
            Your recent payments and transactions
          </CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex items-center justify-center h-24">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
          ) : payments.length > 0 ? (
            <div className="space-y-4">
              {payments.map((payment) => (
                <div
                  key={payment.id}
                  className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center mb-1">
                        <h3 className="font-medium text-gray-900">
                          {payment.description}
                        </h3>
                        <Badge
                          className={`ml-3 ${
                            payment.status === "completed"
                              ? "bg-green-100 text-green-800"
                              : payment.status === "pending"
                                ? "bg-yellow-100 text-yellow-800"
                                : "bg-red-100 text-red-800"
                          }`}
                        >
                          {payment.status === "completed"
                            ? "Paid"
                            : payment.status === "pending"
                              ? "Pending"
                              : "Failed"}
                        </Badge>
                      </div>

                      <div className="flex items-center text-sm text-gray-500 space-x-4">
                        <span className="flex items-center">
                          <Clock className="w-3 h-3 mr-1" />
                          {formatDate(payment.date)}
                        </span>
                        <span className="flex items-center">
                          <FileText className="w-3 h-3 mr-1" />
                          {payment.type === "subscription"
                            ? "Subscription"
                            : "One-time purchase"}
                        </span>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="font-bold text-lg text-gray-900">
                        {formatCurrency(payment.amount, payment.currency)}
                      </div>

                      {payment.status === "completed" && (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-blue-600 hover:text-blue-800 hover:bg-blue-50 mt-1"
                          onClick={() => handleDownloadReceipt(payment)}
                        >
                          <Download className="w-3 h-3 mr-1" />
                          Receipt
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Receipt className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <h3 className="text-lg font-medium text-gray-900 mb-1">
                No payment history
              </h3>
              <p className="text-gray-500">
                You haven't made any payments yet.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default PaymentHistory;
