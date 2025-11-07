import { useUser } from "@clerk/clerk-react";
import { useEffect, useState } from "react";
import { Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { useToast } from "../hooks/use-toast";
import { BACKEND_URL } from "../services/api";
import AdSystem from "./AdSystem";
import AITutorInterface from "./AITutorInterface";
import AssignmentHelpCenter from "./AssignmentHelpCenter";
import AudioSetup from "./AudioSetup";
import { AppSidebar } from "./app-sidebar";
import CalendarBooking from "./CalendarBooking";
import ChangePasswordModal from "./ChangePasswordModal";
import CharityDonation from "./CharityDonation";
import CompleteWorkingVideoCall from "./CompleteWorkingVideoCall";
import FindTutors from "./FindTutors";
import FixedHomeworkUpload from "./FixedHomeworkUpload";
import InteractiveLessonPlayer from "./InteractiveLessonPlayer";
import KhanAcademyContent from "./KhanAcademyContent";
import LanguageLearning from "./LanguageLearning";
import LiveTutoringRequest from "./LiveTutoringRequest";
import MessagingSystem from "./MessagingSystem";
import MySessions from "./MySessions";
import PracticeExercises from "./PracticeExercises";
import PrintableWorksheets from "./PrintableWorksheets";
import QuickAIChat from "./QuickAIChat";
// Import your existing components
import StudentOverview from "./StudentOverview";
import StudyMaterialsNew from "./StudyMaterialsNew";
import SubscriptionTiers from "./SubscriptionTiers";
import TrialExpiredModal, { useTrialChecker } from "./TrialExpiredModal";
import { Button } from "./ui/button";
import { SidebarInset, SidebarProvider } from "./ui/sidebar";
import VideoTestQuick from "./VideoTestQuick";
import VisualLearningWorksheets from "./VisualLearningWorksheets";

const StudentDashboard = () => {
  const { user, logout } = useUser();
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);
  const [showChangePasswordModal, setShowChangePasswordModal] = useState(false);
  const [showPasswordChangePrompt, setShowPasswordChangePrompt] =
    useState(false);
  const [loading, setLoading] = useState(true);
  const [showAIChat, setShowAIChat] = useState(false);
  const [aiChatMinimized, setAiChatMinimized] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState("");

  // Trial checking - must be called before any conditional returns
  const { isTrialExpired, formatTimeRemaining } = useTrialChecker(user);

  // All useEffect hooks must be at the top
  useEffect(() => {
    // Check if user is properly authenticated
    const storedUser = localStorage.getItem("ilearnttutors_user");
    if (!storedUser && !user) {
      // No stored user and no context user - redirect to login
      navigate("/auth/student");
      return;
    }

    // If we have a stored user but no context user, try to restore context
    if (storedUser && !user) {
      try {
        const userData = JSON.parse(storedUser);
        // Validate the user data has required fields
        if (userData.id && userData.email && userData.user_type) {
          // User data is valid, context should pick it up
          console.log("User data found in localStorage:", userData);
        } else {
          // Invalid user data, redirect to login
          localStorage.removeItem("ilearnttutors_user");
          navigate("/auth/student");
        }
      } catch (error) {
        // Invalid JSON, redirect to login
        localStorage.removeItem("ilearnttutors_user");
        navigate("/auth/student");
      }
    }
  }, [user, navigate]);

  // Check for trial expiration
  useEffect(() => {
    if (isTrialExpired && user?.subscription_status === "trial") {
      setShowSubscriptionModal(true);
    }
  }, [isTrialExpired, user]);

  // Check if user just logged in with a reset password
  useEffect(() => {
    if (user) {
      setLoading(false);

      // Check if user has temporary password flag from backend
      if (user.password_is_temporary) {
        setShowPasswordChangePrompt(true);
        return;
      }

      // Check if user just logged in with a reset password (legacy check)
      const loginTimestamp = localStorage.getItem("login_timestamp");
      const lastPasswordReset = localStorage.getItem("last_password_reset");
      const temporaryPasswordLogin = localStorage.getItem(
        "temporary_password_login"
      );

      if (temporaryPasswordLogin === "true") {
        setShowPasswordChangePrompt(true);
      } else if (loginTimestamp && lastPasswordReset) {
        const loginTime = Number.parseInt(loginTimestamp);
        const resetTime = Number.parseInt(lastPasswordReset);

        // If they logged in within 5 minutes of a password reset, show prompt
        if (loginTime - resetTime < 300000) {
          // 5 minutes
          setShowPasswordChangePrompt(true);
        }
      }
    }
  }, [user]);

  // Calculate time remaining for trial
  useEffect(() => {
    if (!user?.trial_end_date) return;

    const calculateTimeRemaining = () => {
      const endDate = new Date(user.trial_end_date);
      const now = new Date();
      const diff = endDate.getTime() - now.getTime();

      if (diff > 0) {
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor(
          (diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
        );
        setTimeRemaining(`${days}d ${hours}h remaining`);
      } else {
        setTimeRemaining("Trial expired");
      }
    };

    calculateTimeRemaining();
    const interval = setInterval(calculateTimeRemaining, 60000); // Update every minute

    return () => clearInterval(interval);
  }, [user?.trial_end_date]);

  // Require real authentication - live users only
  if (!user) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center p-8 max-w-md mx-auto">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6">
            <h2 className="text-xl font-semibold text-red-800 mb-2">
              🔒 Authentication Required
            </h2>
            <p className="text-red-600 mb-4">
              You must create an account to access the student dashboard.
            </p>
            <p className="text-red-500 text-sm mb-4">
              ✅ 3-day FREE trial included
            </p>
            <Button
              onClick={() => navigate("/auth/student")}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              Create Account & Start Trial
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Check if trial expired and not subscribed - BLOCK ACCESS TO PAID FEATURES
  const isTrialExpiredAndNotPaid =
    user?.status === "trial" &&
    isTrialExpired &&
    user?.subscription_status !== "active";

  if (isTrialExpiredAndNotPaid) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center p-8 max-w-md mx-auto">
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-6">
            <h2 className="text-xl font-semibold text-orange-800 mb-2">
              ⏰ Trial Expired
            </h2>
            <p className="text-orange-600 mb-4">
              Your 3-day free trial has ended. Subscribe to continue accessing
              worksheets and booking tutors!
            </p>
            <div className="bg-blue-50 p-3 rounded mb-4">
              <p className="text-blue-700 text-sm">
                <strong>What you get with subscription:</strong>
                <br />• Unlimited access to all worksheets
                <br />• GCSE & A-Level content
                <br />• Video & audio lessons
                <br />• 1-on-1 tutor sessions
                <br />• Book online tutors
              </p>
            </div>
            <Button
              onClick={() => setShowSubscriptionModal(true)}
              className="bg-green-600 hover:bg-green-700 text-white w-full mb-3"
            >
              Subscribe Now
            </Button>
            <Button
              onClick={() => {
                logout();
                navigate("/");
              }}
              variant="outline"
              className="w-full"
            >
              Back to Home
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const handleSubscribe = async (plan) => {
    console.log("Subscribing to plan:", plan);

    try {
      // Create Stripe checkout session for subscription
      const response = await fetch(
        `${BACKEND_URL}/subscriptions/create-checkout-session`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            plan: plan,
            user_id: user?.id,
            success_url:
              window.location.origin + "/student?subscription=success",
            cancel_url:
              window.location.origin + "/student?subscription=cancelled",
          }),
        }
      );
      const data = await response.json();

      if (data.success && data.checkout_url) {
        // Redirect to Stripe checkout
        window.location.href = data.checkout_url;
      } else {
        alert("Payment setup failed. Please try again.");
      }
    } catch (error) {
      console.error("Subscription error:", error);
      alert("Failed to process subscription. Please try again.");
    }

    setShowSubscriptionModal(false);
  };

  const handleSubscriptionClose = () => {
    setShowSubscriptionModal(false);
    // Optionally redirect to home or show limited access message
  };

  console.log("asdasdasdasd");

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-gradient-to-br from-slate-50 to-blue-50">
        {/* Trial Banner for Active Trial Users */}
        {user?.subscription_status === "trial" && !isTrialExpired && (
          <div className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-green-500 to-blue-500 text-white p-3 text-center">
            <div className="flex items-center justify-center space-x-2">
              <span className="text-lg">🎉</span>
              <span className="font-semibold">
                FREE 3-DAY TRIAL - {timeRemaining}
              </span>
              <span className="text-lg">🎉</span>
            </div>
            <p className="text-sm opacity-90 mt-1">
              Try AI lessons and worksheets FREE - Subscribe before trial ends
              to continue!
            </p>
          </div>
        )}

        {/* Trial Expired Banner */}
        {user?.subscription_status === "trial" && isTrialExpired && (
          <div className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-red-500 to-orange-500 text-white p-3 text-center">
            <div className="flex items-center justify-center space-x-2">
              <span className="text-lg">🔒</span>
              <span className="font-semibold">
                TRIAL EXPIRED - Subscribe to Continue Learning
              </span>
              <span className="text-lg">🔒</span>
            </div>
            <p className="text-sm opacity-90 mt-1">
              Your 3-day trial has ended. Subscribe now to access AI lessons and
              all features!
            </p>
          </div>
        )}

        <AppSidebar />
        <SidebarInset>
          <div
            className={`flex-1 overflow-auto ${
              user?.subscription_status === "trial" ? "pt-20" : ""
            }`}
          >
            <Routes>
              <Route path="/" element={<StudentOverview />} />
              <Route path="/printables" element={<PrintableWorksheets />} />
              <Route
                path="/assignment-help"
                element={<AssignmentHelpCenter />}
              />
              <Route
                path="/visual-learning"
                element={<VisualLearningWorksheets />}
              />
              <Route path="/learn" element={<KhanAcademyContent />} />
              <Route
                path="/lessons/:subjectId/:topicId"
                element={<InteractiveLessonPlayer />}
              />
              <Route
                path="/video-complete"
                element={<CompleteWorkingVideoCall />}
              />
              <Route path="/video-test" element={<VideoTestQuick />} />
              <Route path="/ai-tutor" element={<AITutorInterface />} />
              <Route path="/booking" element={<CalendarBooking />} />
              <Route path="/request-live" element={<LiveTutoringRequest />} />
              <Route path="/sessions" element={<MySessions />} />
              <Route path="/find-tutors" element={<FindTutors />} />
              <Route path="/study-materials" element={<StudyMaterialsNew />} />
              <Route
                path="/language-worksheets"
                element={<LanguageLearning />}
              />
              <Route path="/practice" element={<PracticeExercises />} />
              <Route path="/audio-setup" element={<AudioSetup />} />
              <Route path="/messages" element={<MessagingSystem />} />
              <Route path="/donate" element={<CharityDonation />} />
              <Route
                path="/payments"
                element={
                  <div className="p-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-8">
                      Payment History
                    </h1>
                    <div className="text-center py-12">
                      <div className="text-6xl mb-4">💳</div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        No Payment History
                      </h3>
                      <p className="text-gray-600 mb-6">
                        Your payment history will appear here once you make a
                        purchase.
                      </p>
                    </div>
                  </div>
                }
              />
              <Route
                path="/subscriptions"
                element={
                  <div className="p-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-8">
                      Your Subscription
                    </h1>
                    {user?.subscription_status === "active" ? (
                      <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                        <h2 className="text-xl font-semibold text-green-800 mb-4">
                          ✅ Active Subscription
                        </h2>
                        <p className="text-green-700 mb-4">
                          You have an active subscription with full access to
                          all features.
                        </p>
                        <div className="space-y-2">
                          <p>
                            <strong>Plan:</strong>{" "}
                            {user?.subscription_plan || "Premium"}
                          </p>
                          <p>
                            <strong>Status:</strong> Active
                          </p>
                          <p>
                            <strong>Next Billing:</strong>{" "}
                            {user?.next_billing_date ||
                              "Contact support for details"}
                          </p>
                        </div>
                      </div>
                    ) : user?.subscription_status === "trial" ? (
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                        <h2 className="text-xl font-semibold text-blue-800 mb-4">
                          🎯 Trial Account
                        </h2>
                        <p className="text-blue-700 mb-4">
                          You're currently on a free trial with access to all
                          features.
                        </p>
                        <div className="space-y-2">
                          <p>
                            <strong>Plan:</strong> Trial
                          </p>
                          <p>
                            <strong>Status:</strong> Trial Active
                          </p>
                          <p>
                            <strong>Trial Ends:</strong>{" "}
                            {user?.trial_end_date ||
                              "Contact support for details"}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
                        <h2 className="text-xl font-semibold text-yellow-800 mb-4">
                          ⚠️ No Active Subscription
                        </h2>
                        <p className="text-yellow-700 mb-4">
                          You don't have an active subscription. Subscribe to
                          unlock all features.
                        </p>
                      </div>
                    )}

                    <div className="mt-8">
                      <h2 className="text-2xl font-bold text-gray-900 mb-6">
                        Available Plans
                      </h2>
                      <SubscriptionTiers />
                    </div>
                  </div>
                }
              />
              <Route path="/homework" element={<FixedHomeworkUpload />} />
              <Route path="/calendar" element={<CalendarBooking />} />
            </Routes>

            {/* Smart Ad System - Only for non-premium users, respects learning context */}
            <AdSystem placement="banner" maxAds={1} className="mx-4 mb-4" />
          </div>
        </SidebarInset>
      </div>

      {/* Trial Expired Subscription Modal */}
      {showSubscriptionModal && (
        <TrialExpiredModal
          user={user}
          onSubscribe={handleSubscribe}
          onClose={handleSubscriptionClose}
        />
      )}

      {/* Change Password Modal for temporary passwords */}
      {showChangePasswordModal && user && (
        <ChangePasswordModal
          user={user}
          onSuccess={(message) => {
            setShowChangePasswordModal(false);
            setShowPasswordChangePrompt(false);
            localStorage.removeItem("temporary_password_login");
            localStorage.removeItem("last_password_reset");
            toast({
              title: "Password Changed Successfully",
              description: message,
            });
          }}
          onClose={() => {
            setShowChangePasswordModal(false);
          }}
        />
      )}

      {/* Password Change Prompt for users with temporary passwords */}
      {showPasswordChangePrompt && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-40">
          <div className="bg-white rounded-lg p-6 max-w-md mx-4 w-full">
            <div className="text-center">
              <div className="mb-4">
                <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <div className="text-2xl">🔐</div>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Secure Your Account
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  You're using a temporary password. For security, please change
                  it to your own permanent password.
                </p>
              </div>

              <div className="flex space-x-3">
                <Button
                  onClick={() => {
                    setShowPasswordChangePrompt(false);
                    setShowChangePasswordModal(true);
                  }}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                >
                  Change Password Now
                </Button>
                <Button
                  onClick={() => setShowPasswordChangePrompt(false)}
                  variant="outline"
                  className="flex-1"
                >
                  Later
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Quick AI Chat Widget */}
      {showAIChat && (
        <QuickAIChat
          isMinimized={aiChatMinimized}
          onToggleMinimize={() => setAiChatMinimized(!aiChatMinimized)}
          onClose={() => setShowAIChat(false)}
        />
      )}
    </SidebarProvider>
  );
};

export default StudentDashboard;
