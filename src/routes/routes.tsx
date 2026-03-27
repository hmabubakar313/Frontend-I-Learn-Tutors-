import { Route } from "react-router-dom";
import App from "@/App";
import AdDashboard from "@/components/AdDashboard";
import AdminDashboard from "@/components/Admin/AdminDashboard";
import AudioSetup from "@/components/AudioSetup";
import CalendarBooking from "@/components/CalendarBooking";
import CharityDonation from "@/components/CharityDonation";
import CompleteWorkingVideoCall from "@/components/CompleteWorkingVideoCall";
import CookiePolicy from "@/components/CookiePolicy";
import FixedHomeworkUpload from "@/components/FixedHomeworkUpload";
import KhanAcademyContent from "@/components/KhanAcademyContent";
import LanguageLearning from "@/components/LanguageLearning";
import LiveTutoringRequest from "@/components/LiveTutoringRequest";
import MessagingSystem from "@/components/MessagingSystem";
import MySessions from "@/components/MySessions";
import ErrorBoundary from "@/components/new/Error/ErrorBoundary";
import NotFound from "@/components/new/Error/NotFound";
import PracticeExercises from "@/components/PracticeExercises";
import PrintableWorksheets from "@/components/PrintableWorksheets";
import PrivacyPolicy from "@/components/PrivacyPolicy";
import JotFormQuiz from "@/components/Quiz/page";
import StudyMaterialsNew from "@/components/StudyMaterialsNew";
import { SubscriptionTiers } from "@/components/SubscriptionTiers";
import TermsOfService from "@/components/TermsOfService";
import VisualLearningWorksheets from "@/components/VisualLearningWorksheets";
import PendingVerification from "@/pages/auth/PendingVerification";
import { signupPath } from "@/pages/auth/signup/path";
// import LandingPage from "@/pages/LandingPage";
import Landing from "@/pages/landing/Landing";
import Courses from "@/pages/new/student/courses/Courses";
import Pricings from "@/pages/pricing/Pricings";
import Dashboard from "@/pages/student/dashboard/Dashboard";
import UserProfile from "@/pages/UserProfile/UserProfile";
import { appPath } from "./appPaths";
import ProtectedRoute from "./ProtectedRoutes";
import PublicRoutes from "./PublicRoutes";

