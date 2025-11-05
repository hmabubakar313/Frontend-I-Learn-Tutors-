// import { Route } from "react-router-dom";

import { Route } from "react-router-dom";
import App from "@/App";
import AdDashboard from "@/components/AdDashboard";
import AdminDashboard from "@/components/Admin/AdminDashboard";
import AdminProtectedRoute from "@/components/AdminProtectedRoute";
import StudentApplicationForm from "@/components/ApplicationForms/StudentApplicationForm";
import TutorApplicationForm from "@/components/ApplicationForms/TutorApplicationForm";
import AssignmentHelpCenter from "@/components/AssignmentHelpCenter";
import AuthPage from "@/components/AuthPage";
import BritishCurriculumWorksheets from "@/components/BritishCurriculumWorksheets";
import CharityDonation from "@/components/CharityDonation";
import CompleteWorkingVideoCall from "@/components/CompleteWorkingVideoCall";
import CookiePolicy from "@/components/CookiePolicy";
import EnhancedAuthPage from "@/components/EnhancedAuthPage";
import EnhancedQuizSystem from "@/components/EnhancedQuizSystem";
import ExamBoards from "@/components/ExamBoards";
import FixedHomeworkUpload from "@/components/FixedHomeworkUpload";
import LandingPage from "@/components/LandingPage";
import ErrorBoundary from "@/components/new/Error/ErrorBoundary";
import ParentDashboard from "@/components/ParentDashboard";
import PasswordResetPage from "@/components/PasswordResetPage";
import PaymentCancelled from "@/components/PaymentCancelled";
import PaymentSuccess from "@/components/PaymentSuccess";
import PrintableWorksheets from "@/components/PrintableWorksheets";
import PrivacyPolicy from "@/components/PrivacyPolicy";
import ProfileSettings from "@/components/ProfileSettings";
import ProtectedRoute from "@/components/ProtectedRoute";
import QuickPasswordReset from "@/components/QuickPasswordReset";
import JotFormQuiz from "@/components/Quiz/page";
import RealVideoCall from "@/components/RealVideoCall";
import { SubscriptionTiers } from "@/components/SubscriptionTiers";
import TermsOfService from "@/components/TermsOfService";
import TestComponent from "@/components/TestComponent";
import TutorApplicationManager from "@/components/TutorApplicationManager";
import TutorDashboard from "@/components/TutorDashboard";
// import { SidebarProvider } from "@/components/ui/sidebar";
// import { SidebarProvider } from "@/components/ui/sidebar";
import VideoTestQuick from "@/components/VideoTestQuick";
import VisualLearningWorksheets from "@/components/VisualLearningWorksheets";
import RegistrationForm from "@/components/WaitingList/components/RegistrationForm";
import WaitingList from "@/components/WaitingList/page";
import StudentDashboard from "@/pages/student/page";
import UserProfile from "@/pages/UserProfile/UserProfile";
import { appPath } from "./appPaths";

import NewProtectedRoute from "./ProtectedRoutes";

const appRoutes = (
  <Route path="/" element={<App />} errorElement={<ErrorBoundary />}>
    {/* For Tutors role routes  */}
    <Route element={<NewProtectedRoute requiredRole={null} />}>
      {/* Tutor routes  */}
      <Route
        path={appPath.TUTOR.DASHBOARD}
        lazy={() => import("@/pages/new/tutor/dashboard")}
      />
      <Route
        path={appPath.TUTOR.LESSON_PLANNER}
        lazy={() => import("@/pages/new/tutor/lesson-planner")}
      />

      <Route
        path={appPath.TUTOR.STUDENT_PROGRESS}
        lazy={() => import("@/pages/new/tutor/student-progress")}
      />

      <Route
        path={appPath.TUTOR.ASSIGNMENTS}
        lazy={() => import("@/pages/new/tutor/assignments")}
      />

      <Route
        path={appPath.TUTOR.LIVE_TUTORING}
        lazy={() => import("@/pages/new/tutor/live-tutoring")}
      />

      <Route
        path={appPath.TUTOR.SCHEDULE}
        lazy={() => import("@/pages/new/tutor/schedule")}
      />

      <Route
        path={appPath.TUTOR.CHAT}
        lazy={() => import("@/pages/new/tutor/chat")}
      />
      <Route
        path={appPath.TUTOR.ACCOUNT_BILLING}
        lazy={() => import("@/pages/new/tutor/account-billing")}
      />
    </Route>

    {/* new Routes  */}

    {/* Old Routes  */}
    {/* <Route element={<SidebarProvider />}> */}
    <Route path="/" element={<LandingPage />} />
    <Route path="/auth/:userType" element={<AuthPage />} />
    <Route path="/signup/:userType" element={<EnhancedAuthPage />} />
    <Route path="/signin" element={<EnhancedAuthPage />} />
    <Route path="/apply-tutor" element={<TutorApplicationForm />} />
    <Route path="/apply-student" element={<StudentApplicationForm />} />
    <Route path="/admin/tutors" element={<TutorApplicationManager />} />
    <Route path="/reset-password" element={<QuickPasswordReset />} />
    <Route path="/reset-password/:token" element={<PasswordResetPage />} />
    <Route path="/subscription" element={<SubscriptionTiers />} />
    <Route path="/donate" element={<CharityDonation />} />
    <Route path="/printable-worksheets" element={<PrintableWorksheets />} />
    <Route
      path="/british-curriculum"
      element={<BritishCurriculumWorksheets />}
    />
    <Route path="/student/homework" element={<FixedHomeworkUpload />} />
    <Route path="/student/quizzes" element={<EnhancedQuizSystem />} />
    <Route path="/student/profile" element={<ProfileSettings />} />
    <Route path="/profile" element={<ProfileSettings />} />
    <Route path="/plans" element={<SubscriptionTiers />} />
    <Route path="/exam-boards" element={<ExamBoards />} />
    <Route path="/privacy" element={<PrivacyPolicy />} />
    <Route path="/terms" element={<TermsOfService />} />
    <Route path="/cookies" element={<CookiePolicy />} />
    <Route path="/visual-learning" element={<VisualLearningWorksheets />} />
    <Route path="/assignment-help" element={<AssignmentHelpCenter />} />
    <Route path="/waiting-list" element={<WaitingList />} />
    <Route path="/waiting-list/register" element={<RegistrationForm />} />
    <Route path="/quiz" element={<JotFormQuiz />} />
    <Route path="/ad-dashboard" element={<AdDashboard />} />
    {/* <Route path="/ad-demo" element={<AdSystemDemo />} /> */}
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
    <Route path="/video-complete" element={<CompleteWorkingVideoCall />} />
    <Route path="/payment-success" element={<PaymentSuccess />} />
    <Route path="/payment-cancelled" element={<PaymentCancelled />} />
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
    {/* </Route> */}
  </Route>
);

export default appRoutes;
