import {
  ArrowRight,
  Award,
  BookOpen,
  Brain,
  Calendar,
  CheckCircle,
  Clock,
  Crown,
  FileText,
  PlayCircle,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  Video,
  Zap,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AppSidebar } from "../../components/app-sidebar";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "../../components/ui/avatar";
import { Badge } from "../../components/ui/badge";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
} from "../../components/ui/breadcrumb";
import { Button } from "../../components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";
import { Progress } from "../../components/ui/progress";
import { Separator } from "../../components/ui/separator";
import { SidebarTrigger } from "../../components/ui/sidebar";
import { useAuth } from "../../contexts/AuthContext";
import { useToast } from "../../hooks/use-toast";
import { BACKEND_URL } from "../../services/api";

export default function StudentDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [timeRemaining, setTimeRemaining] = useState("");
  const [stats, setStats] = useState({
    totalSessions: 0,
    completedAssignments: 0,
    averageScore: 0,
    studyStreak: 0,
  });
  const [recentActivities, setRecentActivities] = useState([]);
  const [upcomingSessions, setUpcomingSessions] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch real-time user stats
  const fetchUserStats = async () => {
    if (!user?.id) return;

    try {
      const response = await fetch(`${BACKEND_URL}/student/stats/${user.id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("authToken")}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setStats(
          data.stats || {
            totalSessions: 0,
            completedAssignments: 0,
            averageScore: 0,
            studyStreak: 0,
          }
        );
      }
    } catch (error) {
      console.error("Error fetching user stats:", error);
    }
  };

  // Fetch recent activities
  const fetchRecentActivities = async () => {
    if (!user?.id) return;

    try {
      const response = await fetch(
        `${BACKEND_URL}/student/activities/${user.id}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("authToken")}`,
          },
        }
      );

      if (response.ok) {
        const data = await response.json();
        setRecentActivities(data.activities || []);
      }
    } catch (error) {
      console.error("Error fetching recent activities:", error);
      // Set fallback data
      setRecentActivities([
        {
          id: 1,
          type: "assignment",
          title: "Mathematics - Algebra Basics",
          status: "completed",
          score: 92,
          date: "2 hours ago",
        },
        {
          id: 2,
          type: "session",
          title: "Live Tutoring - Physics",
          status: "scheduled",
          date: "Tomorrow at 3:00 PM",
        },
        {
          id: 3,
          type: "worksheet",
          title: "English Grammar Exercises",
          status: "in_progress",
          progress: 60,
          date: "Yesterday",
        },
      ]);
    }
  };

  // Fetch upcoming sessions
  const fetchUpcomingSessions = async () => {
    if (!user?.id) return;

    try {
      const response = await fetch(
        `${BACKEND_URL}/student/sessions/upcoming/${user.id}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("authToken")}`,
          },
        }
      );

      if (response.ok) {
        const data = await response.json();
        setUpcomingSessions(data.sessions || []);
      }
    } catch (error) {
      console.error("Error fetching upcoming sessions:", error);
      // Set fallback data
      setUpcomingSessions([
        {
          id: 1,
          subject: "Mathematics",
          tutor: "Dr. Sarah Wilson",
          time: "Today, 4:00 PM",
          duration: "60 min",
          type: "1-on-1",
        },
        {
          id: 2,
          subject: "Physics",
          tutor: "Prof. Michael Chen",
          time: "Tomorrow, 3:00 PM",
          duration: "45 min",
          type: "Group",
        },
      ]);
    }
  };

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

  // Fetch all data on component mount
  useEffect(() => {
    const fetchAllData = async () => {
      setLoading(true);
      await Promise.all([
        fetchUserStats(),
        fetchRecentActivities(),
        fetchUpcomingSessions(),
      ]);
      setLoading(false);
    };

    if (user?.id) {
      fetchAllData();
    }
  }, [user?.id]);

  // Real-time updates every 30 seconds
  useEffect(() => {
    if (!user?.id) return;

    const interval = setInterval(() => {
      fetchUserStats();
      fetchRecentActivities();
      fetchUpcomingSessions();
    }, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, [user?.id]);

  const quickActions = [
    {
      title: "Start AI Tutoring",
      description: "Get instant help with any subject",
      icon: Brain,
      color: "from-purple-500 to-blue-500",
      href: "/student/ai-tutor",
    },
    {
      title: "Upload Assignment",
      description: "Get help with your homework",
      icon: FileText,
      color: "from-green-500 to-emerald-500",
      href: "/student/homework",
    },
    {
      title: "Book Live Session",
      description: "Schedule 1-on-1 tutoring",
      icon: Calendar,
      color: "from-blue-500 to-cyan-500",
      href: "/student/booking",
    },
    {
      title: "Practice Worksheets",
      description: "Access thousands of exercises",
      icon: BookOpen,
      color: "from-orange-500 to-red-500",
      href: "/student/printables",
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

  console.log("asdasdasdas");

  return (
    <div className="flex w-full">
      {/* <AppSidebar /> */}
      <div className="flex flex-col min-h-screen w-full">
        {/* Trial Banner */}
        {user?.subscription_status === "trial" && (
          <div className="bg-gradient-to-r from-green-500 to-blue-500 text-white p-4">
            <div className="flex items-center justify-between max-w-7xl mx-auto">
              <div className="flex items-center gap-3">
                <Sparkles className="size-6" />
                <div>
                  <p className="font-semibold text-lg">
                    🎉 FREE 3-DAY TRIAL ACTIVE
                  </p>
                  <p className="text-sm opacity-90">
                    {timeRemaining} - Upgrade to continue learning!
                  </p>
                </div>
              </div>
              <Button
                variant="secondary"
                className="bg-white text-green-600 hover:bg-gray-100"
                onClick={() => navigate("/student/subscriptions")}
              >
                <Crown className="size-4 mr-2" />
                Upgrade Now
              </Button>
            </div>
          </div>
        )}

        {/* Header */}
        <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbPage className="font-semibold">
                  Dashboard
                </BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </header>

        {/* Main Content */}
        <div className="flex-1 space-y-6 p-6 max-w-7xl mx-auto w-full">
          {/* Welcome Section */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Welcome back, {user.name}! 👋
              </h1>
              <p className="text-gray-600 mt-1">
                Ready to continue your learning journey? Let's make today
                productive!
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Badge
                variant="secondary"
                className="bg-blue-100 text-blue-700 border-blue-200"
              >
                {user.keyStage || "All Levels"}
              </Badge>
              {user.subscription_status === "trial" && (
                <Badge className="bg-green-500 text-white">
                  <Zap className="size-3 mr-1" />
                  Trial Active
                </Badge>
              )}
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-50 to-blue-100">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-blue-700">
                  Total Sessions
                </CardTitle>
                <Video className="h-4 w-4 text-blue-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-900">
                  {stats.totalSessions}
                </div>
                <p className="text-xs text-blue-600 mt-1">
                  <TrendingUp className="inline h-3 w-3 mr-1" />
                  +2 this week
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-gradient-to-br from-green-50 to-green-100">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-green-700">
                  Completed Work
                </CardTitle>
                <CheckCircle className="h-4 w-4 text-green-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-900">
                  {stats.completedAssignments}
                </div>
                <p className="text-xs text-green-600 mt-1">
                  <Target className="inline h-3 w-3 mr-1" />
                  Great progress!
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-gradient-to-br from-purple-50 to-purple-100">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-purple-700">
                  Average Score
                </CardTitle>
                <Award className="h-4 w-4 text-purple-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-purple-900">
                  {stats.averageScore}%
                </div>
                <p className="text-xs text-purple-600 mt-1">
                  <Star className="inline h-3 w-3 mr-1" />
                  Excellent work!
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-gradient-to-br from-orange-50 to-orange-100">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-orange-700">
                  Study Streak
                </CardTitle>
                <Zap className="h-4 w-4 text-orange-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-900">
                  {stats.studyStreak} days
                </div>
                <p className="text-xs text-orange-600 mt-1">
                  <TrendingUp className="inline h-3 w-3 mr-1" />
                  Keep it up!
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Quick Actions
            </h2>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {quickActions.map((action, index) => (
                <Card
                  key={index}
                  className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group"
                  onClick={() => navigate(action.href)}
                >
                  <CardContent className="p-6">
                    <div
                      className={`w-12 h-12 rounded-lg bg-gradient-to-r ${action.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <action.icon className="size-6 text-white" />
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">
                      {action.title}
                    </h3>
                    <p className="text-sm text-gray-600 mb-4">
                      {action.description}
                    </p>
                    <Button
                      variant="ghost"
                      className="w-full justify-between group-hover:bg-gray-50"
                    >
                      Get Started
                      <ArrowRight className="size-4" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Recent Activity */}
            <div className="lg:col-span-2">
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="size-5 text-blue-600" />
                    Recent Activity
                  </CardTitle>
                  <CardDescription>
                    Your latest learning activities and progress
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {loading ? (
                    <div className="text-center py-8">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
                      <p className="text-gray-600 mt-2">
                        Loading activities...
                      </p>
                    </div>
                  ) : recentActivities.length > 0 ? (
                    recentActivities.map((activity) => (
                      <div
                        key={activity.id}
                        className="flex items-center justify-between p-4 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-10 h-10 rounded-full flex items-center justify-center ${
                              activity.type === "assignment"
                                ? "bg-blue-100 text-blue-600"
                                : activity.type === "session"
                                ? "bg-green-100 text-green-600"
                                : "bg-purple-100 text-purple-600"
                            }`}
                          >
                            {activity.type === "assignment" ? (
                              <FileText className="size-5" />
                            ) : activity.type === "session" ? (
                              <Video className="size-5" />
                            ) : (
                              <BookOpen className="size-5" />
                            )}
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">
                              {activity.title}
                            </p>
                            <p className="text-sm text-gray-600">
                              {activity.date}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          {activity.status === "completed" &&
                            activity.score && (
                              <Badge className="bg-green-500 text-white">
                                {activity.score}%
                              </Badge>
                            )}
                          {activity.status === "scheduled" && (
                            <Badge
                              variant="outline"
                              className="border-blue-500 text-blue-600"
                            >
                              Scheduled
                            </Badge>
                          )}
                          {activity.status === "in_progress" &&
                            activity.progress && (
                              <div className="w-20">
                                <Progress
                                  value={activity.progress}
                                  className="h-2"
                                />
                                <p className="text-xs text-gray-600 mt-1">
                                  {activity.progress}%
                                </p>
                              </div>
                            )}
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-8">
                      <Clock className="size-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-600">No recent activities</p>
                      <p className="text-sm text-gray-500">
                        Start learning to see your progress here!
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Upcoming Sessions */}
            <div>
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="size-5 text-green-600" />
                    Upcoming Sessions
                  </CardTitle>
                  <CardDescription>
                    Your scheduled tutoring sessions
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {loading ? (
                    <div className="text-center py-8">
                      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-green-600 mx-auto"></div>
                      <p className="text-gray-600 mt-2 text-sm">
                        Loading sessions...
                      </p>
                    </div>
                  ) : upcomingSessions.length > 0 ? (
                    upcomingSessions.map((session) => (
                      <div
                        key={session.id}
                        className="p-4 rounded-lg border border-gray-200 hover:border-gray-300 transition-colors"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="font-semibold text-gray-900">
                            {session.subject}
                          </h4>
                          <Badge variant="outline" className="text-xs">
                            {session.type}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-2 mb-2">
                          <Avatar className="size-6">
                            <AvatarImage
                              src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${session.tutor}`}
                            />
                            <AvatarFallback className="text-xs">
                              {session.tutor
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <p className="text-sm text-gray-600">
                            {session.tutor}
                          </p>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">{session.time}</span>
                          <span className="text-gray-600">
                            {session.duration}
                          </span>
                        </div>
                        <Button
                          size="sm"
                          className="w-full mt-3 bg-transparent"
                          variant="outline"
                        >
                          <PlayCircle className="size-4 mr-2" />
                          Join Session
                        </Button>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-8">
                      <Calendar className="size-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-600">No upcoming sessions</p>
                      <Button
                        size="sm"
                        className="mt-3"
                        onClick={() => navigate("/student/booking")}
                      >
                        Book a Session
                      </Button>
                    </div>
                  )}
                  <Button
                    className="w-full"
                    variant="ghost"
                    onClick={() => navigate("/student/sessions")}
                  >
                    <Calendar className="size-4 mr-2" />
                    View All Sessions
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