const appRoutes = (
  <Route path="/" element={<App />} errorElement={<ErrorBoundary />}>
    {/* All Tutor Routes */}
    <Route element={<ProtectedRoute requiredRole="tutor" />}>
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

    {/* Student Routes */}
    <Route element={<ProtectedRoute requiredRole="student" />}>
      <Route path={appPath.STUDENT.DASHBOARD} element={<Dashboard />} />
      <Route
        path={appPath.STUDENT.ASSIGNMENT_HELP}
        lazy={() => import("@/pages/student/assignment-help")}
      />
      <Route
        path={appPath.STUDENT.LITTLE_LEARNERS}
        element={<PrintableWorksheets />}
      />

      <Route
        path={appPath.STUDENT.VISUAL_LEARNING}
        element={<VisualLearningWorksheets />}
        // element={<div>Visual Learning</div>}
      />
      <Route
        path={appPath.STUDENT.INTERACTIVE_LESSONS}
        element={<KhanAcademyContent />}
      />

      <Route
        path={appPath.STUDENT.SUPERPOWER}
        lazy={() => import("@/pages/student/superpower")}
      />

      <Route
        path={appPath.STUDENT.WORKSHEETS}
        lazy={() => import("@/pages/student/worksheets")}
      />

      <Route
        path={appPath.STUDENT.QUIZZES}
        lazy={() => import("@/pages/student/quizzes")}
      />
      <Route
        path={appPath.STUDENT.GAMES}
        lazy={() => import("@/pages/new/student/games")}
      />
      <Route
        path={appPath.STUDENT.FIND_SESSIONS}
        lazy={() => import("@/pages/student/find-sessions")}
      />
      <Route
        path={appPath.STUDENT.VIDEO_CALL}
        element={<CompleteWorkingVideoCall />}
      />
      <Route
        path={appPath.STUDENT.ACCESSIBILITY}
        lazy={() => import("@/pages/student/accessibility-setup")}
      />
      <Route
        path={appPath.STUDENT.BOOK_SESSIONS}
        element={<CalendarBooking />}
      />
      <Route
        path={appPath.STUDENT.REQUEST_LIVE_TUTOR}
        element={<LiveTutoringRequest />}
      />
      <Route path={appPath.STUDENT.MY_SESSIONS} element={<MySessions />} />

      <Route
        path={appPath.STUDENT.LEADERBOARD}
        lazy={() => import("@/pages/student/leaderboard")}
      />
      <Route
        path={appPath.STUDENT.SUPPORT_EDUCATION}
        lazy={() => import("@/pages/student/support-education")}
      />
      <Route
        path={appPath.STUDENT.STUDY_MATERIALS}
        element={<StudyMaterialsNew />}
      />
      <Route
        path={appPath.STUDENT.LANGUAGE_WORKSHEETS}
        element={<LanguageLearning />}
      />
      {/* added coruses page  */}
      <Route
        path={appPath.STUDENT.COURSES}
        // lazy={() => import("@/pages/new/student/courses")}
        element={<Courses />}
      />
      <Route path="/practice" element={<PracticeExercises />} />
      <Route path="/audio-setup" element={<AudioSetup />} />
      <Route path={appPath.STUDENT.MESSAGES} element={<MessagingSystem />} />
      <Route path="/donate" element={<CharityDonation onClose={() => {}} />} />
      <Route
        path={appPath.STUDENT.PAYMENT_HISTORY}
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
                Your payment history will appear here once you make a purchase.
              </p>
            </div>
          </div>
        }
      />
      <Route
        path={appPath.STUDENT.SUBSCRIPTION_PLAN}
        lazy={() => import("@/pages/new/student/subscription-plan")}
      />
      <Route
        path={appPath.STUDENT.HOMEWORK_UPLOAD}
        element={<FixedHomeworkUpload />}
      />
      <Route path={appPath.STUDENT.CALENDAR} element={<CalendarBooking />} />
    </Route>

    {/* Old Admin Layout with new Layout  */}
    <Route element={<ProtectedRoute requiredRole="admin" />}>
      <Route path="/admin/*" element={<AdminDashboard />} />
    </Route>

    {/* Auth Routes  */}
    <Route element={<PublicRoutes />}>
      <Route path="/" element={<Landing />} />

      <Route
        path={signupPath.main}
        id={signupPath.ROUTE_ID}
        lazy={() => import("@/pages/auth/signup")}
      >
        <Route
          path={signupPath.parent}
          lazy={() => import("@/pages/auth/signup/parent")}
        >
          <Route
            path={`${signupPath.student}/create`}
            lazy={() => import("@/pages/auth/signup/student")}
          />
        </Route>
        <Route
          path={signupPath.student}
          lazy={() => import("@/pages/auth/signup/student")}
        />
        <Route
          path={signupPath.tutor}
          lazy={() => import("@/pages/auth/signup/tutor")}
        />
      </Route>
      <Route path={appPath.LOGIN} lazy={() => import("@/pages/auth/login")}>
        <Route
          path={appPath.PENDING_VERIFICATION}
          element={<PendingVerification />}
        />
      </Route>
      <Route
        path={appPath.FORGOT_PASSWORD}
        lazy={() => import("@/pages/auth/forgot-password")}
      />
      <Route
        lazy={() => import("@/pages/auth/reset-password")}
        path={appPath.RESET_PASSWORD}
      />
    </Route>

    {/* Old Routes  */}
    {/* <Route path="/" element={<LandingPage />} /> */}
    <Route path="/subscription" element={<SubscriptionTiers />} />

    <Route path="/privacy" element={<PrivacyPolicy />} />
    <Route path="/terms" element={<TermsOfService />} />
    <Route path="/cookies" element={<CookiePolicy />} />
    {/* <Route path="/waiting-list" element={<WaitingList />} /> */}
    <Route path="/quiz" element={<JotFormQuiz />} />
    <Route path="/ad-dashboard" element={<AdDashboard />} />

    <Route path="/UserProfile" element={<UserProfile />} />
    {/* pricing  */}
    <Route path="/pricings" element={<Pricings />} />
    <Route path="*" element={<NotFound />} />
  </Route>
);

export default appRoutes;
