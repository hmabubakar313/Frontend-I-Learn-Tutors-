import { ArrowLeft, Home, RefreshCw, XCircle } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

const PaymentCancelled = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleBackToDashboard = () => {
    if (user?.user_type === "student") {
      navigate("/student");
    } else if (user?.user_type === "tutor") {
      navigate("/tutor");
    } else {
      navigate("/");
    }
  };

  const handleTryAgain = () => {
    // Navigate back to the previous page or dashboard
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      handleBackToDashboard();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-orange-50 flex items-center justify-center p-4">
      <Card className="max-w-md w-full shadow-xl border-0">
        <CardHeader className="text-center bg-gradient-to-r from-red-50 to-orange-50">
          <div className="mx-auto w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
            <XCircle className="w-8 h-8 text-red-600" />
          </div>
          <CardTitle className="text-2xl text-red-800">
            Payment Cancelled
          </CardTitle>
        </CardHeader>

        <CardContent className="p-6">
          <div className="text-center mb-6">
            <p className="text-gray-600 mb-4">
              Your payment was cancelled. No charges have been made to your
              account.
            </p>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6">
            <h4 className="font-medium text-amber-900 mb-2">Don't worry!</h4>
            <ul className="text-sm text-amber-700 space-y-1">
              <li>• Your session is still available for booking</li>
              <li>• You can try the payment again anytime</li>
              <li>• Contact support if you need help</li>
            </ul>
          </div>

          <div className="space-y-3">
            <Button
              onClick={handleTryAgain}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Try Payment Again
            </Button>

            <Button
              onClick={handleBackToDashboard}
              variant="outline"
              className="w-full"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>

            <Button
              variant="ghost"
              onClick={() => navigate("/")}
              className="w-full"
            >
              <Home className="w-4 h-4 mr-2" />
              Go to Homepage
            </Button>
          </div>

          <div className="mt-6 pt-4 border-t border-gray-200 text-center">
            <p className="text-xs text-gray-500">
              Need help? Contact our support team at{" "}
              <a
                href="mailto:support@ilearnttutors.com"
                className="text-blue-600 hover:underline"
              >
                support@ilearnttutors.com
              </a>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PaymentCancelled;
