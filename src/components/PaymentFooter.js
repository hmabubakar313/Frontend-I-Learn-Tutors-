import {
  CheckCircle2,
  Clock,
  CreditCard,
  FileText,
  Shield,
  Star,
  Zap,
} from "lucide-react";
import React from "react";
import { BACKEND_URL } from "../services/api";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";

const PaymentFooter = () => {
  const handleInstantPayment = (service) => {
    const paymentUrls = {
      "assignment-1500": `${BACKEND_URL}/ai-assignments/instant-payment-redirect?word_count=1500&deadline=7&quality=standard`,
      "assignment-2500": `${BACKEND_URL}/ai-assignments/instant-payment-redirect?word_count=2500&deadline=7&quality=premium`,
      "assignment-3000": `${BACKEND_URL}/ai-assignments/instant-payment-redirect?word_count=3000&deadline=7&quality=professional`,
      "urgent-24h": `${BACKEND_URL}/ai-assignments/instant-payment-redirect?word_count=1500&deadline=1&quality=standard&urgent=true`,
    };

    const url = paymentUrls[service];
    if (url) {
      window.open(url, "_blank");
    }
  };

  return (
    <div className="bg-gradient-to-r from-blue-900 via-purple-900 to-blue-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-2">
            🚀 Professional Assignment Writing
          </h2>
          <p className="text-blue-200 text-lg">
            Instant payment processing • No refunds • Professional quality
            guaranteed
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white/10 backdrop-blur border-white/20 hover:bg-white/20 transition-all duration-300">
            <CardContent className="p-6 text-center">
              <div className="bg-green-500 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Standard Package</h3>
              <div className="text-3xl font-bold text-green-400 mb-2">
                £19.49
              </div>
              <p className="text-sm text-blue-200 mb-4">
                1500 words • 7 days delivery
              </p>
              <ul className="text-xs text-left space-y-1 mb-4">
                <li className="flex items-center">
                  <CheckCircle2 className="w-3 h-3 mr-1 text-green-400" />
                  2:1 Quality Standard
                </li>
                <li className="flex items-center">
                  <CheckCircle2 className="w-3 h-3 mr-1 text-green-400" />
                  Plagiarism-free content
                </li>
                <li className="flex items-center">
                  <CheckCircle2 className="w-3 h-3 mr-1 text-green-400" />
                  Professional formatting
                </li>
              </ul>
              <Button
                className="w-full bg-green-600 hover:bg-green-700 text-white font-bold"
                onClick={() => handleInstantPayment("assignment-1500")}
              >
                <CreditCard className="w-4 h-4 mr-2" />
                PAY NOW
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur border-white/20 hover:bg-white/20 transition-all duration-300 ring-2 ring-yellow-400">
            <CardContent className="p-6 text-center">
              <div className="bg-yellow-500 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Premium Package</h3>
              <div className="text-3xl font-bold text-yellow-400 mb-2">
                £32.49
              </div>
              <p className="text-sm text-blue-200 mb-4">
                2500 words • 7 days delivery
              </p>
              <ul className="text-xs text-left space-y-1 mb-4">
                <li className="flex items-center">
                  <CheckCircle2 className="w-3 h-3 mr-1 text-green-400" />
                  First Class Quality
                </li>
                <li className="flex items-center">
                  <CheckCircle2 className="w-3 h-3 mr-1 text-green-400" />
                  Advanced research
                </li>
                <li className="flex items-center">
                  <CheckCircle2 className="w-3 h-3 mr-1 text-green-400" />
                  Bibliography included
                </li>
              </ul>
              <Button
                className="w-full bg-yellow-600 hover:bg-yellow-700 text-white font-bold"
                onClick={() => handleInstantPayment("assignment-2500")}
              >
                <CreditCard className="w-4 h-4 mr-2" />
                PAY NOW
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur border-white/20 hover:bg-white/20 transition-all duration-300">
            <CardContent className="p-6 text-center">
              <div className="bg-purple-500 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Professional</h3>
              <div className="text-3xl font-bold text-purple-400 mb-2">
                £38.99
              </div>
              <p className="text-sm text-blue-200 mb-4">
                3000 words • 7 days delivery
              </p>
              <ul className="text-xs text-left space-y-1 mb-4">
                <li className="flex items-center">
                  <CheckCircle2 className="w-3 h-3 mr-1 text-green-400" />
                  Masters/PhD Quality
                </li>
                <li className="flex items-center">
                  <CheckCircle2 className="w-3 h-3 mr-1 text-green-400" />
                  Expert-level analysis
                </li>
                <li className="flex items-center">
                  <CheckCircle2 className="w-3 h-3 mr-1 text-green-400" />
                  Academic citations
                </li>
              </ul>
              <Button
                className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold"
                onClick={() => handleInstantPayment("assignment-3000")}
              >
                <CreditCard className="w-4 h-4 mr-2" />
                PAY NOW
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur border-red-500 hover:bg-white/20 transition-all duration-300 ring-2 ring-red-500">
            <CardContent className="p-6 text-center">
              <div className="bg-red-500 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">URGENT 24H</h3>
              <div className="text-3xl font-bold text-red-400 mb-2">£23.99</div>
              <p className="text-sm text-blue-200 mb-4">
                1500 words • 24 hours
              </p>
              <ul className="text-xs text-left space-y-1 mb-4">
                <li className="flex items-center">
                  <CheckCircle2 className="w-3 h-3 mr-1 text-green-400" />
                  24-hour delivery
                </li>
                <li className="flex items-center">
                  <CheckCircle2 className="w-3 h-3 mr-1 text-green-400" />
                  Priority processing
                </li>
                <li className="flex items-center">
                  <CheckCircle2 className="w-3 h-3 mr-1 text-green-400" />
                  Express service
                </li>
              </ul>
              <Button
                className="w-full bg-red-600 hover:bg-red-700 text-white font-bold animate-pulse"
                onClick={() => handleInstantPayment("urgent-24h")}
              >
                <Clock className="w-4 h-4 mr-2" />
                URGENT PAY NOW
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8 pt-8 border-t border-white/20">
          <div className="text-center">
            <Shield className="w-8 h-8 text-green-400 mx-auto mb-2" />
            <h4 className="font-semibold">100% Secure Payment</h4>
            <p className="text-sm text-blue-200">Stripe-powered encryption</p>
          </div>
          <div className="text-center">
            <CheckCircle2 className="w-8 h-8 text-green-400 mx-auto mb-2" />
            <h4 className="font-semibold">Plagiarism-Free</h4>
            <p className="text-sm text-blue-200">
              Professional quality guaranteed
            </p>
          </div>
          <div className="text-center">
            <Zap className="w-8 h-8 text-green-400 mx-auto mb-2" />
            <h4 className="font-semibold">Instant Processing</h4>
            <p className="text-sm text-blue-200">Work starts immediately</p>
          </div>
        </div>

        <div className="text-center mt-8 pt-4 border-t border-white/20">
          <p className="text-xs text-red-300 font-semibold">
            🚨 NO REFUNDS POLICY - All sales are final. Payment must be
            completed before work begins.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PaymentFooter;
