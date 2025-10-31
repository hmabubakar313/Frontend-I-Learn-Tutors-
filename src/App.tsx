import BrandUpdater from "./components/BrandUpdater";
import { convertToUKStandards } from "./utils/britishEnglish";
import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "./components/ui/toaster";
import { LanguageProvider } from "./contexts/LanguageContext";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import LandingPage from "./components/LandingPage";
import AuthPage from "./components/AuthPage";
import EnhancedAuthPage from "./components/EnhancedAuthPage";
import TutorApplicationManager from "./components/TutorApplicationManager";
import VideoTestQuick from "./components/VideoTestQuick";
import RealVideoCall from "./components/RealVideoCall";
import TestComponent from "./components/TestComponent";
import CompleteWorkingVideoCall from "./components/CompleteWorkingVideoCall";
import TutorDashboard from "./components/TutorDashboard";
// Removed duplicate video call components - using only essential ones
import ParentDashboard from "./components/ParentDashboard";
import AdminDashboard from "./components/Admin/AdminDashboard";
// Removed AdminLogin - component doesn't exist
import ProtectedRoute from "./components/ProtectedRoute";
import AdminProtectedRoute from "./components/AdminProtectedRoute";
// Removed missing worksheet components
import GDPRConsentPopup from "./components/GDPRConsentPopup";
import ExamBoards from "./components/ExamBoards";
// Removed TutorApplicationForm - component doesn't exist
import SubscriptionTiers from "./components/SubscriptionTiers";
import CharityDonation from "./components/CharityDonation";
import PrintableWorksheets from "./components/PrintableWorksheets";
import QuickPasswordReset from "./components/QuickPasswordReset";
import PasswordResetPage from "./components/PasswordResetPage";
import PrivacyPolicy from "./components/PrivacyPolicy";
import TermsOfService from "./components/TermsOfService";
import CookiePolicy from "./components/CookiePolicy";
import AdDashboard from "./components/AdDashboard";
import VisualLearningWorksheets from "./components/VisualLearningWorksheets";
import OakWorksheetViewer from "./components/OakWorksheetViewer";
// Removed FixedUnlimitedPrintables - component doesn't exist
import FixedHomeworkUpload from "./components/FixedHomeworkUpload";
import EnhancedQuizSystem from "./components/EnhancedQuizSystem";
import ProfileSettings from "./components/ProfileSettings";
// Removed EnhancedAIHomeworkHelper - component doesn't exist
import PaymentSuccess from "./components/PaymentSuccess";
import PaymentCancelled from "./components/PaymentCancelled";
import AssignmentHelpCenter from "./components/AssignmentHelpCenter";
import BritishCurriculumWorksheets from "./components/BritishCurriculumWorksheets";
import RegistrationForm from "./components/WaitingList/components/RegistrationForm";
import WaitingList from "./components/WaitingList/page";
import JotFormQuiz from "./components/Quiz/page";
import { SidebarProvider } from "./components/ui/sidebar";
import { AppSidebar } from "./components/app-sidebar";
import StudentDashboard from "./components/student-dashboard";
import UserProfile from "./pages/UserProfile/UserProfile";
import TutorApplicationForm from "./components/ApplicationForms/TutorApplicationForm";
import ParentApplicationForm from "./components/ApplicationForms/ParentApplicationForm";
import StudentApplicationForm from "./components/ApplicationForms/StudentApplicationForm";

// Add ad demo route back for testing
const AdSystemDemo = () => (
  <div className="p-8 max-w-4xl mx-auto">
    <h1 className="text-3xl font-bold mb-6">Advertising System Demo</h1>
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-semibold mb-4">Banner Ad Example</h2>
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-blue-200 rounded-lg flex items-center justify-center">
              📚
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-gray-800 mb-1">
                Educational Partner Content
              </h4>
              <p className="text-sm text-gray-600 mb-2">
                Discover more learning resources from our trusted partners
              </p>
              <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                Learn More →
              </button>
            </div>
          </div>
          <div className="text-xs text-gray-400 mt-2">
            Educational Partnership • I Learn Tutors
          </div>
        </div>
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <h3 className="font-semibold text-yellow-800 mb-2">
          ⚠️ Important Notes
        </h3>
        <ul className="text-sm text-yellow-700 space-y-1">
          <li>• Ads are never shown to premium subscribers</li>
          <li>• Ads are never shown during active learning sessions</li>
          <li>• Ads are never shown during live teaching</li>
          <li>• All ads are educational and relevant to students</li>
          <li>• Users can dismiss ads at any time</li>
        </ul>
      </div>
    </div>
  </div>
);

