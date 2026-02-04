/* eslint-disable */

import { Gift, Heart, Shield, Users, X } from "lucide-react";
import { useState } from "react";
import { BACKEND_URL } from "@/services/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const CharityDonationForm = ({ isOpen = true, onClose } : {
    isOpen?: boolean;
    onClose?: () => void;
}) => {
  const [selectedAmount, setSelectedAmount] = useState(25);
  const [customAmount, setCustomAmount] = useState("");
  const [coverAdminFees, setCoverAdminFees] = useState(false);
  const [donorName, setDonorName] = useState("");
  const [donorEmail, setDonorEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const presetAmounts = [
    { amount: 5, description: "1 hour of tutoring" },
    { amount: 25, description: "1 week AI assistant access" },
    { amount: 50, description: "10 hours of tutoring" },
    { amount: 100, description: "Exam materials for 10 students" },
    { amount: 250, description: "Half scholarship for 1 student" },
    { amount: 500, description: "Full scholarship for 1 student" },
  ];

  const adminFeePercentage = 3.5; // 3.5% to cover payment processing and platform costs
  const donationAmount = customAmount
    ? parseFloat(customAmount)
    : selectedAmount;
  const adminFee = coverAdminFees
    ? Math.round(((donationAmount * adminFeePercentage) / 100) * 100) / 100
    : 0;
  const totalAmount = donationAmount + adminFee;

  const handleDonate = async () => {
    if (!donorName || !donorEmail || donationAmount < 1) {
      alert(
        "Please fill in all required fields and ensure donation amount is at least £1",
      );
      return;
    }

    setIsLoading(true);
    try {
      // const paymentData = {
      //   amount: totalAmount,
      //   currency: "gbp",
      //   payment_type: "charity_donation",
      //   description: `Charity donation: £${donationAmount}${
      //     coverAdminFees ? ` + £${adminFee} admin fee` : ""
      //   } to support vulnerable students`,
      //   donation_amount: donationAmount,
      //   admin_fee: adminFee,
      //   covers_admin: coverAdminFees,
      //   donor_name: donorName,
      //   donor_email: donorEmail,
      //   success_url: `${window.location.origin}/donation-success`,
      //   cancel_url: `${window.location.origin}/`,
      // };

      // Create Stripe checkout session for donation
      const response = await fetch(`${BACKEND_URL}/donations/create-payment`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          amount: totalAmount,
          currency: "gbp",
          donation_type: "one-time",
          donor_message: `Donation from ${donorName}: £${donationAmount}${
            coverAdminFees ? ` + £${adminFee} admin fee` : ""
          }`,
        }),
      });

      if (response.ok) {
        const result = await response.json();
        if (result.success && result.checkout_url) {
          window.location.href = result.checkout_url;
        } else {
          throw new Error("Invalid payment response");
        }
      } else {
        const errorData = await response.json();
        throw new Error(
          errorData.detail || "Failed to create donation session",
        );
      }
    } catch (error) {
      console.error("Donation error:", error);
      alert(
        "Unable to process donation. Please try again or contact charity@ilearnttutors.com",
      );
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  // Handle standalone page usage (when no onClose function is provided)
  const isStandalonePage = !onClose;

  return (
    <div className="w-full max-w-4xl mx-auto my-8 p-6 bg-gradient-to-br from-blue-50 to-green-50 rounded-xl">
      <div className="w-full bg-white rounded-xl shadow-xl p-8 relative">
        {!isStandalonePage && (
          <Button
            onClick={onClose}
            variant="outline"
            size="sm"
            className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
          >
            <X className="w-4 h-4" />
          </Button>
        )}

        <Card>
          <CardHeader className="bg-gradient-to-r from-red-600 to-pink-600 text-white">
            <CardTitle className="flex items-center text-2xl mb-2">
              <Heart className="w-8 h-8 mr-3" />
              Support Vulnerable Students
            </CardTitle>
            <div className="space-y-2">
              <p className="text-red-100">
                Collectively helping vulnerable students all around the world
              </p>
              <p className="text-lg font-semibold text-white">
                "Be the Future of Your Future."
              </p>
              <p className="text-red-100 text-sm">
                Help provide free education to children who can't afford
                tutoring - from the UK to international communities
              </p>
            </div>
          </CardHeader>

          <CardContent className="p-6 space-y-6">
            {/* Donor Information */}
            <div className="space-y-4">
              <h3 className="font-semibold text-lg text-gray-900">
                Donor Information
              </h3>

              {/* Global Impact Banner */}
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-lg p-4">
                <h4 className="font-semibold text-blue-800 mb-2">
                  🌍 Our Global Educational Mission
                </h4>
                <div className="text-sm text-blue-700 space-y-1">
                  <p>
                    <strong>Currently Active:</strong> Morocco (Fez) - Providing
                    education support to vulnerable students
                  </p>
                  <p>
                    <strong>Expanding To:</strong> Gaza, Africa, and other
                    destitute countries worldwide
                  </p>
                  <p>
                    <strong>Mission:</strong> Our Live Tutors are changing lives
                    to create the next generation of Leaders and Entrepreneurs
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="full-name"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={donorName}
                    onChange={(e) => setDonorName(e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500"
                    placeholder="Your full name"
                    required
                  />
                </div>
                <div>
                  <label
                    htmlFor="email-address"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={donorEmail}
                    onChange={(e) => setDonorEmail(e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500"
                    placeholder="your.email@example.com"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Donation Amount Selection */}
            <div className="space-y-4">
              <h3 className="font-semibold text-lg text-gray-900">
                Choose Donation Amount
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {presetAmounts.map((preset) => (
                  <button
                    key={preset.amount}
                    onClick={() => {
                      setSelectedAmount(preset.amount);
                      setCustomAmount("");
                    }}
                    className={`p-4 rounded-lg border-2 transition-all text-left ${
                      selectedAmount === preset.amount && !customAmount
                        ? "border-red-500 bg-red-50"
                        : "border-gray-200 hover:border-red-300"
                    }`}
                  >
                    <div className="font-bold text-lg">£{preset.amount}</div>
                    <div className="text-sm text-gray-600">
                      {preset.description}
                    </div>
                  </button>
                ))}
              </div>

              <div>
                <label
                  htmlFor="customer-amout"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Custom Amount (£)
                </label>
                <input
                  type="number"
                  min="1"
                  step="0.01"
                  value={customAmount}
                  onChange={(e) => {
                    setCustomAmount(e.target.value);
                    setSelectedAmount(0);
                  }}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500"
                  placeholder="Enter custom amount"
                />
              </div>
            </div>

            {/* Admin Fee Option */}
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 mt-1">
                  <Shield className="w-5 h-5 text-blue-600" />
                </div>
                <div className="flex-1">
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={coverAdminFees}
                      onChange={(e) => setCoverAdminFees(e.target.checked)}
                      className="mr-3 w-4 h-4 text-red-600 rounded focus:ring-red-500"
                    />
                    <div>
                      <span className="font-medium text-gray-900">
                        Cover admin fees (+£{adminFee.toFixed(2)})
                      </span>
                      <p className="text-sm text-gray-600 mt-1">
                        Help us cover payment processing costs (
                        {adminFeePercentage}%) so 100% of your £
                        {donationAmount.toFixed(2)} donation goes directly to
                        students.
                      </p>
                    </div>
                  </label>
                </div>
              </div>
            </div>

            {/* Donation Summary */}
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-2">
                Donation Summary
              </h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Donation to students:</span>
                  <span className="font-medium">
                    £{donationAmount.toFixed(2)}
                  </span>
                </div>
                {coverAdminFees && (
                  <div className="flex justify-between">
                    <span>Admin fee ({adminFeePercentage}%):</span>
                    <span className="font-medium">£{adminFee.toFixed(2)}</span>
                  </div>
                )}
                <div className="border-t pt-2 flex justify-between font-bold">
                  <span>Total payment:</span>
                  <span>£{totalAmount.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Impact Information */}
            <div className="bg-green-50 p-4 rounded-lg">
              <div className="flex items-center mb-3">
                <Users className="w-5 h-5 text-green-600 mr-2" />
                <h4 className="font-semibold text-green-900">
                  Your Global Impact
                </h4>
              </div>
              <p className="text-sm text-green-800 mb-2">
                Your £{donationAmount.toFixed(2)} donation will provide{" "}
                {donationAmount >= 500
                  ? "a full scholarship for one student"
                  : donationAmount >= 250
                    ? "half a scholarship for one student"
                    : donationAmount >= 100
                      ? "exam materials for 10 students"
                      : donationAmount >= 50
                        ? "10 hours of tutoring"
                        : donationAmount >= 25
                          ? "1 week of AI assistant access"
                          : `${Math.floor(donationAmount / 5)} hours of tutoring`}{" "}
                for vulnerable students.
              </p>
              <div className="text-xs text-green-700 bg-green-100 p-2 rounded">
                <strong>Global Reach:</strong> Currently assisting education in
                Morocco (Fez), with plans to expand to Gaza, Africa, and other
                destitute countries. Our Live Tutors are changing lives to
                create the next generation of Leaders and Entrepreneurs
                worldwide.
              </div>
            </div>

            {/* Donate Button */}
            <Button
              onClick={handleDonate}
              disabled={
                isLoading || !donorName || !donorEmail || donationAmount < 1
              }
              className="w-full bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white py-4 text-lg font-semibold disabled:opacity-50"
            >
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Processing...
                </>
              ) : (
                <>
                  <Gift className="w-5 h-5 mr-2" />
                  Donate £{totalAmount.toFixed(2)} via Stripe
                </>
              )}
            </Button>

            <p className="text-xs text-gray-500 text-center">
              Secure payment processing by Stripe. You'll receive a receipt via
              email.
              <br />I Learn Tutors is committed to transparency - view our
              impact reports at charity@ilearnttutors.com
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default CharityDonationForm;
