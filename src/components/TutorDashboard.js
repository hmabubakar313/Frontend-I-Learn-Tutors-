import {
  BookOpen,
  Calendar,
  Clock,
  CreditCard,
  Home,
  LogOut,
  MessageCircle,
  Settings,
  Star,
  TrendingUp,
  Users,
  Video,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import {
  Link,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { useToast } from "../hooks/use-toast";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";

const TutorDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    if (!user || user.user_type !== "tutor") {
      navigate("/auth/tutor");
      return;
    }
  }, [user, navigate]);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const menuItems = [
    {
      name: "Dashboard",
      icon: <Home className="w-5 h-5" />,
      path: "/tutor",
      id: "dashboard",
    },
    {
      name: "My Students",
      icon: <Users className="w-5 h-5" />,
      path: "/tutor/students",
      id: "students",
    },
    {
      name: "Sessions",
      icon: <Video className="w-5 h-5" />,
      path: "/tutor/sessions",
      id: "sessions",
    },
    {
      name: "Schedule",
      icon: <Calendar className="w-5 h-5" />,
      path: "/tutor/schedule",
      id: "schedule",
    },
    {
      name: "Messages",
      icon: <MessageCircle className="w-5 h-5" />,
      path: "/tutor/messages",
      id: "messages",
    },
    {
      name: "Earnings",
      icon: <CreditCard className="w-5 h-5" />,
      path: "/tutor/earnings",
      id: "earnings",
    },
    {
      name: "Settings",
      icon: <Settings className="w-5 h-5" />,
      path: "/tutor/settings",
      id: "settings",
    },
  ];

  if (!user) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center p-8 max-w-md mx-auto">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6">
            <h2 className="text-xl font-semibold text-red-800 mb-2">
              🔒 Authentication Required
            </h2>
            <p className="text-red-600 mb-4">
              You must be logged in as a tutor to access this dashboard.
            </p>
            <Button
              onClick={() => navigate("/auth/tutor")}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              Tutor Login
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-white">
      {/* Sidebar */}
      <div className="w-64 bg-gradient-to-b from-slate-900 to-slate-800 shadow-2xl border-r border-slate-700">
        {/* Header */}
        <div className="p-6 border-b border-slate-700 bg-gradient-to-r from-blue-600/10 to-purple-600/10">
          <div className="flex items-center space-x-3">
            <img
              src="/ilearn-tutors-logo.png"
              alt="I Learn Tutors"
              className="w-8 h-8 object-contain bg-white rounded-md p-1 shadow-sm"
              onError={(e) => {
                e.target.src = "/ilearn-tutors-logo.svg";
                e.target.onerror = null;
              }}
            />
            <div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-500 to-green-500 bg-clip-text text-transparent">
                I Learn Tutors
              </span>
              <p className="text-xs text-slate-400">Tutor Dashboard</p>
            </div>
          </div>
        </div>

        {/* Profile Section */}
        <div className="p-4 border-b border-slate-700">
          <div className="flex items-center space-x-3">
            <Avatar className="w-14 h-14 border-2 border-blue-500 shadow-lg">
              <AvatarImage
                src={
                  user?.profile_picture ||
                  `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.name}`
                }
                alt={`${user?.name}'s profile`}
              />
              <AvatarFallback className="bg-blue-500 text-white font-bold text-lg">
                {user?.name?.charAt(0)?.toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-1">
                <h3 className="font-semibold text-white text-lg">
                  {user?.name}
                </h3>
                <Badge className="bg-gradient-to-r from-green-500 to-blue-500 text-white text-xs px-2 py-1 font-medium">
                  ⭐ Tutor
                </Badge>
              </div>
              <div className="text-sm text-slate-400">
                <span className="text-green-400 font-medium">✨ Active</span>
              </div>
              <div className="text-xs text-slate-500 mt-1">
                {user?.subjects?.join(", ") || "All Subjects"}
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-2 overflow-y-auto flex-1">
          {menuItems.map((item) => (
            <Link
              key={item.id}
              to={item.path}
              className={`group flex items-center px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                location.pathname === item.path
                  ? "bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-white shadow-lg border border-blue-500/30"
                  : "text-slate-300 hover:text-white hover:bg-slate-700/50"
              }`}
            >
              <div
                className={`${location.pathname === item.path ? "text-blue-400" : "text-slate-400 group-hover:text-slate-200"}`}
              >
                {item.icon}
              </div>
              <span className="ml-3 flex-1">{item.name}</span>
            </Link>
          ))}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-slate-700">
          <Button
            variant="ghost"
            onClick={handleLogout}
            className="w-full justify-start text-slate-300 hover:text-white hover:bg-slate-700/50 rounded-xl"
          >
            <LogOut className="w-5 h-5 mr-3" />
            Sign Out
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto bg-gradient-to-br from-gray-50 to-slate-100">
        <Routes>
          <Route path="/" element={<TutorOverview />} />
          <Route path="/students" element={<TutorStudents />} />
          <Route path="/sessions" element={<TutorSessions />} />
          <Route path="/schedule" element={<TutorSchedule />} />
          <Route path="/messages" element={<TutorMessages />} />
          <Route path="/earnings" element={<TutorEarnings />} />
          <Route path="/settings" element={<TutorSettings />} />
        </Routes>
      </div>
    </div>
  );
};

// Placeholder components
const TutorOverview = () => (
  <div className="p-8">
    <h1 className="text-3xl font-bold text-gray-900 mb-8">Tutor Dashboard</h1>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center">
            <Users className="w-8 h-8 text-blue-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">
                Total Students
              </p>
              <p className="text-2xl font-bold text-gray-900">24</p>
            </div>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center">
            <Video className="w-8 h-8 text-green-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">
                Sessions This Week
              </p>
              <p className="text-2xl font-bold text-gray-900">12</p>
            </div>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center">
            <Star className="w-8 h-8 text-yellow-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">
                Average Rating
              </p>
              <p className="text-2xl font-bold text-gray-900">4.9</p>
            </div>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center">
            <TrendingUp className="w-8 h-8 text-purple-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">
                Monthly Earnings
              </p>
              <p className="text-2xl font-bold text-gray-900">£1,250</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  </div>
);

const TutorStudents = () => (
  <div className="p-8">
    <h1 className="text-3xl font-bold text-gray-900 mb-8">My Students</h1>
    <p className="text-gray-600">Student management coming soon...</p>
  </div>
);

const TutorSessions = () => (
  <div className="p-8">
    <h1 className="text-3xl font-bold text-gray-900 mb-8">Sessions</h1>
    <p className="text-gray-600">Session management coming soon...</p>
  </div>
);

const TutorSchedule = () => (
  <div className="p-8">
    <h1 className="text-3xl font-bold text-gray-900 mb-8">Schedule</h1>
    <p className="text-gray-600">Schedule management coming soon...</p>
  </div>
);

const TutorMessages = () => (
  <div className="p-8">
    <h1 className="text-3xl font-bold text-gray-900 mb-8">Messages</h1>
    <p className="text-gray-600">Messaging system coming soon...</p>
  </div>
);

const TutorEarnings = () => (
  <div className="p-8">
    <h1 className="text-3xl font-bold text-gray-900 mb-8">Earnings</h1>
    <p className="text-gray-600">Earnings tracking coming soon...</p>
  </div>
);

const TutorSettings = () => (
  <div className="p-8">
    <h1 className="text-3xl font-bold text-gray-900 mb-8">Settings</h1>
    <p className="text-gray-600">Settings panel coming soon...</p>
  </div>
);

export default TutorDashboard;
