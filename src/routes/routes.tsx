import { Route } from "react-router-dom";
import App from "@/App";
import AdDashboard from "@/components/AdDashboard";
import AdminDashboard from "@/components/Admin/AdminDashboard";
import AITutorInterface from "@/components/AITutorInterface";
import StudentApplicationForm from "@/components/ApplicationForms/StudentApplicationForm";
import TutorApplicationForm from "@/components/ApplicationForms/TutorApplicationForm";
import AssignmentHelpCenter from "@/components/AssignmentHelpCenter";
import AudioSetup from "@/components/AudioSetup";
import AuthPage from "@/components/AuthPage";
import BritishCurriculumWorksheets from "@/components/BritishCurriculumWorksheets";
import CalendarBooking from "@/components/CalendarBooking";
import CharityDonation from "@/components/CharityDonation";
import CompleteWorkingVideoCall from "@/components/CompleteWorkingVideoCall";
import CookiePolicy from "@/components/CookiePolicy";
import EnhancedAuthPage from "@/components/EnhancedAuthPage";
import EnhancedQuizSystem from "@/components/EnhancedQuizSystem";
import ExamBoards from "@/components/ExamBoards";
import FindTutors from "@/components/FindTutors";
import FixedHomeworkUpload from "@/components/FixedHomeworkUpload";
import InteractiveLessonPlayer from "@/components/InteractiveLessonPlayer";
import KhanAcademyContent from "@/components/KhanAcademyContent";
import LandingPage from "@/components/LandingPage";
import LanguageLearning from "@/components/LanguageLearning";
import LiveTutoringRequest from "@/components/LiveTutoringRequest";
import MessagingSystem from "@/components/MessagingSystem";
import MySessions from "@/components/MySessions";
import ErrorBoundary from "@/components/new/Error/ErrorBoundary";
import ParentDashboard from "@/components/ParentDashboard";
import PasswordResetPage from "@/components/PasswordResetPage";
import PaymentCancelled from "@/components/PaymentCancelled";
import PaymentSuccess from "@/components/PaymentSuccess";
import PracticeExercises from "@/components/PracticeExercises";
import PrintableWorksheets from "@/components/PrintableWorksheets";
import PrivacyPolicy from "@/components/PrivacyPolicy";
import ProfileSettings from "@/components/ProfileSettings";
import ProtectedRoute from "@/components/ProtectedRoute";
import QuickPasswordReset from "@/components/QuickPasswordReset";
import JotFormQuiz from "@/components/Quiz/page";
import RealVideoCall from "@/components/RealVideoCall";
import StudyMaterialsNew from "@/components/StudyMaterialsNew";
import { SubscriptionTiers } from "@/components/SubscriptionTiers";
import TermsOfService from "@/components/TermsOfService";
import TestComponent from "@/components/TestComponent";
import TutorDashboard from "@/components/TutorDashboard";
import { SidebarProvider } from "@/components/ui/sidebar";
// import { SidebarProvider } from "@/components/ui/sidebar";
// import { SidebarProvider } from "@/components/ui/sidebar";
import VideoTestQuick from "@/components/VideoTestQuick";
import VisualLearningWorksheets from "@/components/VisualLearningWorksheets";
import RegistrationForm from "@/components/WaitingList/components/RegistrationForm";
import WaitingList from "@/components/WaitingList/page";
import UserProfile from "@/pages/UserProfile/UserProfile";
import { appPath } from "./appPaths";
import NewProtectedRoute from "./ProtectedRoutes";

