import {
  ArrowLeft,
  CheckCircle,
  Crown,
  Gift,
  Heart,
  Sparkles,
  Star,
  Trophy,
  Zap,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import { Card, CardContent } from "../../ui/card";

export default function SuccessScreen() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 flex items-center justify-center p-4">
      <div>
        <Button
          variant="outline"
          onClick={() => {
            navigate("/waiting-list");
          }}
          className="flex items-start bg-transparent"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Button>
        <div className="max-w-2xl mx-auto text-center">
          {/* Welcome Message */}
          <Card className="bg-white shadow-2xl border-2 border-green-200 mb-8">
            <CardContent className="p-8">
              <h1 className="md:text-4xl text-2xl font-bold text-gray-900 mb-4">
                Welcome to the I Learn Tutors Family!
              </h1>
              <p className="text-lg text-gray-600 mb-6">
                Thank you for joining our exclusive waiting list! You're now
                among the first to experience the future of personalized
                learning.
              </p>

              <div className="flex items-center justify-center space-x-2 mb-6">
                <Badge className="bg-gradient-to-r from-green-500 to-teal-500 text-white px-4 py-2">
                  ✅ Registration Complete
                </Badge>
                <Badge className="bg-gradient-to-r from-teal-500 to-green-600 text-white px-4 py-2">
                  🚀 Priority Access Granted
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Perks Section */}
          <Card className="bg-gradient-to-br from-yellow-50 to-orange-50 border-2 border-yellow-200 mb-8">
            <CardContent className="p-8">
              <div className="flex items-center justify-center mb-6">
                <Crown className="w-8 h-8 text-yellow-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">
                  Your Exclusive Early Bird Perks
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-center p-4 bg-white rounded-xl shadow-md">
                  <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mr-4">
                    <Trophy className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">
                      50% Off First Month
                    </h3>
                    <p className="text-sm text-gray-600">
                      Save big on your subscription
                    </p>
                  </div>
                </div>

                <div className="flex items-center p-4 bg-white rounded-xl shadow-md">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-full flex items-center justify-center mr-4">
                    <Zap className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">
                      Priority Beta Access
                    </h3>
                    <p className="text-sm text-gray-600">
                      First to try new features
                    </p>
                  </div>
                </div>

                <div className="flex items-center p-4 bg-white rounded-xl shadow-md">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center mr-4">
                    <Gift className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">
                      Free Assessment Session
                    </h3>
                    <p className="text-sm text-gray-600">
                      Personalised learning evaluation
                    </p>
                  </div>
                </div>

                <div className="flex items-center p-4 bg-white rounded-xl shadow-md">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full flex items-center justify-center mr-4">
                    <Star className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">
                      Exclusive Resources
                    </h3>
                    <p className="text-sm text-gray-600">
                      Premium learning materials
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Next Steps */}
          <Card className="bg-gradient-to-br from-indigo-50 to-purple-50 border-2 border-indigo-200">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center justify-center">
                <Heart className="w-6 h-6 text-red-500 mr-2" />
                What Happens Next?
              </h2>

              <div className="space-y-4 text-left max-w-md mx-auto">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    1
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">
                      Confirmation Email
                    </h3>
                    <p className="text-sm text-gray-600">
                      Check your inbox for a welcome email with more details
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    2
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">
                      Platform Updates
                    </h3>
                    <p className="text-sm text-gray-600">
                      Get regular updates on our development progress
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    3
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">
                      Early Access Invitation
                    </h3>
                    <p className="text-sm text-gray-600">
                      Be the first to join when we launch
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Social Sharing */}
          {/* <div className="mt-8 text-center">
            <p className="text-gray-600 mb-4">Help us spread the word!</p>
            <div className="flex justify-center space-x-4">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">Share on Facebook</Button>
              <Button className="bg-blue-400 hover:bg-blue-500 text-white">Share on Twitter</Button>
              <Button className="bg-green-600 hover:bg-green-700 text-white">Share on WhatsApp</Button>
            </div>
          </div> */}
        </div>
      </div>
    </div>
  );
}
