import { SignOutButton, UserButton, useUser } from "@clerk/clerk-react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Route, Routes, useLocation, useNavigate } from "react-router-dom";
// Removed VideoCall import - component doesn't exist
// import LiveTutoringRequest from "../LiveTutoringRequest";
// import MessagingSystem from "../MessagingSystem";
import { Button } from "../ui/button";
import { AdminOverview } from "./components/AdminOverview";
import RevenueDashboard from "./components/RevenueDashboard";
import { TutorApplications } from "./components/TutorsApplications";
import AdminEmailTab from "./EmailsTab/AdminEmailsTab";
import ProfilesDashboard from "./ProfilesDashboard/ProfilesDashboard";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useUser();
  const admin = user?.publicMetadata?.role === "admin";
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentView, setCurrentView] = useState("overview");

  const menuItems = [
    { id: "overview", label: "Dashboard Overview", path: "/admin" },
    {
      id: "tutor-applications",
      label: "Tutor Applications",
      path: "/admin/applications",
    },
    { id: "tutor-management", label: "Active Tutors", path: "/admin/tutors" },
    { id: "revenue", label: "Revenue Analytics", path: "/admin/revenue" },
    { id: "sessions", label: "Live Sessions", path: "/admin/sessions" },
    { id: "waiting-list", label: "Waiting List", path: "/admin/waiting-list" },
    { id: "emails", label: "Emails", path: "/admin/emails" },
  ];

  useEffect(() => {
    setSidebarOpen(false); // Close sidebar on route change (Mobile UX)
  }, [location.pathname]);

  if (!admin) {
    return <div>Access Denied</div>;
  }

  return (
    <div className="flex min-h-screen bg-gray-50 relative">
      {/* Mobile Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black z-20 md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <AnimatePresence>
        {(sidebarOpen || window.innerWidth >= 768) && (
          <motion.aside
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed bottom-0 top-0 left-0 z-30 w-64 bg-white shadow-lg flex flex-col h-screen"
          >
            <div className="p-6 border-b flex justify-between items-center">
              <div className="flex items-center gap-3">
                <img
                  src="/ilearn-tutors-logo.png"
                  alt="Logo"
                  className="w-8 h-8"
                />
                <h1 className="text-lg font-bold">Admin</h1>
              </div>
              <button
                onClick={() => setSidebarOpen(false)}
                className="md:hidden"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 border-b flex items-center gap-3">
              <UserButton />
              <div>
                <p className="font-semibold text-sm">{user.fullName}</p>
                <p className="text-xs text-gray-500">
                  {user.primaryEmailAddress?.emailAddress}
                </p>
              </div>
            </div>

            <nav className="flex-1 overflow-y-auto">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setCurrentView(item.id);
                    navigate(item.path);
                  }}
                  className={`w-full text-left px-6 py-3 hover:bg-gray-50 ${
                    currentView === item.id
                      ? "bg-blue-50 text-blue-600 border-r-4 border-blue-600"
                      : "text-gray-700"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="p-6 border-t">
              <SignOutButton>
                <Button variant="outline" className="w-full">
                  Logout
                </Button>
              </SignOutButton>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Hamburger Menu (Mobile) */}
      <div className="fixed top-4 left-4 z-40 md:hidden">
        <Button
          variant="outline"
          size="icon"
          onClick={() => setSidebarOpen(true)}
        >
          <Menu />
        </Button>
      </div>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto ml-0 md:ml-64 p-6">
        <Routes>
          <Route path="/" element={<AdminOverview admin={admin} />} />
          <Route path="/revenue" element={<RevenueDashboard admin={admin} />} />
          <Route
            path="/applications"
            element={<TutorApplications admin={admin} />}
          />
          <Route path="/tutors" element={<TutorManagement admin={admin} />} />
          {/* <Route path="/create-tutor" element={<ManualTutorCreation admin={admin} />} /> */}
          <Route
            path="/students"
            element={<StudentManagement admin={admin} />}
          />
          <Route
            path="/sessions"
            element={<SessionManagement admin={admin} />}
          />
          <Route path="/analytics" element={<AdminAnalytics admin={admin} />} />
          <Route path="/settings" element={<AdminSettings admin={admin} />} />
          <Route path="/waiting-list" element={<ProfilesDashboard />} />
          <Route path="/emails" element={<AdminEmailTab />} />
        </Routes>
      </main>
    </div>
  );
};

// Other components (TutorManagement, StudentManagement, etc.) would be implemented similarly
const TutorManagement = () => (
  <div className="p-8">
    <h1 className="text-3xl font-bold text-gray-900 mb-4">Tutor Management</h1>
    <p className="text-gray-600">Manage active tutors and their performance</p>
    {/* Tutor management content */}
  </div>
);

const StudentManagement = () => (
  <div className="p-8">
    <h1 className="text-3xl font-bold text-gray-900 mb-4">
      Student Management
    </h1>
    <p className="text-gray-600">View and manage student accounts</p>
    {/* Student management content */}
  </div>
);

const SessionManagement = () => (
  <div className="p-8">
    <h1 className="text-3xl font-bold text-gray-900 mb-4">
      Session Management
    </h1>
    <p className="text-gray-600">Monitor and manage tutoring sessions</p>
    {/* Session management content */}
  </div>
);

const AdminAnalytics = () => (
  <div className="p-8">
    <h1 className="text-3xl font-bold text-gray-900 mb-4">Analytics</h1>
    <p className="text-gray-600">Platform performance and insights</p>
    {/* Analytics content */}
  </div>
);

const AdminSettings = () => (
  <div className="p-8">
    <h1 className="text-3xl font-bold text-gray-900 mb-4">Settings</h1>
    <p className="text-gray-600">Platform configuration and settings</p>
    {/* Settings content */}
  </div>
);

export default AdminDashboard;