function App() {
  const [showGDPRConsent, setShowGDPRConsent] = useState(false);

  useEffect(() => {
    // Only show GDPR consent for landing page visitors, not authenticated users
    const isAuthenticated = localStorage.getItem("ilearnttutors_user");
    const hasConsent = localStorage.getItem("ilearnttutors_gdpr_consent");

    // Only show GDPR popup if not authenticated and no consent given
    if (!isAuthenticated && !hasConsent) {
      const timer = setTimeout(() => {
        setShowGDPRConsent(true);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleGDPRConsent = (consents) => {
    setShowGDPRConsent(false);
    console.log("GDPR consents granted:", consents);
  };

  const handleGDPRDeclined = () => {
    setShowGDPRConsent(false);
    console.log("GDPR consent declined");
  };

  return (
    <LanguageProvider>
      <SidebarProvider>
        <AuthProvider>
          <div className="App w-full min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
            <BrowserRouter
              future={{
                v7_startTransition: true,
                v7_relativeSplatPath: true,
              }}
            >
              <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/auth/:userType" element={<AuthPage />} />
                <Route
                  path="/signup/:userType"
                  element={<EnhancedAuthPage />}
                />
                <Route path="/signup" element={<EnhancedAuthPage />} />
                <Route path="/signin" element={<EnhancedAuthPage />} />
                <Route path="/apply-tutor" element={<TutorApplicationForm />} />
                <Route
                  path="/apply-student"
                  element={<StudentApplicationForm />}
                />
                <Route
                  path="/admin/tutors"
                  element={<TutorApplicationManager />}
                />
                <Route
                  path="/reset-password"
                  element={<QuickPasswordReset />}
                />
                <Route
                  path="/reset-password/:token"
                  element={<PasswordResetPage />}
                />
                <Route path="/subscription" element={<SubscriptionTiers />} />
                <Route path="/donate" element={<CharityDonation />} />
                <Route
                  path="/printable-worksheets"
                  element={<PrintableWorksheets />}
                />
                <Route
                  path="/british-curriculum"
                  element={<BritishCurriculumWorksheets />}
                />
                <Route
                  path="/student/homework"
                  element={<FixedHomeworkUpload />}
                />
                <Route
                  path="/student/quizzes"
                  element={<EnhancedQuizSystem />}
                />
                <Route path="/student/profile" element={<ProfileSettings />} />
                <Route path="/profile" element={<ProfileSettings />} />
                <Route path="/plans" element={<SubscriptionTiers />} />
                <Route path="/exam-boards" element={<ExamBoards />} />
                <Route path="/privacy" element={<PrivacyPolicy />} />
                <Route path="/terms" element={<TermsOfService />} />
                <Route path="/cookies" element={<CookiePolicy />} />
                <Route
                  path="/visual-learning"
                  element={<VisualLearningWorksheets />}
                />
                <Route
                  path="/assignment-help"
                  element={<AssignmentHelpCenter />}
                />
                <Route path="/waiting-list" element={<WaitingList />} />
                <Route
                  path="/waiting-list/register"
                  element={<RegistrationForm />}
                />
                <Route path="/quiz" element={<JotFormQuiz />} />
                <Route path="/ad-dashboard" element={<AdDashboard />} />
                <Route path="/ad-demo" element={<AdSystemDemo />} />
                <Route
                  path="/student/*"
                  element={
                    <ProtectedRoute>
                      <StudentDashboard />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/tutor/*"
                  element={
                    <ProtectedRoute>
                      <TutorDashboard />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/parent/*"
                  element={
                    <ProtectedRoute>
                      <ParentDashboard />
                    </ProtectedRoute>
                  }
                />
                <Route path="/video-test" element={<VideoTestQuick />} />
                <Route path="/video-call" element={<RealVideoCall />} />
                <Route path="/UserProfile" element={<UserProfile />} />
                {/* Removed duplicate video call routes - using only essential ones */}
                <Route path="/test" element={<TestComponent />} />
                <Route
                  path="/video-complete"
                  element={<CompleteWorkingVideoCall />}
                />
                <Route path="/payment-success" element={<PaymentSuccess />} />
                <Route
                  path="/payment-cancelled"
                  element={<PaymentCancelled />}
                />
                <Route
                  path="/admin"
                  element={
                    <AdminProtectedRoute>
                      <AdminDashboard />
                    </AdminProtectedRoute>
                  }
                />
                <Route
                  path="/admin/*"
                  element={
                    <AdminProtectedRoute>
                      <AdminDashboard />
                    </AdminProtectedRoute>
                  }
                />
              </Routes>
            </BrowserRouter>
            <BrandUpdater />
            <Toaster />
            {showGDPRConsent && (
              <GDPRConsentPopup
                onConsentGiven={handleGDPRConsent}
                onConsentDeclined={handleGDPRDeclined}
              />
            )}
          </div>
        </AuthProvider>
      </SidebarProvider>
    </LanguageProvider>
  );
}

export default App;
