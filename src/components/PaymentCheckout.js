import {
  CheckCircle,
  Clock,
  CreditCard,
  ExternalLink,
  Loader2,
  Pound,
  Shield,
  Star,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useToast } from "../hooks/use-toast";
import PaymentService from "../services/paymentService";
import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";

const PaymentCheckout = ({ session, onPaymentSuccess, onCancel }) => {
  const { user } = useAuth();
  const { toast } = useToast();

  const [processing, setProcessing] = useState(false);
  const [paymentError, setPaymentError] = useState("");

  const handlePayment = async () => {
    if (!user || user.user_type !== "student") {
      setPaymentError("Only students can make payments");
      return;
    }

    setProcessing(true);
    setPaymentError("");

    try {
      const paymentData = {
        tutor_id: session.tutor_id,
        session_id: session.id,
        amount: session.amount,
        currency: "gbp",
        payment_type: "session",
        description: `${session.subject} tutoring with ${session.tutor_name}`,
        success_url: PaymentService.getSuccessUrl(),
        cancel_url: PaymentService.getCancelUrl(),
      };

      await PaymentService.createCheckoutSession(user.id, paymentData);

      // The user will be redirected to Stripe Checkout
      // onPaymentSuccess will be called when they return
    } catch (error) {
      console.error("Payment error:", error);
      setPaymentError("Failed to initiate payment. Please try again.");
      setProcessing(false);

      toast({
        title: "Payment Error",
        description: error.message || "Failed to process payment",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <Card className="shadow-xl border-0">
        <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50">
          <CardTitle className="flex items-center text-xl">
            <CreditCard className="w-5 h-5 mr-2 text-blue-600" />
            Secure Payment with Stripe
          </CardTitle>
          <CardDescription>
            Pay securely for your I Learn Tutors tutoring session
          </CardDescription>
        </CardHeader>

        <CardContent className="p-6">
          {/* Session Details */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-6">
            <h3 className="font-semibold text-gray-900 mb-3">
              Session Details
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Subject:</span>
                <span className="font-medium">{session.subject}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Tutor:</span>
                <span className="font-medium">{session.tutor_name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Duration:</span>
                <span className="font-medium">
                  <Clock className="w-4 h-4 inline mr-1" />
                  {session.duration_minutes || 60} minutes
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Date & Time:</span>
                <span className="font-medium">
                  {new Date(session.scheduled_date).toLocaleDateString("en-GB")}
                </span>
              </div>
              <div className="flex justify-between items-center pt-2 border-t">
                <span className="text-gray-900 font-semibold">Total:</span>
                <span className="text-xl font-bold text-green-600">
                  <Pound className="w-5 h-5 inline" />
                  {session.amount}
                </span>
              </div>
            </div>
          </div>

          {/* Payment Method Info */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <div className="flex items-start space-x-3">
              <CreditCard className="w-5 h-5 text-blue-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-blue-900">
                  Secure Stripe Checkout
                </h4>
                <p className="text-sm text-blue-700 mt-1">
                  You'll be redirected to Stripe's secure payment page to
                  complete your transaction. All major cards accepted.
                </p>
              </div>
            </div>
          </div>

          {paymentError && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4">
              <p className="text-sm text-red-600">{paymentError}</p>
            </div>
          )}

          <div className="flex items-center space-x-2 text-sm text-gray-600 mb-6">
            <Shield className="w-4 h-4 text-green-500" />
            <span>
              Your payment is secured by Stripe with 256-bit SSL encryption
            </span>
          </div>

          <div className="space-y-3">
            <Button
              onClick={handlePayment}
              disabled={processing}
              className="w-full bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 py-3"
            >
              {processing ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Redirecting to Stripe...
                </>
              ) : (
                <>
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Pay £{session.amount} with Stripe
                </>
              )}
            </Button>

            <Button
              type="button"
              variant="outline"
              onClick={onCancel}
              className="w-full"
              disabled={processing}
            >
              Cancel
            </Button>
          </div>

          {/* Trust Badges */}
          <div className="mt-6 pt-4 border-t border-gray-200">
            <div className="flex items-center justify-center space-x-4 text-xs text-gray-500">
              <div className="flex items-center">
                <Shield className="w-3 h-3 mr-1" />
                <span>SSL Secured</span>
              </div>
              <div className="flex items-center">
                <Star className="w-3 h-3 mr-1" />
                <span>Trusted by 10,000+ families</span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="w-3 h-3 mr-1" />
                <span>Money-back guarantee</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PaymentCheckout;
