import {
  Award,
  Baby,
  BarChart3,
  BookOpen,
  Brain,
  Calculator,
  Calendar,
  ChevronRight,
  Clock,
  CreditCard,
  Crown,
  Dna,
  Download,
  FileText,
  FlaskConical,
  Globe,
  GraduationCap,
  Headphones,
  Home,
  Languages,
  LogOut,
  PenTool,
  Play,
  Printer,
  Search,
  Settings,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  Trophy,
  Users,
  Video,
  Zap,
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
import AITutorInterface from "./AITutorInterface";
import CompleteWorkingVideoCall from "./CompleteWorkingVideoCall";
import PaymentFooter from "./PaymentFooter";
import PoliciesPage from "./PoliciesPage";
import PrintableWorksheets from "./PrintableWorksheets";
import TutorOnboarding from "./TutorOnboarding";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
// Import our new components
import VisualLearningHub from "./VisualLearningHub";

const ProfessionalDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [currentView, setCurrentView] = useState("overview");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const path = location.pathname.split("/").pop();
    setCurrentView(path || "overview");
  }, [location]);

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-600 to-purple-700 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md mx-auto text-center">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <GraduationCap className="w-8 h-8 text-blue-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Welcome to I Learn Tutors
          </h2>
          <p className="text-gray-600 mb-6">
            Sign in to access your personalized learning dashboard
          </p>
          <Button
            onClick={() => navigate("/auth/student")}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3"
          >
            Get Started - FREE Trial
          </Button>
        </div>
      </div>
    );
  }

  const mainNavigation = [
    {
      id: "overview",
      name: "Dashboard",
      icon: <Home className="w-5 h-5" />,
      path: "/student",
      description: "Your learning overview",
      color: "text-blue-600",
    },
    {
      id: "printables",
      name: "Printable Worksheets",
      icon: <Printer className="w-5 h-5" />,
      path: "/student/printables",
      description: "Download & print activities",
      color: "text-purple-600",
      badge: "POPULAR",
    },
    {
      id: "visual-learning",
      name: "Visual Learning",
      icon: <Play className="w-5 h-5" />,
      path: "/student/visual-learning",
      description: "Science videos & experiments",
      color: "text-green-600",
      badge: "NEW",
    },
    {
      id: "ai-tutor",
      name: "AI Tutor",
      icon: <Brain className="w-5 h-5" />,
      path: "/student/ai-tutor",
      description: "24/7 personal tutor",
      color: "text-purple-600",
      badge: "HOT",
    },
    {
      id: "video-calls",
      name: "Live Tutoring",
      icon: <Video className="w-5 h-5" />,
      path: "/student/video-call",
      description: "Real-time tutor sessions",
      color: "text-red-600",
      badge: "LIVE",
    },
  ];

  const quickActions = [
    {
      id: "little-learners",
      name: "Little Learners",
      icon: <Baby className="w-6 h-6" />,
      path: "/student/printables?category=little-learners",
      description: "Ages 3-5 activities",
      color: "bg-pink-500",
      featured: true,
    },
    {
      id: "unlimited-worksheets",
      name: "Unlimited Worksheets",
      icon: <FileText className="w-6 h-6" />,
      path: "/student/printables?category=unlimited",
      description: "All curriculum levels",
      color: "bg-blue-500",
      featured: true,
    },
    {
      id: "science-experiments",
      name: "Science Experiments",
      icon: <FlaskConical className="w-6 h-6" />,
      path: "/student/visual-learning?category=chemistry",
      description: "Interactive demonstrations",
      color: "bg-green-500",
      featured: true,
    },
    {
      id: "assignment-help",
      name: "Assignment Writing",
      icon: <PenTool className="w-6 h-6" />,
      path: "/student/ai-tutor?tab=assignment-help",
      description: "Professional writing service",
      color: "bg-purple-500",
      featured: true,
    },
  ];

  const subjectCategories = [
    {
      id: "mathematics",
      name: "Mathematics",
      icon: <Calculator className="w-8 h-8" />,
      color: "bg-blue-500",
      topics: ["Algebra", "Geometry", "Statistics", "Calculus"],
      levels: ["KS1", "KS2", "KS3", "GCSE", "A-Level"],
    },
    {
      id: "sciences",
      name: "Sciences",
      icon: <FlaskConical className="w-8 h-8" />,
      color: "bg-green-500",
      topics: ["Chemistry", "Biology", "Physics"],
      levels: ["KS3", "GCSE", "A-Level"],
    },
    {
      id: "english",
      name: "English",
      icon: <BookOpen className="w-8 h-8" />,
      color: "bg-red-500",
      topics: ["Literature", "Language", "Creative Writing"],
      levels: ["KS1", "KS2", "KS3", "GCSE", "A-Level"],
    },
    {
      id: "languages",
      name: "Languages",
      icon: <Languages className="w-8 h-8" />,
      color: "bg-purple-500",
      topics: ["French", "Spanish", "German", "Arabic"],
      levels: ["Beginner", "Intermediate", "Advanced"],
    },
  ];

  const DashboardOverview = () => (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">
              Welcome back, {user?.name}! 👋
            </h1>
            <p className="text-blue-100 text-lg">
              Ready to continue your learning journey?
            </p>
          </div>
          <div className="text-right">
            <div className="bg-white/20 rounded-lg p-4">
              <div className="text-2xl font-bold">🔥 {user?.streak || 0}</div>
              <div className="text-sm text-blue-100">Day Streak</div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions Grid */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          🚀 Quick Start
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {quickActions.map((action) => (
            <Card
              key={action.id}
              className="hover:shadow-lg transition-all duration-300 cursor-pointer"
              onClick={() => navigate(action.path)}
            >
              <CardContent className="p-6 text-center">
                <div
                  className={`${action.color} w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 text-white`}
                >
                  {action.icon}
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">
                  {action.name}
                </h3>
                <p className="text-sm text-gray-600">{action.description}</p>
                {action.featured && (
                  <Badge className="mt-2 bg-yellow-500 text-white">
                    ⭐ Featured
                  </Badge>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Learning Progress */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          📊 Your Progress
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center text-lg">
                <Trophy className="w-5 h-5 mr-2 text-yellow-500" />
                Achievements
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 mb-1">12</div>
              <p className="text-gray-600 text-sm">Badges earned this month</p>
              <div className="flex space-x-1 mt-3">
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center"
                  >
                    <Star className="w-4 h-4 text-yellow-500 fill-current" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center text-lg">
                <Clock className="w-5 h-5 mr-2 text-blue-500" />
                Study Time
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 mb-1">4.5h</div>
              <p className="text-gray-600 text-sm">This week</p>
              <div className="mt-3 bg-blue-100 rounded-full h-2">
                <div
                  className="bg-blue-500 h-2 rounded-full"
                  style={{ width: "75%" }}
                ></div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center text-lg">
                <TrendingUp className="w-5 h-5 mr-2 text-green-500" />
                Performance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 mb-1">87%</div>
              <p className="text-gray-600 text-sm">Average score</p>
              <Badge className="mt-2 bg-green-100 text-green-800">
                +5% this week
              </Badge>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Subject Categories */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          📚 Explore Subjects
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {subjectCategories.map((subject) => (
            <Card
              key={subject.id}
              className="hover:shadow-lg transition-all duration-300 cursor-pointer"
            >
              <CardContent className="p-6">
                <div
                  className={`${subject.color} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-white`}
                >
                  {subject.icon}
                </div>
                <h3 className="font-bold text-lg text-center mb-3">
                  {subject.name}
                </h3>

                <div className="space-y-2">
                  <div>
                    <p className="text-xs font-medium text-gray-500 mb-1">
                      Topics:
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {subject.topics.slice(0, 3).map((topic, index) => (
                        <Badge
                          key={index}
                          variant="outline"
                          className="text-xs"
                        >
                          {topic}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-medium text-gray-500 mb-1">
                      Levels:
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {subject.levels.slice(0, 3).map((level, index) => (
                        <Badge
                          key={index}
                          className="text-xs bg-gray-100 text-gray-600"
                        >
                          {level}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                <Button className="w-full mt-4" variant="outline" size="sm">
                  Explore {subject.name}
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          ⏱️ Recent Activity
        </h2>
        <Card>
          <CardContent className="p-6">
            <div className="space-y-4">
              {[
                {
                  activity: "Completed Algebra worksheet",
                  time: "2 hours ago",
                  subject: "Mathematics",
                  score: "95%",
                },
                {
                  activity: "Watched Chemistry experiment video",
                  time: "1 day ago",
                  subject: "Science",
                  score: null,
                },
                {
                  activity: "AI Tutor session - Essay writing",
                  time: "2 days ago",
                  subject: "English",
                  score: "Feedback provided",
                },
                {
                  activity: "Downloaded phonics worksheets",
                  time: "3 days ago",
                  subject: "Little Learners",
                  score: null,
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <div>
                      <p className="font-medium text-gray-900">
                        {item.activity}
                      </p>
                      <p className="text-sm text-gray-500">
                        {item.subject} • {item.time}
                      </p>
                    </div>
                  </div>
                  {item.score && (
                    <Badge className="bg-green-100 text-green-800">
                      {item.score}
                    </Badge>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation Bar */}
      <div className="bg-white shadow-sm border-b sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-4">
              <img
                src="/logo.png"
                alt="I Learn Tutors"
                className="h-8 w-8"
                onError={(e) => {
                  e.target.src = "/ilearn-tutors-logo.png";
                }}
              />
              <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                I Learn Tutors
              </h1>
            </div>

            {/* Search Bar */}
            <div className="flex-1 max-w-lg mx-8">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search lessons, worksheets, or topics..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            {/* User Menu */}
            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigate("/student/subscriptions")}
              >
                <Crown className="w-4 h-4 mr-1" />
                Upgrade
              </Button>

              <div className="flex items-center space-x-2">
                <Avatar>
                  <AvatarImage
                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.name}`}
                  />
                  <AvatarFallback>{user?.name?.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="hidden md:block">
                  <p className="text-sm font-medium text-gray-900">
                    {user?.name}
                  </p>
                  <p className="text-xs text-gray-500">
                    {user?.status === "trial" ? "Free Trial" : "Premium"}
                  </p>
                </div>
              </div>

              <Button variant="ghost" size="sm" onClick={logout}>
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8 overflow-x-auto">
            {mainNavigation.map((item) => (
              <Link
                key={item.id}
                to={item.path}
                className={`flex items-center space-x-2 py-4 px-2 border-b-2 font-medium text-sm transition-colors whitespace-nowrap ${
                  currentView === item.id
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                <span
                  className={
                    currentView === item.id ? item.color : "text-gray-400"
                  }
                >
                  {item.icon}
                </span>
                <span>{item.name}</span>
                {item.badge && (
                  <Badge
                    className={`text-xs ${
                      item.badge === "NEW"
                        ? "bg-green-500"
                        : item.badge === "POPULAR"
                          ? "bg-purple-500"
                          : item.badge === "LIVE"
                            ? "bg-red-500 animate-pulse"
                            : "bg-blue-500"
                    } text-white`}
                  >
                    {item.badge}
                  </Badge>
                )}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        # Routes
        <Routes>
          <Route path="/" element={<DashboardOverview />} />
          <Route path="/overview" element={<DashboardOverview />} />
          <Route path="/printables" element={<PrintableWorksheets />} />
          <Route path="/visual-learning" element={<VisualLearningHub />} />
          <Route path="/ai-tutor" element={<AITutorInterface />} />
          <Route path="/video-call" element={<CompleteWorkingVideoCall />} />
          <Route path="/policies" element={<PoliciesPage />} />
          <Route path="/tutor-onboarding" element={<TutorOnboarding />} />
        </Routes>
      </div>

      {/* Payment Footer */}
      <PaymentFooter />
    </div>
  );
};

export default ProfessionalDashboard;