const appRoutes = (
  <Route path="/" element={<App />} errorElement={<ErrorBoundary />}>
    {/* For Tutor role routes  */}
    <Route element={<NewProtectedRoute requiredRole="tutor" />}>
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

    {/* For Student role routes  */}
    <Route element={<NewProtectedRoute requiredRole="student" />}>
      <Route
        path={appPath.STUDENT.SUPERPOWER}
        lazy={() => import("@/pages/new/student/superpower")}
      />
      {/* <Route
        path={appPath.STUDENT.INTERACTIVE_LESSONS}
        lazy={() => import("@/pages/new/student/interactive-lessons")}
      /> */}
      {/* <Route
        path={appPath.STUDENT.LITTLE_LEARNERS}
        lazy={() => import("@/pages/new/student/little-learners")}
      /> */}
      <Route
        path={appPath.STUDENT.WORKSHEETS}
        lazy={() => import("@/pages/new/student/worksheets")}
      />
      {/* <Route
        path={appPath.STUDENT.VISUAL_LEARNING}
        lazy={() => import("@/pages/new/student/visual-learning")}
      /> */}
      {/* <Route
        path={appPath.STUDENT.LANGUAGE_WORKSHEETS}
        lazy={() => import("@/pages/new/student/language-worksheets")}
      /> */}
      {/* <Route
        path={appPath.STUDENT.PRACITCE_EXERCISES}
        lazy={() => import("@/pages/new/student/practice-exercises")}
      /> */}
      {/* <Route
        path={appPath.STUDENT.STUDY_MATERIALS}
        lazy={() => import("@/pages/new/student/study-materials")}
      /> */}
      <Route
        path={appPath.STUDENT.QUIZZES}
        lazy={() => import("@/pages/new/student/quizzes")}
      />
      <Route
        path={appPath.STUDENT.GAMES}
        lazy={() => import("@/pages/new/student/games")}
      />
      <Route
        path={appPath.STUDENT.FIND_SESSIONS}
        lazy={() => import("@/pages/new/student/find-sessions")}
      />
      {/* <Route
        path={appPath.STUDENT.BOOK_SESSIONS}
        lazy={() => import("@/pages/new/student/book-sessions")}
      /> */}
      {/* <Route
        path={appPath.STUDENT.MY_SESSIONS}
        lazy={() => import("@/pages/new/student/my-sessions")}
      /> */}
      {/* <Route
        path={appPath.STUDENT.VIDEO_CALL}
        lazy={() => import("@/pages/new/student/video-call")}
      /> */}
      {/* <Route
        path={appPath.STUDENT.REQUEST_LIVE_TUTOR}
        lazy={() => import("@/pages/new/student/request-live-tutor")}
      /> */}
      {/* <Route
        path={appPath.STUDENT.HOMEWORK_UPLOAD}
        lazy={() => import("@/pages/new/student/homework-upload")}
      /> */}
      {/* <Route
        path={appPath.STUDENT.MESSAGES}
        lazy={() => import("@/pages/new/student/messages")}
      /> */}
      <Route
        path={appPath.STUDENT.ACCESSIBILITY}
        lazy={() => import("@/pages/new/student/accessibility-setup")}
      />
      {/* <Route
        path={appPath.STUDENT.CALENDAR}
        lazy={() => import("@/pages/new/student/calendar")}
      /> */}
      <Route
        path={appPath.STUDENT.LEADERBOARD}
        lazy={() => import("@/pages/new/student/leaderboard")}
      />
      <Route
        path={appPath.STUDENT.READING}
        lazy={() => import("@/pages/new/student/reading")}
      />
      {/* <Route
        path={appPath.STUDENT.SUBSCRIPTION_PLAN}
        lazy={() => import("@/pages/new/student/subscription-plan")}
      /> */}

      {/* <Route
        path={appPath.STUDENT.PAYMENT_HISTORY}
        lazy={() => import("@/pages/new/student/payment-history")}
      /> */}
      <Route
        path={appPath.STUDENT.SUPPORT_EDUCATION}
        lazy={() => import("@/pages/new/student/support-education")}
      />
    </Route>

    {/* Old Admin Layout with new Layout  */}

    <Route element={<NewProtectedRoute requiredRole="admin" />}>
      <Route path="/admin" element={<AdminDashboard />} />
    </Route>

    <Route element={<NewProtectedRoute requiredRole="student" />}>
      <Route
        path={appPath.STUDENT.DASHBOARD}
        lazy={() => import("@/pages/new/student/dashboard")}
      />
      {/* <Route path="/" element={<StudentOverview />} /> */}
      <Route
        path={appPath.STUDENT.LITTLE_LEARNERS}
        element={<PrintableWorksheets />}
      />
      <Route
        path={appPath.STUDENT.ASSIGNMENT_HELP}
        element={<AssignmentHelpCenter />}
      />
      <Route
        path={appPath.STUDENT.VISUAL_LEARNING}
        element={<VisualLearningWorksheets />}
      />
      <Route
        path={appPath.STUDENT.INTERACTIVE_LESSONS}
        element={<KhanAcademyContent />}
      />
      <Route
        path="/lessons/:subjectId/:topicId"
        element={<InteractiveLessonPlayer />}
      />
      <Route
        path={appPath.STUDENT.VIDEO_CALL}
        element={<CompleteWorkingVideoCall />}
      />
      <Route path="/video-test" element={<VideoTestQuick />} />
      <Route path="/ai-tutor" element={<AITutorInterface />} />
      <Route
        path={appPath.STUDENT.BOOK_SESSIONS}
        element={<CalendarBooking />}
      />
      <Route
        path={appPath.STUDENT.REQUEST_LIVE_TUTOR}
        element={<LiveTutoringRequest />}
      />
      <Route path={appPath.STUDENT.MY_SESSIONS} element={<MySessions />} />
      <Route path="/find-tutors" element={<FindTutors />} />
      <Route
        path={appPath.STUDENT.STUDY_MATERIALS}
        element={<StudyMaterialsNew />}
      />
      <Route
        path={appPath.STUDENT.LANGUAGE_WORKSHEETS}
        element={<LanguageLearning />}
      />
      <Route path="/practice" element={<PracticeExercises />} />
      <Route path="/audio-setup" element={<AudioSetup />} />
      <Route path={appPath.STUDENT.MESSAGES} element={<MessagingSystem />} />
      <Route path="/donate" element={<CharityDonation />} />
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

    {/* Old Routes  */}
    <Route path="/auth/:userType" element={<AuthPage />} />
    <Route path="/signup/:userType" element={<EnhancedAuthPage />} />
    <Route path="/signin" element={<EnhancedAuthPage />} />
    <Route path="/" element={<LandingPage />} />
    <Route element={<SidebarProvider />}>
      {/* <Route path="/auth/:userType" element={<AuthPage />} /> */}
      {/* <Route path="/signup/:userType" element={<EnhancedAuthPage />} />
      <Route path="/signin" element={<EnhancedAuthPage />} /> */}
      <Route path="/apply-tutor" element={<TutorApplicationForm />} />
      <Route path="/apply-student" element={<StudentApplicationForm />} />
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
      {/* <Route
        path="/student/*"
        element={
          <ProtectedRoute>
            <StudentDashboard />
          </ProtectedRoute>
        }
      /> */}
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
      {/* <Route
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
      /> */}
    </Route>
  </Route>
);

export default appRoutes;
